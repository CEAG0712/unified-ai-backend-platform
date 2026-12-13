import { authorizeTenantAction, type TrustedActor } from "../../../platform/identity/authorization.policy.ts";
import {
  validateApprovalEvidence,
  validateConsentEvidence,
  validateEligibilityEvidence,
  validatePricingEvidence,
  validatePurchaseEvidence,
  validatePurchaseVerificationRequest,
  type EvidenceScope,
  type VerifiedBusinessPrerequisites,
} from "./purchase-verification.validation.ts";

export interface PurchaseContext extends EvidenceScope {
  readonly requestedQuoteId: string;
  readonly purchaseId: string;
}

export interface PricedPurchaseContext extends PurchaseContext {
  readonly applicableQuoteId: string;
  readonly amountCents: number;
  readonly currency: "USD";
}

export interface PurchaseVerificationAuthorities {
  findEligibility(context: PurchaseContext): Promise<unknown>;
  resolveApplicablePrice(context: PurchaseContext): Promise<unknown>;
  findConsent(context: PricedPurchaseContext): Promise<unknown>;
  findApproval(context: PricedPurchaseContext): Promise<unknown>;
  findPurchase(context: PricedPurchaseContext): Promise<unknown>;
}

export const PURCHASE_VERIFY_PERMISSION = "purchase:verify";

export type PurchaseVerificationFailure =
  | "INVALID_REQUEST"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "INELIGIBLE"
  | "ELIGIBILITY_UNDETERMINED"
  | "INVALID_ELIGIBILITY_EVIDENCE"
  | "PRICING_UNDETERMINED"
  | "INVALID_PRICING_EVIDENCE"
  | "CONSENT_NOT_ESTABLISHED"
  | "CONSENT_MISMATCH"
  | "INVALID_CONSENT_EVIDENCE"
  | "APPROVAL_REQUIRED"
  | "APPROVAL_DENIED"
  | "APPROVAL_UNDETERMINED"
  | "INVALID_APPROVAL_EVIDENCE"
  | "PURCHASE_NOT_VERIFIED"
  | "RECONCILIATION_REQUIRED"
  | "INVALID_PURCHASE_EVIDENCE";

export type PurchaseVerificationResult =
  | {
      readonly decision: "VERIFIED_PREREQUISITES";
      readonly prerequisites: VerifiedBusinessPrerequisites;
    }
  | {
      readonly decision: PurchaseVerificationFailure;
      readonly prerequisites: null;
    };

export interface AcademyPurchaseVerificationOperation {
  verify(
    actor: TrustedActor | undefined,
    requestedTenantId: string,
    request: unknown,
  ): Promise<PurchaseVerificationResult>;
}

function failure(decision: PurchaseVerificationFailure): PurchaseVerificationResult {
  return { decision, prerequisites: null };
}

function matchesScope(evidence: EvidenceScope, context: EvidenceScope): boolean {
  return evidence.tenantId === context.tenantId
    && evidence.learnerId === context.learnerId
    && evidence.offerId === context.offerId;
}

export class AcademyPurchaseVerificationService implements AcademyPurchaseVerificationOperation {
  private readonly authorities: PurchaseVerificationAuthorities;

  constructor(authorities: PurchaseVerificationAuthorities) {
    this.authorities = authorities;
  }

