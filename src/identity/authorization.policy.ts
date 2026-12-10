import {
  authorizeTenantAction,
  type TrustedActor,
  type AuthorizationDecision,
} from "../platform/identity/authorization.policy.ts";

export type {
  TrustedActor,
  AuthorizationDecision,
};

export function authorizeCatalogRead(
  actor: TrustedActor | undefined,
  resourceTenantId: string,
): AuthorizationDecision {
  return authorizeTenantAction(
    actor,
    resourceTenantId,
    "catalog:read",
  );
}
