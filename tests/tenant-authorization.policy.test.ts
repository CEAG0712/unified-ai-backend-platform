import test from "node:test";
import assert from "node:assert/strict";

import {
  authorizeTenantAction,
  type TrustedActor,
} from "../src/platform/identity/authorization.policy.ts";

const actor: TrustedActor = Object.freeze({
  actorId: "retail-operator",
  tenantId: "retail-a",
  permissions: Object.freeze(["inventory:read"]),
});

test("allows a non-Academy permission", () => {
  assert.equal(
    authorizeTenantAction(
      actor, "retail-a", "inventory:read",
    ),
    "ALLOW",
  );
});

test("denies a different required permission", () => {
  assert.equal(
    authorizeTenantAction(
      actor, "retail-a", "inventory:write",
    ),
    "FORBIDDEN",
  );
});

test("denies a cross-tenant platform action", () => {
  assert.equal(
    authorizeTenantAction(
      actor, "retail-b", "inventory:read",
    ),
    "FORBIDDEN",
  );
});

test("rejects an absent platform actor", () => {
  assert.equal(
    authorizeTenantAction(
      undefined, "retail-a", "inventory:read",
    ),
    "UNAUTHENTICATED",
  );
});

test("denies an empty required permission", () => {
  assert.equal(
    authorizeTenantAction(
      { ...actor, permissions: [""] },
      "retail-a",
      "",
    ),
    "FORBIDDEN",
  );
});
