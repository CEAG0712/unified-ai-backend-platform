export interface TrustedActor {
  readonly actorId: string;
  readonly tenantId: string;
  readonly permissions: readonly string[];
}

export type AuthorizationDecision =
  | "ALLOW"
  | "FORBIDDEN"
  | "UNAUTHENTICATED";

export function authorizeTenantAction(
  actor: TrustedActor | undefined,
  resourceTenantId: string,
  requiredPermission: string,
): AuthorizationDecision {
  if (!actor || !actor.actorId || !actor.tenantId) {
    return "UNAUTHENTICATED";
  }

  if (actor.tenantId !== resourceTenantId) {
    return "FORBIDDEN";
  }

  if (
    !requiredPermission.trim() ||
    !actor.permissions.includes(requiredPermission)
  ) {
    return "FORBIDDEN";
  }

  return "ALLOW";
}
