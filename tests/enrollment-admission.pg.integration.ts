import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, beforeEach, test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { Client, type PoolClient, type QueryResult } from "pg";
import type { TrustedActor } from "../src/platform/identity/authorization.policy.ts";
import {
  getEnrollmentOperation,
  postEnrollment,
  type AdmissionHttpResponse,
} from "../src/applications/academy/enrollments/enrollment-admission.http.ts";
import { EnrollmentAdmissionService } from "../src/applications/academy/enrollments/enrollment-admission.service.ts";
import { PostgresEnrollmentStore } from "../src/applications/academy/enrollments/postgres/enrollment-admission.store.ts";

function testUrl(variable: string, username: string): URL {
  const value = process.env[variable];
  assert.ok(value, `Set ${variable} for the disposable PostgreSQL server`);
  const url = new URL(value);
  assert.equal(url.protocol, "postgresql:");
  assert.equal(url.hostname, "127.0.0.1");
  assert.match(url.pathname, /^\/ue005_[a-z0-9]+$/);
  assert.equal(url.username, username);
  assert.ok(url.port && !url.search && !url.hash);
  return url;
}

const adminUrl = testUrl("ACADEMY_TEST_DATABASE_URL", "postgres");
const runtimeUrl = testUrl("ACADEMY_TEST_RUNTIME_URL", "academy_admission_runtime");
const writerUrl = testUrl("ACADEMY_TEST_WRITER_URL", "academy_authority_writer");
for (const url of [runtimeUrl, writerUrl]) {
  assert.equal(url.host, adminUrl.host);
  assert.equal(url.pathname, adminUrl.pathname);
}

const admin = new Client({ connectionString: adminUrl.href, connectionTimeoutMillis: 3000 });
const writer = new Client({ connectionString: writerUrl.href, connectionTimeoutMillis: 3000 });
const store = new PostgresEnrollmentStore({ connectionString: runtimeUrl.href });
const service = new EnrollmentAdmissionService(store);
const migrationPath = new URL(
  "../src/applications/academy/enrollments/postgres/migrations/001_enrollment_admission.sql",
  import.meta.url,
);
const fixturePath = new URL("./fixtures/academy-enrollment.sql", import.meta.url);
const actor = {
  tenantId: "academy-a",
  actorId: "daniel",
  permissions: ["purchase:verify", "enrollment:admit", "enrollment:replay", "enrollment:read"],
};
const body = { offerId: "offer-a", quoteId: "quote-v1", purchaseId: "purchase-001" };
const exclusiveLock = "SELECT pg_advisory_xact_lock(hashtextextended('academy:enrollment-authority:' || $1, 0))";

