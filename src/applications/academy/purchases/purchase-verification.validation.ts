export interface PurchaseVerificationRequest {
  readonly offerId: string;
  readonly quoteId: string;
  readonly purchaseId: string;
}

export type ValidationResult<T> =
  | { readonly valid: true; readonly value: T }
  | { readonly valid: false };

export interface EvidenceScope {
  readonly tenantId: string;
  readonly learnerId: string;
  readonly offerId: string;
}

export interface EligibilityEvidence extends EvidenceScope {
  readonly policyVersion: string;
  readonly decision: "ELIGIBLE" | "INELIGIBLE" | "UNDETERMINED";
}

export interface PricingEvidence {
  readonly tenantId: string;
  readonly offerId: string;
  readonly quoteId: string;
  readonly amountCents: number;
  readonly currency: "USD";
}

export interface ConsentEvidence extends EvidenceScope {
  readonly quoteId: string;
  readonly acceptedAmountCents: number;
  readonly currency: "USD";
}

export interface ApprovalEvidence extends EvidenceScope {
  readonly quoteId: string;
  readonly policyVersion: string;
  readonly approvalRef: string;
  readonly decision: "SATISFIED" | "REQUIRED" | "DENIED" | "UNDETERMINED";
}

export interface PurchaseEvidence extends EvidenceScope {
  readonly purchaseId: string;
  readonly quoteId: string;
  readonly amountCents: number;
  readonly currency: "USD";
  readonly outcome: "SUCCEEDED" | "FAILED" | "UNKNOWN";
}

export interface VerifiedBusinessPrerequisites extends EvidenceScope {
  readonly quoteId: string;
  readonly purchaseId: string;
  readonly amountCents: number;
  readonly currency: "USD";
  readonly eligibilityPolicyVersion: string;
  readonly approvalPolicyVersion: string;
  readonly approvalRef: string;
}

function isPlainRecord(input: unknown, fieldCount: number): input is object {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return false;
  }
  const prototype: unknown = Object.getPrototypeOf(input);
  return (prototype === Object.prototype || prototype === null)
    && Reflect.ownKeys(input).length === fieldCount;
}

// Every required key must also pass its value check, so extras cannot replace one.
function ownDataValue(input: object, key: string): unknown {
  const descriptor = Object.getOwnPropertyDescriptor(input, key);
  return descriptor?.enumerable && Object.hasOwn(descriptor, "value")
    ? descriptor.value
    : undefined;
}

function isIdentifier(input: unknown): input is string {
  return typeof input === "string" && input.length >= 1
    && input.length <= 128 && input.trim() === input;
}

function isAmount(input: unknown): input is number {
  return typeof input === "number" && Number.isSafeInteger(input)
    && input >= 0 && input <= 100_000_000;
}

function readScope(input: object): EvidenceScope | undefined {
  const tenantId = ownDataValue(input, "tenantId");
  const learnerId = ownDataValue(input, "learnerId");
  const offerId = ownDataValue(input, "offerId");
  if (!isIdentifier(tenantId) || !isIdentifier(learnerId) || !isIdentifier(offerId)) {
    return undefined;
  }
  return { tenantId, learnerId, offerId };
}

export function validatePurchaseVerificationRequest(
  input: unknown,
): ValidationResult<PurchaseVerificationRequest> {
  if (!isPlainRecord(input, 3)) {
    return { valid: false };
  }
  const offerId = ownDataValue(input, "offerId");
  const quoteId = ownDataValue(input, "quoteId");
  const purchaseId = ownDataValue(input, "purchaseId");
  if (!isIdentifier(offerId) || !isIdentifier(quoteId) || !isIdentifier(purchaseId)) {
    return { valid: false };
  }
  return { valid: true, value: { offerId, quoteId, purchaseId } };
}

export function validateEligibilityEvidence(input: unknown): ValidationResult<EligibilityEvidence> {
  if (!isPlainRecord(input, 5)) {
    return { valid: false };
  }
  const scope = readScope(input);
  const policyVersion = ownDataValue(input, "policyVersion");
  const decision = ownDataValue(input, "decision");
  if (!scope || !isIdentifier(policyVersion)
    || (decision !== "ELIGIBLE" && decision !== "INELIGIBLE" && decision !== "UNDETERMINED")) {
    return { valid: false };
  }
  return { valid: true, value: { ...scope, policyVersion, decision } };
}

export function validatePricingEvidence(input: unknown): ValidationResult<PricingEvidence> {
  if (!isPlainRecord(input, 5)) {
    return { valid: false };
  }
  const tenantId = ownDataValue(input, "tenantId");
  const offerId = ownDataValue(input, "offerId");
  const quoteId = ownDataValue(input, "quoteId");
  const amountCents = ownDataValue(input, "amountCents");
  const currency = ownDataValue(input, "currency");
  if (!isIdentifier(tenantId) || !isIdentifier(offerId) || !isIdentifier(quoteId)
    || !isAmount(amountCents) || currency !== "USD") {
    return { valid: false };
  }
  return { valid: true, value: { tenantId, offerId, quoteId, amountCents, currency } };
}

export function validateConsentEvidence(input: unknown): ValidationResult<ConsentEvidence> {
  if (!isPlainRecord(input, 6)) {
    return { valid: false };
  }
  const scope = readScope(input);
  const quoteId = ownDataValue(input, "quoteId");
  const acceptedAmountCents = ownDataValue(input, "acceptedAmountCents");
  const currency = ownDataValue(input, "currency");
  if (!scope || !isIdentifier(quoteId) || !isAmount(acceptedAmountCents) || currency !== "USD") {
    return { valid: false };
  }
  return { valid: true, value: { ...scope, quoteId, acceptedAmountCents, currency } };
}

export function validateApprovalEvidence(input: unknown): ValidationResult<ApprovalEvidence> {
  if (!isPlainRecord(input, 7)) {
    return { valid: false };
  }
  const scope = readScope(input);
  const quoteId = ownDataValue(input, "quoteId");
  const policyVersion = ownDataValue(input, "policyVersion");
  const approvalRef = ownDataValue(input, "approvalRef");
  const decision = ownDataValue(input, "decision");
  if (!scope || !isIdentifier(quoteId) || !isIdentifier(policyVersion) || !isIdentifier(approvalRef)
    || (decision !== "SATISFIED" && decision !== "REQUIRED"
      && decision !== "DENIED" && decision !== "UNDETERMINED")) {
    return { valid: false };
  }
  return { valid: true, value: { ...scope, quoteId, policyVersion, approvalRef, decision } };
}

export function validatePurchaseEvidence(input: unknown): ValidationResult<PurchaseEvidence> {
  if (!isPlainRecord(input, 8)) {
    return { valid: false };
  }
  const scope = readScope(input);
  const purchaseId = ownDataValue(input, "purchaseId");
  const quoteId = ownDataValue(input, "quoteId");
  const amountCents = ownDataValue(input, "amountCents");
  const currency = ownDataValue(input, "currency");
  const outcome = ownDataValue(input, "outcome");
  if (!scope || !isIdentifier(purchaseId) || !isIdentifier(quoteId)
    || !isAmount(amountCents) || currency !== "USD"
    || (outcome !== "SUCCEEDED" && outcome !== "FAILED" && outcome !== "UNKNOWN")) {
    return { valid: false };
  }
  return { valid: true, value: { ...scope, purchaseId, quoteId, amountCents, currency, outcome } };
}
