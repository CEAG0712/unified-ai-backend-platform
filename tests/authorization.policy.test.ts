import test from "node:test";
import assert from "node:assert/strict";

import {
  authorizeCatalogRead,
  type TrustedActor,
} from "../src/identity/authorization.policy.ts";

const daniel: TrustedActor = Object.freeze({
  actorId: "daniel",
  tenantId: "academy-a",
  permissions: Object.freeze(["catalog:read"]),
});

test("allows same-tenant catalog read with permission", () => {
  assert.equal(
    authorizeCatalogRead(daniel, "academy-a"),
    "ALLOW",
  );
});

test("denies cross-tenant catalog read", () => {
  assert.equal(
    authorizeCatalogRead(daniel, "academy-b"),
    "FORBIDDEN",
  );
});

test("rejects missing trusted actor", () => {
  assert.equal(
    authorizeCatalogRead(undefined, "academy-a"),
    "UNAUTHENTICATED",
  );
});

test("denies catalog read without required permission", () => {
  const actor: TrustedActor = {
    ...daniel,
    permissions: [],
  };

  assert.equal(
    authorizeCatalogRead(actor, "academy-a"),
    "FORBIDDEN",
  );
});
