import type { PoolClient } from "pg";
import type {
  PricedPurchaseContext,
  PurchaseContext,
  PurchaseVerificationAuthorities,
} from "../../purchases/purchase-verification.service.ts";

export class PostgresPurchaseAuthorities implements PurchaseVerificationAuthorities {
  private readonly client: Pick<PoolClient, "query">;
  private queryFailed = false;

  constructor(client: Pick<PoolClient, "query">) {
    this.client = client;
  }

  get failed(): boolean {
    return this.queryFailed;
  }

  private async evidence(sql: string, values: readonly string[]): Promise<unknown> {
    try {
      const result = await this.client.query<{ evidence: unknown }>(sql, [...values]);
      return result.rows[0]?.evidence ?? null;
    } catch (error) {
      this.queryFailed = true;
      throw error;
    }
  }

  findEligibility(context: PurchaseContext): Promise<unknown> {
    return this.evidence(
      "SELECT evidence FROM academy.eligibility WHERE tenant_id = $1 AND learner_id = $2 AND offer_id = $3",
      [context.tenantId, context.learnerId, context.offerId],
    );
  }

  resolveApplicablePrice(context: PurchaseContext): Promise<unknown> {
    return this.evidence(
      "SELECT evidence FROM academy.pricing WHERE tenant_id = $1 AND offer_id = $2",
      [context.tenantId, context.offerId],
    );
  }

  findConsent(context: PricedPurchaseContext): Promise<unknown> {
    return this.evidence(
      `SELECT evidence FROM academy.consent
       WHERE tenant_id = $1 AND learner_id = $2 AND offer_id = $3 AND quote_id = $4`,
      [context.tenantId, context.learnerId, context.offerId, context.requestedQuoteId],
    );
  }

  findApproval(context: PricedPurchaseContext): Promise<unknown> {
    return this.evidence(
      `SELECT evidence FROM academy.approvals
       WHERE tenant_id = $1 AND learner_id = $2 AND offer_id = $3 AND quote_id = $4`,
      [context.tenantId, context.learnerId, context.offerId, context.applicableQuoteId],
    );
  }

  findPurchase(context: PricedPurchaseContext): Promise<unknown> {
    return this.evidence(
      `SELECT evidence FROM academy.purchases
       WHERE tenant_id = $1 AND learner_id = $2 AND offer_id = $3 AND purchase_id = $4`,
      [context.tenantId, context.learnerId, context.offerId, context.purchaseId],
    );
  }
}