async function transaction(client: Client, work: () => Promise<void>): Promise<void> {
  await client.query("BEGIN");
  try {
    await client.query("SET LOCAL lock_timeout = '3s'; SET LOCAL statement_timeout = '4s'");
    await work();
    assert.equal((await client.query("COMMIT")).command, "COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}

before(async () => {
  await admin.connect();
  const result = await admin.query(`SELECT datname, shobj_description(oid, 'pg_database') AS marker
    FROM pg_database WHERE datname = current_database()`);
  assert.deepEqual(result.rows, [{
    datname: adminUrl.pathname.slice(1),
    marker: "ENGINEERGAME UE-005 disposable integration database",
  }]);
  await writer.connect();
  await transaction(admin, async () => {
    await admin.query("DROP SCHEMA IF EXISTS academy CASCADE");
    await admin.query(await readFile(migrationPath, "utf8"));
  });
});

beforeEach(async () => {
  await transaction(admin, async () => {
    for (const tenant of ["academy-a", "academy-b"]) await admin.query(exclusiveLock, [tenant]);
    await admin.query("TRUNCATE academy.idempotency, academy.operations, academy.authority_scopes CASCADE");
    await admin.query(await readFile(fixturePath, "utf8"));
  });
});

after(async () => {
  await Promise.all([store.close(), admin.end(), writer.end()]);
});

function submit(
  idempotencyKey: unknown,
  selectors: unknown = body,
  caller: TrustedActor | undefined = actor,
  tenantId: string = actor.tenantId,
  admission = service,
): Promise<AdmissionHttpResponse> {
  return postEnrollment(admission, { actor: caller, tenantId, idempotencyKey, body: selectors });
}

async function counts(): Promise<{ operations: number; keys: number }> {
  const result = await admin.query(`SELECT (SELECT count(*) FROM academy.operations)::int AS operations,
    (SELECT count(*) FROM academy.idempotency)::int AS keys`);
  return result.rows[0];
}

async function assertDenied(response: Promise<AdmissionHttpResponse>, status: number): Promise<void> {
  const result = await response;
  assert.equal(result.status, status);
  assert.deepEqual(result.headers, {});
}

function operationId(response: AdmissionHttpResponse): string {
  assert.equal(response.status, 202);
  assert.match(response.headers.Location, /^\/v1\/operations\/[0-9a-f-]{36}$/);
  const id = response.headers.Location.split("/").at(-1);
  assert.ok(id);
  assert.deepEqual(response.body, { operationId: id, status: "PENDING" });
  return id;
}

function gate() {
  let release!: () => void;
  const promise = new Promise<void>((resolve) => { release = resolve; });
  return { promise, release };
}

async function waitFor(check: () => boolean | Promise<boolean>, message: string): Promise<void> {
  const deadline = performance.now() + 1000;
  do {
    if (await check()) return;
    await delay(10);
  } while (performance.now() < deadline);
  assert.fail(message);
}

async function blockedBy(blocker: number, waiting: number): Promise<void> {
  await waitFor(async () => {
    const result = await admin.query<{ blocked: boolean }>("SELECT $1 = ANY(pg_blocking_pids($2)) AS blocked", [
      blocker, waiting,
    ]);
    return result.rows[0].blocked;
  }, "Expected PostgreSQL to report the waiting backend blocked by its peer");
}

async function changeAuthority(sql: string): Promise<void> {
  await transaction(writer, async () => {
    await writer.query(exclusiveLock, [actor.tenantId]);
    await writer.query(sql);
    await writer.query("UPDATE academy.authority_scopes SET revision = revision + 1 WHERE tenant_id = $1", [
      actor.tenantId,
    ]);
  });
}

type DbQuery = (sql: string, params?: unknown[]) => Promise<QueryResult>;
type QueryExperiment = (sql: string, params: unknown[] | undefined, query: DbQuery, pid: number) => Promise<QueryResult>;

class ObservedStore extends PostgresEnrollmentStore {
  readonly backends: number[] = [];
  readonly reconciliationBackends: Promise<number>[] = [];
  private readonly experiment: QueryExperiment;

  constructor(experiment: QueryExperiment) {
    super({ connectionString: runtimeUrl.href });
    this.experiment = experiment;
  }

  protected override async checkout() {
    const client = await super.checkout();
    const pid = (await client.query<{ pid: number }>("SELECT pg_backend_pid() AS pid")).rows[0].pid;
    this.backends.push(pid);
    const query = client.query.bind(client) as DbQuery;
    return {
      query: ((sql: string, params?: unknown[]) => this.experiment(sql, params, query, pid)) as PoolClient["query"],
      release: client.release.bind(client),
      on: client.on.bind(client),
      removeListener: client.removeListener.bind(client),
    };
  }

  protected override reconciliationClient(): Client {
    const client = super.reconciliationClient();
    this.reconciliationBackends.push(new Promise<number>((resolve, reject) => {
      client.once("connect", () => {
        client.query<{ pid: number }>("SELECT pg_backend_pid() AS pid")
          .then((result) => resolve(result.rows[0].pid), reject);
      });
    }));
    return client;
  }
}

test("EA00 installs a fresh schema with durable settings and restricted roles", async () => {
  const settings = await admin.query(`SELECT current_setting('server_version_num')::int AS version,
    current_setting('fsync') AS fsync, current_setting('synchronous_commit') AS synchronous_commit,
    pg_is_in_recovery() AS replica,
    (SELECT relpersistence FROM pg_class WHERE oid = 'academy.operations'::regclass) AS persistence,
    (SELECT relpersistence FROM pg_class WHERE oid = 'academy.idempotency'::regclass) AS mapping_persistence`);
  assert.deepEqual(settings.rows, [{
    version: 170012, fsync: "on", synchronous_commit: "on", replica: false,
    persistence: "p", mapping_persistence: "p",
  }]);
  const constraints = await admin.query(`SELECT conname, condeferred FROM pg_constraint
    WHERE connamespace = 'academy'::regnamespace AND conname IN (
      'enrollment_idempotency_scope', 'enrollment_obligation_unique', 'enrollment_idempotency_operation'
    ) ORDER BY conname`);
  assert.deepEqual(constraints.rows, [
    { conname: "enrollment_idempotency_operation", condeferred: true },
    { conname: "enrollment_idempotency_scope", condeferred: false },
    { conname: "enrollment_obligation_unique", condeferred: false },
  ]);
  assert.deepEqual((await admin.query(`SELECT
    has_table_privilege('academy_admission_runtime', 'academy.operations', 'INSERT') AS admits,
    has_table_privilege('academy_admission_runtime', 'academy.purchases', 'UPDATE') AS can_change_purchase,
    has_table_privilege('academy_authority_writer', 'academy.operations', 'INSERT') AS writer_can_admit`)).rows,
  [{ admits: true, can_change_purchase: false, writer_can_admit: false }]);
});

test("EA01 admits Daniel and exposes the committed operation", async () => {
  const id = operationId(await submit("ea01"));
  const operation = await admin.query(`SELECT operation_id, tenant_id, learner_id, offering_id, status,
    authority_revision, prerequisites FROM academy.operations`);
  assert.deepEqual(operation.rows, [{
    operation_id: id, tenant_id: "academy-a", learner_id: "daniel", offering_id: "foundations-2026",
    status: "PENDING", authority_revision: 1, prerequisites: {
      ...body, tenantId: "academy-a", learnerId: "daniel", amountCents: 30000, currency: "USD",
      eligibilityPolicyVersion: "eligibility-v1", approvalPolicyVersion: "approval-v1", approvalRef: "approval-001",
    },
  }]);
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA02 matches canonical replay across property order and conflicts on each changed selector", async () => {
  const first = await submit("ea02");
  operationId(first);
  const reordered = { purchaseId: body.purchaseId, offerId: body.offerId, quoteId: body.quoteId };
  assert.deepEqual(await submit("ea02", reordered), first);
  for (const change of [{ purchaseId: "different" }, { quoteId: "different" }, { offerId: "offer-a-alias" }]) {
    await assertDenied(submit("ea02", { ...body, ...change }), 409);
  }
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA03 concurrent same-key requests wait on separate backends and acknowledge only after commit", async () => {
  const continueCommit = gate();
  let reachedCommit = false;
  const observation = new ObservedStore(async (sql, params, query) => {
    if (sql === "COMMIT") {
      reachedCommit = true;
      await continueCommit.promise;
    }
    return query(sql, params);
  });
  const admission = new EnrollmentAdmissionService(observation);
  let firstAcknowledged = false;
  const first = submit("ea03", body, actor, actor.tenantId, admission).then((response) => {
    firstAcknowledged = true;
    return response;
  });
  let second: Promise<AdmissionHttpResponse> | undefined;
  try {
    await waitFor(() => reachedCommit, "First request did not reach COMMIT");
    second = submit("ea03", body, actor, actor.tenantId, admission);
    await waitFor(() => observation.backends.length === 2, "Second backend was not checked out");
    assert.notEqual(observation.backends[0], observation.backends[1]);
    await blockedBy(observation.backends[0], observation.backends[1]);
    assert.equal(firstAcknowledged, false);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    continueCommit.release();
    await Promise.all([first, second]);
    await observation.close();
  }
  operationId(await first);
  assert.deepEqual(await second, await first);
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA04 different-key concurrent offers for one offering admit at most one obligation", async () => {
  const keepOpen = gate();
  let reachedCommit = false;
  const observation = new ObservedStore(async (sql, params, query) => {
    if (sql === "COMMIT") {
      reachedCommit = true;
      await keepOpen.promise;
    }
    return query(sql, params);
  });
  const admission = new EnrollmentAdmissionService(observation);
  const first = submit("ea04-first", body, actor, actor.tenantId, admission);
  let second: Promise<AdmissionHttpResponse> | undefined;
  try {
    await waitFor(() => reachedCommit, "First request did not reach commit");
    second = submit("ea04-alias", { ...body, offerId: "offer-a-alias" }, actor, actor.tenantId, admission);
    await waitFor(() => observation.backends.length === 2, "Second backend was not checked out");
    await blockedBy(observation.backends[0], observation.backends[1]);
  } finally {
    keepOpen.release();
    await Promise.all([first, second]);
    await observation.close();
  }
  operationId(await first);
  assert.ok(second);
  await assertDenied(second, 409);
  await assertDenied(submit("ea04-third"), 409);
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA05 independently authorizes admission, purchase verification, replay and operation reads", async () => {
  const without = (permission: string) => ({
    ...actor, permissions: actor.permissions.filter((item) => item !== permission),
  });
  await assertDenied(postEnrollment(service, { actor: undefined, tenantId: actor.tenantId, idempotencyKey: "ea05", body }), 401);
  await assertDenied(submit("ea05", body, without("enrollment:admit")), 403);
  await assertDenied(submit("ea05", body, without("purchase:verify")), 403);
  await assertDenied(submit("ea05", body, actor, "academy-b"), 403);
  assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  const id = operationId(await submit("ea05", body, without("enrollment:replay")));
  await assertDenied(submit("ea05", body, without("enrollment:replay")), 403);
  await assertDenied(submit("ea05", { ...body, quoteId: "other" }, without("enrollment:replay")), 403);
  await assertDenied(getEnrollmentOperation(service, without("enrollment:read"), actor.tenantId, id), 403);
  await assertDenied(getEnrollmentOperation(service, actor, "academy-b", id), 403);
  await assertDenied(getEnrollmentOperation(service, { ...actor, actorId: "other" }, actor.tenantId, id), 404);
  const tenantB = { ...actor, tenantId: "academy-b" };
  await assertDenied(getEnrollmentOperation(service, tenantB, tenantB.tenantId, id), 404);
  await assertDenied(submit("ea05", body, { ...actor, actorId: "other" }), 422);
  const otherId = operationId(await submit("ea05", body, tenantB, tenantB.tenantId));
  assert.notEqual(id, otherId);
  assert.deepEqual(await counts(), { operations: 2, keys: 2 });
});

test("EA06 rejects invalid selectors, trusted text encoding aliases and malformed keys without writes", async () => {
  for (const key of [null, "", "x\n", "a".repeat(129)]) await assertDenied(submit(key), 400);
  for (const invalid of [
    { ...body, tenantId: "academy-a" }, { ...body, quoteId: " quote-v1" },
    { ...body, offerId: "bad\u0000id" }, { ...body, purchaseId: "\ud800" },
  ]) await assertDenied(submit("ea06", invalid), 400);
  await assertDenied(submit("ea06", body, { ...actor, actorId: "bad\ud800" }), 401);
  assert.deepEqual(await counts(), { operations: 0, keys: 0 });
});

test("EA07 rejects malformed, unavailable, stale and cross-tenant authoritative evidence", async () => {
  await changeAuthority(`UPDATE academy.purchases SET evidence = evidence || '{"amountCents":"30000"}'
    WHERE tenant_id = 'academy-a' AND offer_id = 'offer-a'`);
  assert.deepEqual((await submit("ea07")).body, { code: "INVALID_PURCHASE_EVIDENCE" });
  await changeAuthority(`UPDATE academy.purchases SET evidence = evidence || '{"tenantId":"academy-b","amountCents":30000}'
    WHERE tenant_id = 'academy-a' AND offer_id = 'offer-a'`);
  assert.deepEqual((await submit("ea07")).body, { code: "INVALID_PURCHASE_EVIDENCE" });
  await changeAuthority("DELETE FROM academy.purchases WHERE tenant_id = 'academy-a' AND offer_id = 'offer-a'");
  assert.deepEqual((await submit("ea07")).body, { code: "RECONCILIATION_REQUIRED" });
  await changeAuthority(`UPDATE academy.pricing SET evidence = evidence || '{"quoteId":"quote-v2"}'
    WHERE tenant_id = 'academy-a' AND offer_id = 'offer-a'`);
  assert.deepEqual((await submit("ea07")).body, { code: "CONSENT_MISMATCH" });
  assert.deepEqual(await counts(), { operations: 0, keys: 0 });
});

test("EA08 a writer that locks first makes its updated facts visible to admission", async () => {
  const observation = new ObservedStore((sql, params, query) => query(sql, params));
  const admission = new EnrollmentAdmissionService(observation);
  const writerPid = (await writer.query<{ pid: number }>("SELECT pg_backend_pid() AS pid")).rows[0].pid;
  let pending: Promise<AdmissionHttpResponse> | undefined;
  try {
    await transaction(writer, async () => {
      await writer.query(exclusiveLock, [actor.tenantId]);
      await writer.query(`UPDATE academy.eligibility SET evidence = evidence || '{"decision":"INELIGIBLE"}'
        WHERE tenant_id = 'academy-a' AND offer_id = 'offer-a'`);
      await writer.query("UPDATE academy.authority_scopes SET revision = 2 WHERE tenant_id = $1", [actor.tenantId]);
      pending = submit("ea08", body, actor, actor.tenantId, admission);
      await waitFor(() => observation.backends.length === 1, "Admission backend was not checked out");
      await blockedBy(writerPid, observation.backends[0]);
    });
    assert.ok(pending);
    const denied = await pending;
    assert.equal(denied.status, 422);
    assert.deepEqual(denied.body, { code: "INELIGIBLE" });
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    await pending;
    await observation.close();
  }
});

test("EA09 a cooperating writer waits through admission commit and replay remains historical", async () => {
  const keepOpen = gate();
  let reachedCommit = false;
  const observation = new ObservedStore(async (sql, params, query) => {
    if (sql === "COMMIT") {
      reachedCommit = true;
      await keepOpen.promise;
    }
    return query(sql, params);
  });
  const writerPid = (await writer.query<{ pid: number }>("SELECT pg_backend_pid() AS pid")).rows[0].pid;
  const admission = new EnrollmentAdmissionService(observation);
  const pending = submit("ea09", body, actor, actor.tenantId, admission);
  let update: Promise<void> | undefined;
  try {
    await waitFor(() => reachedCommit, "Admission did not reach COMMIT");
    update = changeAuthority("DELETE FROM academy.purchases WHERE tenant_id = 'academy-a'");
    await blockedBy(observation.backends[0], writerPid);
    assert.equal((await admin.query("SELECT revision FROM academy.authority_scopes WHERE tenant_id = 'academy-a'")).rows[0].revision, 1);
  } finally {
    keepOpen.release();
    await Promise.all([pending, update]);
    await observation.close();
  }
  const response = await pending;
  operationId(response);
  assert.deepEqual(await submit("ea09"), response);
  assert.deepEqual((await admin.query(`SELECT o.authority_revision, s.revision
    FROM academy.operations o JOIN academy.authority_scopes s USING (tenant_id)`)).rows,
  [{ authority_revision: 1, revision: 2 }]);
});

test("EA10 failure between related writes rolls back the reserved key and operation", async () => {
  await admin.query("ALTER TABLE academy.operations ADD CONSTRAINT test_deny_insert CHECK (false) NOT VALID");
  try {
    await assertDenied(submit("ea10"), 503);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    await admin.query("ALTER TABLE academy.operations DROP CONSTRAINT test_deny_insert");
  }
  operationId(await submit("ea10"));
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA11 lost response is safely replayed and a new pool retrieves the operation", async () => {
  const firstStore = new PostgresEnrollmentStore({ connectionString: runtimeUrl.href });
  let admitted: AdmissionHttpResponse;
  try {
    admitted = await submit("ea11", body, actor, actor.tenantId, new EnrollmentAdmissionService(firstStore));
  } finally {
    await firstStore.close();
  }
  const id = operationId(admitted);
  const secondStore = new PostgresEnrollmentStore({ connectionString: runtimeUrl.href });
  try {
    const secondService = new EnrollmentAdmissionService(secondStore);
    assert.deepEqual(await submit("ea11", body, actor, actor.tenantId, secondService), admitted);
    assert.deepEqual(await getEnrollmentOperation(secondService, actor, actor.tenantId, id), {
      status: 200, headers: {}, body: admitted.body,
    });
  } finally {
    await secondStore.close();
  }
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});

test("EA12 a lost COMMIT acknowledgment is reconciled over a fresh primary backend", async () => {
  const observation = new ObservedStore(async (sql, params, query) => {
    const result = await query(sql, params);
    if (sql === "COMMIT") {
      assert.equal(result.command, "COMMIT");
      throw new Error("Injected lost commit acknowledgment");
    }
    return result;
  });
  try {
    const admission = new EnrollmentAdmissionService(observation);
    operationId(await submit("ea12", body, actor, actor.tenantId, admission));
    assert.equal(observation.reconciliationBackends.length, 1);
    assert.notEqual(await observation.reconciliationBackends[0], observation.backends[0]);
    assert.deepEqual(await counts(), { operations: 1, keys: 1 });
  } finally {
    await observation.close();
  }
});

test("EA13 an uncertain reservation without a provable commit returns 503 without Location", async () => {
  const observation = new ObservedStore(async (sql, params, query) => {
    if (sql === "COMMIT") throw new Error("Injected failure before COMMIT reached the server");
    return query(sql, params);
  });
  try {
    const admission = new EnrollmentAdmissionService(observation);
    await assertDenied(submit("ea13", body, actor, actor.tenantId, admission), 503);
    assert.equal(observation.reconciliationBackends.length, 1);
    assert.notEqual(await observation.reconciliationBackends[0], observation.backends[0]);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    await observation.close();
  }
  operationId(await submit("ea13"));
});

test("EA14 an aborted transaction returning a ROLLBACK command tag cannot acknowledge", async () => {
  let command: string | undefined;
  const observation = new ObservedStore(async (sql, params, query) => {
    if (sql !== "COMMIT") return query(sql, params);
    await assert.rejects(query("SELECT 1 / 0"), { code: "22012" });
    const result = await query(sql, params);
    command = result.command;
    return result;
  });
  try {
    await assertDenied(submit("ea14", body, actor, actor.tenantId, new EnrollmentAdmissionService(observation)), 503);
    assert.equal(command, "ROLLBACK");
    assert.equal(observation.reconciliationBackends.length, 0);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    await observation.close();
  }
});

test("EA15 a database connection loss during authority reads fails closed", async () => {
  const observation = new ObservedStore(async (sql, params, query, pid) => {
    if (sql.includes("SELECT evidence FROM academy.eligibility")) {
      const stopped = await admin.query<{ stopped: boolean }>("SELECT pg_terminate_backend($1) AS stopped", [pid]);
      assert.equal(stopped.rows[0].stopped, true);
    }
    return query(sql, params);
  });
  try {
    await assertDenied(submit("ea15", body, actor, actor.tenantId, new EnrollmentAdmissionService(observation)), 503);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  } finally {
    await observation.close();
  }
});

test("EA16 authority lock timeout rolls back the key before it can be replayed", async () => {
  await transaction(writer, async () => {
    await writer.query(exclusiveLock, [actor.tenantId]);
    await assertDenied(submit("ea16"), 503);
    assert.deepEqual(await counts(), { operations: 0, keys: 0 });
  });
  operationId(await submit("ea16"));
  assert.deepEqual(await counts(), { operations: 1, keys: 1 });
});
