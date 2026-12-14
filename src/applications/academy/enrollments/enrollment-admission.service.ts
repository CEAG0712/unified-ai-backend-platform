import { randomUUID } from "node:crypto";
import { authorizeTenantAction, type TrustedActor } from "../../../platform/identity/authorization.policy.ts";
import {
  AcademyPurchaseVerificationService,
  PURCHASE_VERIFY_PERMISSION,
  type PurchaseVerificationAuthorities,
  type PurchaseVerificationFailure,
} from "../purchases/purchase-verification.service.ts";
import {
  validatePurchaseVerificationRequest,
  type PurchaseVerificationRequest,
  type VerifiedBusinessPrerequisites,
} from "../purchases/purchase-verification.validation.ts";

export const ENROLLMENT_ADMIT = "enrollment:admit";
export const ENROLLMENT_REPLAY = "enrollment:replay";
export const ENROLLMENT_READ = "enrollment:read";

export interface EnrollmentOwner {
  readonly tenantId: string;
  readonly actorId: string;
}

export interface AdmissionKey extends EnrollmentOwner {
  readonly action: typeof ENROLLMENT_ADMIT;
  readonly idempotencyKey: string;
}

export interface EnrollmentOperation {
  readonly operationId: string;
  readonly status: "PENDING";
}

export interface CommittedAdmission {
  readonly request: PurchaseVerificationRequest;
  readonly operation: EnrollmentOperation;
}

export type AdmissionResult =
  | { readonly decision: "CREATED" | "REPLAYED"; readonly operation: EnrollmentOperation }
  | { readonly decision: "INVALID_REQUEST" | "UNAUTHENTICATED" | "FORBIDDEN" | "CONFLICT" | "UNAVAILABLE" }
  | { readonly decision: "PREREQUISITES_REJECTED"; readonly reason: PurchaseVerificationFailure };

export interface AdmissionTransaction {
  readonly authorities: PurchaseVerificationAuthorities;
  reserve(request: PurchaseVerificationRequest, operationId: string): Promise<boolean>;
  findCommitted(): Promise<CommittedAdmission | null>;
  lockAuthority(): Promise<number | null>;
  findOffering(offerId: string): Promise<string | null>;
  hasObligation(offeringId: string): Promise<boolean>;
  insertOperation(
    operationId: string,
    offeringId: string,
    authorityRevision: number,
    prerequisites: VerifiedBusinessPrerequisites,
  ): Promise<boolean>;
}

export class UncertainEnrollmentCommit extends Error {}

export interface EnrollmentStore {
  transact(key: AdmissionKey, work: (transaction: AdmissionTransaction) => Promise<AdmissionResult>): Promise<AdmissionResult>;
  reconcile(key: AdmissionKey): Promise<CommittedAdmission | null>;
  findOperation(owner: EnrollmentOwner, operationId: string): Promise<EnrollmentOperation | null>;
}

export type OperationResult =
  | { readonly decision: "FOUND"; readonly operation: EnrollmentOperation }
  | { readonly decision: "INVALID_REQUEST" | "UNAUTHENTICATED" | "FORBIDDEN" | "NOT_FOUND" | "UNAVAILABLE" };

function isPostgresText(value: string): boolean {
  return !/[\u0000\uD800-\uDFFF]/u.test(value);
}

function allowActor(
  actor: TrustedActor | undefined,
  tenantId: string,
  permission: string,
): TrustedActor | "UNAUTHENTICATED" | "FORBIDDEN" {
  const decision = authorizeTenantAction(actor, tenantId, permission);
  if (decision !== "ALLOW") return decision;
  if (!actor || !isPostgresText(actor.actorId) || !isPostgresText(actor.tenantId)) return "UNAUTHENTICATED";
  return { actorId: actor.actorId, tenantId: actor.tenantId, permissions: [...actor.permissions] };
}