  async verify(
    actor: TrustedActor | undefined,
    requestedTenantId: string,
    request: unknown,
  ): Promise<PurchaseVerificationResult> {
    const validatedRequest = validatePurchaseVerificationRequest(request);
    if (!validatedRequest.valid) {
      return failure("INVALID_REQUEST");
    }

    const authorization = authorizeTenantAction(actor, requestedTenantId, PURCHASE_VERIFY_PERMISSION);
    if (authorization !== "ALLOW") {
      return failure(authorization);
    }
    // The shared policy's ALLOW decision requires an actor but does not narrow its type.
    if (!actor) {
      throw new Error("Missing authorized actor");
    }

    const { offerId, quoteId: requestedQuoteId, purchaseId } = validatedRequest.value;
    const { tenantId, actorId: learnerId } = actor;
    const context: PurchaseContext = { tenantId, learnerId, offerId, requestedQuoteId, purchaseId };

    let raw: unknown;
    try {
      raw = await this.authorities.findEligibility({ ...context });
    } catch {
      return failure("ELIGIBILITY_UNDETERMINED");
    }
    if (raw === null) {
      return failure("ELIGIBILITY_UNDETERMINED");
    }
    const eligibility = validateEligibilityEvidence(raw);
    if (!eligibility.valid || !matchesScope(eligibility.value, context)) {
      return failure("INVALID_ELIGIBILITY_EVIDENCE");
    }
    if (eligibility.value.decision === "INELIGIBLE") {
      return failure("INELIGIBLE");
    }
    if (eligibility.value.decision === "UNDETERMINED") {
      return failure("ELIGIBILITY_UNDETERMINED");
    }
    const eligibilityPolicyVersion = eligibility.value.policyVersion;

    try {
      raw = await this.authorities.resolveApplicablePrice({ ...context });
    } catch {
      return failure("PRICING_UNDETERMINED");
    }
    if (raw === null) {
      return failure("PRICING_UNDETERMINED");
    }
    const pricing = validatePricingEvidence(raw);
    if (!pricing.valid || pricing.value.tenantId !== tenantId || pricing.value.offerId !== offerId) {
      return failure("INVALID_PRICING_EVIDENCE");
    }

    const { quoteId: applicableQuoteId, amountCents, currency } = pricing.value;
    const priced: PricedPurchaseContext = { ...context, applicableQuoteId, amountCents, currency };
    try {
      raw = await this.authorities.findConsent({ ...priced });
    } catch {
      return failure("CONSENT_NOT_ESTABLISHED");
    }
    if (raw === null) {
      return failure("CONSENT_NOT_ESTABLISHED");
    }
    const consent = validateConsentEvidence(raw);
    if (!consent.valid) {
      return failure("INVALID_CONSENT_EVIDENCE");
    }
    if (!matchesScope(consent.value, context) || consent.value.quoteId !== requestedQuoteId
      || consent.value.quoteId !== applicableQuoteId || consent.value.acceptedAmountCents !== amountCents
      || consent.value.currency !== currency) {
      return failure("CONSENT_MISMATCH");
    }

    try {
      raw = await this.authorities.findApproval({ ...priced });
    } catch {
      return failure("APPROVAL_UNDETERMINED");
    }
    if (raw === null) {
      return failure("APPROVAL_UNDETERMINED");
    }
    const approval = validateApprovalEvidence(raw);
    if (!approval.valid || !matchesScope(approval.value, context)
      || approval.value.quoteId !== applicableQuoteId) {
      return failure("INVALID_APPROVAL_EVIDENCE");
    }
    switch (approval.value.decision) {
      case "REQUIRED": return failure("APPROVAL_REQUIRED");
      case "DENIED": return failure("APPROVAL_DENIED");
      case "UNDETERMINED": return failure("APPROVAL_UNDETERMINED");
    }
    const { policyVersion: approvalPolicyVersion, approvalRef } = approval.value;

    try {
      raw = await this.authorities.findPurchase({ ...priced });
    } catch {
      return failure("RECONCILIATION_REQUIRED");
    }
    if (raw === null) {
      return failure("RECONCILIATION_REQUIRED");
    }
    const purchase = validatePurchaseEvidence(raw);
    if (!purchase.valid || !matchesScope(purchase.value, context)
      || purchase.value.purchaseId !== purchaseId || purchase.value.quoteId !== applicableQuoteId
      || purchase.value.amountCents !== amountCents || purchase.value.currency !== currency) {
      return failure("INVALID_PURCHASE_EVIDENCE");
    }
    if (purchase.value.outcome === "FAILED") {
      return failure("PURCHASE_NOT_VERIFIED");
    }
    if (purchase.value.outcome === "UNKNOWN") {
      return failure("RECONCILIATION_REQUIRED");
    }

    return {
      decision: "VERIFIED_PREREQUISITES",
      prerequisites: {
        tenantId, learnerId, offerId, quoteId: applicableQuoteId, purchaseId, amountCents,
        currency, eligibilityPolicyVersion, approvalPolicyVersion, approvalRef,
      },
    };
  }
}
