import { Client, Pool, type PoolClient, type PoolConfig } from "pg";
import {
  UncertainEnrollmentCommit,
  type AdmissionKey,
  type AdmissionResult,
  type AdmissionTransaction,
  type CommittedAdmission,
  type EnrollmentOperation,
  type EnrollmentOwner,
  type EnrollmentStore,
} from "../enrollment-admission.service.ts";
import type {
  PurchaseVerificationRequest,
  VerifiedBusinessPrerequisites,
} from "../../purchases/purchase-verification.validation.ts";
import { PostgresPurchaseAuthorities } from "./purchase-authorities.ts";

type TransactionClient = Pick<PoolClient, "query" | "release" | "on" | "removeListener">;

function keyParameters(key: AdmissionKey): string[] {
  return [key.tenantId, key.actorId, key.action, key.idempotencyKey];
}

async function readCommitted(client: Pick<PoolClient, "query">, key: AdmissionKey): Promise<CommittedAdmission | null> {
  const result = await client.query<PurchaseVerificationRequest & EnrollmentOperation>(
    `SELECT i.offer_id AS "offerId", i.quote_id AS "quoteId", i.purchase_id AS "purchaseId",
            o.operation_id AS "operationId", o.status
       FROM academy.idempotency AS i
       JOIN academy.operations AS o
         ON (o.tenant_id, o.learner_id, o.operation_id) = (i.tenant_id, i.actor_id, i.operation_id)
      WHERE i.tenant_id = $1 AND i.actor_id = $2 AND i.action = $3 AND i.idempotency_key = $4`,
    keyParameters(key),
  );
  const row = result.rows[0];
  if (!row) return null;
  const { offerId, quoteId, purchaseId, operationId, status } = row;
  return { request: { offerId, quoteId, purchaseId }, operation: { operationId, status } };
}

class PostgresAdmissionTransaction implements AdmissionTransaction {
  readonly authorities: PostgresPurchaseAuthorities;
  private readonly client: TransactionClient;
  private readonly key: AdmissionKey;

  constructor(client: TransactionClient, key: AdmissionKey) {
    this.client = client;
    this.key = key;
    this.authorities = new PostgresPurchaseAuthorities(client);
  }

  async reserve(request: PurchaseVerificationRequest, operationId: string): Promise<boolean> {
    const result = await this.client.query(
      `INSERT INTO academy.idempotency
         (tenant_id, actor_id, action, idempotency_key, offer_id, quote_id, purchase_id, operation_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT ON CONSTRAINT enrollment_idempotency_scope DO NOTHING`,
      [...keyParameters(this.key), request.offerId, request.quoteId, request.purchaseId, operationId],
    );
    return result.rowCount === 1;
  }

  findCommitted(): Promise<CommittedAdmission | null> {
    // A separate READ COMMITTED statement sees the winner after the unique insert has finished waiting.
    return readCommitted(this.client, this.key);
  }

  async lockAuthority(): Promise<number | null> {
    // Admission acquires the scoped key first, then the authority lock, then the obligation constraint.
    // Authority writers take the exclusive form of this transaction lock before any fact write.
    // Multi-tenant fixture writers lock tenants in ascending order and never acquire admission keys.
    await this.client.query(
      "SELECT pg_advisory_xact_lock_shared(hashtextextended('academy:enrollment-authority:' || $1, 0))",
      [this.key.tenantId],
    );
    const result = await this.client.query<{ revision: number }>(
      "SELECT revision FROM academy.authority_scopes WHERE tenant_id = $1",
      [this.key.tenantId],
    );
    return result.rows[0]?.revision ?? null;
  }

  async findOffering(offerId: string): Promise<string | null> {
    const result = await this.client.query<{ offering_id: string }>(
      "SELECT offering_id FROM academy.offers WHERE tenant_id = $1 AND offer_id = $2",
      [this.key.tenantId, offerId],
    );
    return result.rows[0]?.offering_id ?? null;
  }

  async hasObligation(offeringId: string): Promise<boolean> {
    const result = await this.client.query(
      "SELECT 1 FROM academy.operations WHERE tenant_id = $1 AND learner_id = $2 AND offering_id = $3",
      [this.key.tenantId, this.key.actorId, offeringId],
    );
    return result.rowCount === 1;
  }

