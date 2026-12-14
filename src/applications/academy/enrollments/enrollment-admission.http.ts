import type { TrustedActor } from "../../../platform/identity/authorization.policy.ts";
import type { EnrollmentAdmissionService, OperationResult } from "./enrollment-admission.service.ts";

export interface AdmissionHttpRequest {
  readonly actor: TrustedActor | undefined;
  readonly tenantId: string;
  readonly idempotencyKey: unknown;
  readonly body: unknown;
}

export interface AdmissionHttpResponse {
  readonly status: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: unknown;
}

const statuses = {
  INVALID_REQUEST: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNAVAILABLE: 503,
} as const;

export async function postEnrollment(
  service: EnrollmentAdmissionService,
  request: AdmissionHttpRequest,
): Promise<AdmissionHttpResponse> {
  const result = await service.admit(request.actor, request.tenantId, request.idempotencyKey, request.body);
  switch (result.decision) {
    case "CREATED":
    case "REPLAYED":
      return {
        status: 202,
        headers: { Location: `/v1/operations/${result.operation.operationId}` },
        body: result.operation,
      };
    case "PREREQUISITES_REJECTED":
      return { status: 422, headers: {}, body: { code: result.reason } };
    default:
      return { status: statuses[result.decision], headers: {}, body: { code: result.decision } };
  }
}

export async function getEnrollmentOperation(
  service: EnrollmentAdmissionService,
  actor: TrustedActor | undefined,
  tenantId: string,
  operationId: string,
): Promise<AdmissionHttpResponse> {
  const result: OperationResult = await service.get(actor, tenantId, operationId);
  return result.decision === "FOUND" ? { status: 200, headers: {}, body: result.operation }
    : { status: statuses[result.decision], headers: {}, body: { code: result.decision } };
}
