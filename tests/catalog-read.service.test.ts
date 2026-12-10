import test from "node:test";
import assert from "node:assert/strict";

import type {
  TrustedActor,
} from "../src/platform/identity/authorization.policy.ts";

import {
  CatalogReadService,
  type CatalogRepository,
  type CourseOffer,
} from "../src/applications/academy/catalog/catalog-read.service.ts";

const daniel: TrustedActor = Object.freeze({
  actorId: "daniel",
  tenantId: "academy-a",
  permissions: Object.freeze(["catalog:read"]),
});

const offerA: CourseOffer = Object.freeze({
  offerId: "offer-a",
  tenantId: "academy-a",
  title: "Advanced Python",
});

const offerB: CourseOffer = Object.freeze({
  offerId: "offer-b",
  tenantId: "academy-b",
  title: "Enterprise AI",
});

function createRepository(
  records: readonly CourseOffer[],
  respectScope = true,
) {
  const calls: string[] = [];

  const repository: CatalogRepository = {
    async findByTenant(tenantId: string) {
      calls.push(tenantId);

      return respectScope
        ? records.filter(
            record => record.tenantId === tenantId,
          )
        : records;
    },
  };

  return { repository, calls };
}

test("retrieves only the authorized tenant catalog", async () => {
  const { repository, calls } =
    createRepository([offerA, offerB]);

  const service = new CatalogReadService(repository);

  const result = await service.read(
    daniel,
    "academy-a",
  );

  assert.deepEqual(result, {
    decision: "ALLOW",
    offers: [offerA],
  });

  assert.deepEqual(calls, ["academy-a"]);
});

test("denies cross-tenant retrieval before repository access", async () => {
  const { repository, calls } =
    createRepository([offerA, offerB]);

  const service = new CatalogReadService(repository);

  assert.deepEqual(
    await service.read(daniel, "academy-b"),
    { decision: "FORBIDDEN", offers: [] },
  );

  assert.deepEqual(calls, []);
});

test("rejects missing actor before repository access", async () => {
  const { repository, calls } =
    createRepository([offerA, offerB]);

  const service = new CatalogReadService(repository);

  assert.deepEqual(
    await service.read(undefined, "academy-a"),
    { decision: "UNAUTHENTICATED", offers: [] },
  );

  assert.deepEqual(calls, []);
});

test("denies missing permission before repository access", async () => {
  const { repository, calls } =
    createRepository([offerA, offerB]);

  const service = new CatalogReadService(repository);

  const actor: TrustedActor = {
    ...daniel,
    permissions: [],
  };

  assert.deepEqual(
    await service.read(actor, "academy-a"),
    { decision: "FORBIDDEN", offers: [] },
  );

  assert.deepEqual(calls, []);
});

test("rejects mixed-tenant repository response", async () => {
  const { repository, calls } =
    createRepository([offerA, offerB], false);

  const service = new CatalogReadService(repository);

  await assert.rejects(
    service.read(daniel, "academy-a"),
    { message: "Catalog scope violation" },
  );

  assert.deepEqual(calls, ["academy-a"]);
});