  async insertOperation(
    operationId: string,
    offeringId: string,
    revision: number,
    prerequisites: VerifiedBusinessPrerequisites,
  ): Promise<boolean> {
    const result = await this.client.query(
      `INSERT INTO academy.operations
         (operation_id, tenant_id, learner_id, offering_id, status, authority_revision, prerequisites)
       VALUES ($1, $2, $3, $4, 'PENDING', $5, $6)
       ON CONFLICT ON CONSTRAINT enrollment_obligation_unique DO NOTHING`,
      [operationId, this.key.tenantId, this.key.actorId, offeringId, revision, prerequisites],
    );
    return result.rowCount === 1;
  }
}

export class PostgresEnrollmentStore implements EnrollmentStore {
  private readonly pool: Pool;
  private readonly config: PoolConfig;

  constructor(config: PoolConfig) {
    this.config = {
      ...config, connectionTimeoutMillis: 3000, query_timeout: 4000,
      statement_timeout: 3000, lock_timeout: 1500,
    };
    this.pool = new Pool(this.config);
    // pg evicts failed idle clients. Checked-out client failures are handled in the transaction.
    this.pool.on("error", () => {});
  }

  protected checkout(): Promise<TransactionClient> {
    return this.pool.connect();
  }

  protected reconciliationClient(): Client {
    return new Client(this.config);
  }

  close(): Promise<void> {
    return this.pool.end();
  }

  async transact(
    key: AdmissionKey,
    work: (transaction: AdmissionTransaction) => Promise<AdmissionResult>,
  ): Promise<AdmissionResult> {
    const client = await this.checkout();
    let committing = false;
    let discard = false;
    const onConnectionError = () => { discard = true; };
    client.on("error", onConnectionError);
    try {
      await client.query("BEGIN ISOLATION LEVEL READ COMMITTED");
      await client.query(`SET LOCAL lock_timeout = '1500ms';
        SET LOCAL statement_timeout = '3s';
        SET LOCAL transaction_timeout = '8s';
        SET LOCAL synchronous_commit = on`);
      const transaction = new PostgresAdmissionTransaction(client, key);
      const result = await work(transaction);
      if (result.decision !== "CREATED" || transaction.authorities.failed) {
        await client.query("ROLLBACK");
        return transaction.authorities.failed ? { decision: "UNAVAILABLE" } : result;
      }
      committing = true;
      const end = await client.query("COMMIT");
      // PostgreSQL can acknowledge COMMIT on an aborted transaction with a ROLLBACK command tag.
      return end.command === "COMMIT" ? result : { decision: "UNAVAILABLE" };
    } catch (error) {
      if (committing) {
        discard = true;
        throw new UncertainEnrollmentCommit("Enrollment commit could not be confirmed", { cause: error });
      }
      try {
        await client.query("ROLLBACK");
      } catch {
        discard = true;
      }
      throw error;
    } finally {
      client.removeListener("error", onConnectionError);
      client.release(discard);
    }
  }

  async reconcile(key: AdmissionKey): Promise<CommittedAdmission | null> {
    // Use a fresh physical connection to the configured authoritative primary.
    const client = this.reconciliationClient();
    client.on("error", () => {});
    try {
      await client.connect();
      const result = await client.query<{ writable_primary: boolean }>(
        `SELECT NOT pg_is_in_recovery() AND current_setting('transaction_read_only') = 'off'
         AS writable_primary`,
      );
      if (!result.rows[0]?.writable_primary) return null;
      return await readCommitted(client, key);
    } finally {
      await client.end();
    }
  }

  async findOperation(owner: EnrollmentOwner, operationId: string): Promise<EnrollmentOperation | null> {
    const result = await this.pool.query<EnrollmentOperation>(
      `SELECT operation_id AS "operationId", status FROM academy.operations
       WHERE tenant_id = $1 AND learner_id = $2 AND operation_id = $3`,
      [owner.tenantId, owner.actorId, operationId],
    );
    return result.rows[0] ?? null;
  }
}