function replay(existing: CommittedAdmission | null, request: PurchaseVerificationRequest): AdmissionResult {
  if (!existing) return { decision: "UNAVAILABLE" };
  if (existing.request.offerId !== request.offerId || existing.request.quoteId !== request.quoteId
    || existing.request.purchaseId !== request.purchaseId) {
    return { decision: "CONFLICT" };
  }
  return { decision: "REPLAYED", operation: existing.operation };
}

export class EnrollmentAdmissionService {
  private readonly store: EnrollmentStore;

  constructor(store: EnrollmentStore) {
    this.store = store;
  }

  async admit(
    actor: TrustedActor | undefined,
    tenantId: string,
    idempotencyKey: unknown,
    body: unknown,
  ): Promise<AdmissionResult> {
    const trusted = allowActor(actor, tenantId, ENROLLMENT_ADMIT);
    if (typeof trusted === "string") return { decision: trusted };
    if (authorizeTenantAction(trusted, tenantId, PURCHASE_VERIFY_PERMISSION) !== "ALLOW") {
      return { decision: "FORBIDDEN" };
    }
    const validated = validatePurchaseVerificationRequest(body);
    if (!validated.valid || !Object.values(validated.value).every(isPostgresText)
      || typeof idempotencyKey !== "string" || idempotencyKey.length === 0
      || idempotencyKey.length > 128 || /[^A-Za-z0-9._~-]/.test(idempotencyKey)) {
      return { decision: "INVALID_REQUEST" };
    }

    const request = validated.value;
    const key: AdmissionKey = {
      tenantId: trusted.tenantId, actorId: trusted.actorId, action: ENROLLMENT_ADMIT, idempotencyKey,
    };
    const canReplay = authorizeTenantAction(trusted, tenantId, ENROLLMENT_REPLAY) === "ALLOW";
    const operationId = randomUUID();
    try {
      return await this.store.transact(key, async (transaction) => {
        if (!await transaction.reserve(request, operationId)) {
          return canReplay ? replay(await transaction.findCommitted(), request) : { decision: "FORBIDDEN" };
        }
        const revision = await transaction.lockAuthority();
        if (revision === null) return { decision: "UNAVAILABLE" };
        const offeringId = await transaction.findOffering(request.offerId);
        if (offeringId === null) {
          return { decision: "PREREQUISITES_REJECTED", reason: "ELIGIBILITY_UNDETERMINED" };
        }
        if (await transaction.hasObligation(offeringId)) return { decision: "CONFLICT" };

        const verifier = new AcademyPurchaseVerificationService(transaction.authorities);
        const verified = await verifier.verify(trusted, tenantId, request);
        if (verified.decision !== "VERIFIED_PREREQUISITES") {
          return { decision: "PREREQUISITES_REJECTED", reason: verified.decision };
        }
        const inserted = await transaction.insertOperation(operationId, offeringId, revision, verified.prerequisites);
        return inserted ? { decision: "CREATED", operation: { operationId, status: "PENDING" } }
          : { decision: "CONFLICT" };
      });
    } catch (error) {
      if (error instanceof UncertainEnrollmentCommit && canReplay) {
        try {
          return replay(await this.store.reconcile(key), request);
        } catch {
          return { decision: "UNAVAILABLE" };
        }
      }
      return { decision: "UNAVAILABLE" };
    }
  }

  async get(actor: TrustedActor | undefined, tenantId: string, operationId: string): Promise<OperationResult> {
    const trusted = allowActor(actor, tenantId, ENROLLMENT_READ);
    if (typeof trusted === "string") return { decision: trusted };
    if (operationId.length !== 36 || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(operationId)) {
      return { decision: "INVALID_REQUEST" };
    }
    try {
      const operation = await this.store.findOperation(trusted, operationId);
      return operation ? { decision: "FOUND", operation } : { decision: "NOT_FOUND" };
    } catch {
      return { decision: "UNAVAILABLE" };
    }
  }
}
