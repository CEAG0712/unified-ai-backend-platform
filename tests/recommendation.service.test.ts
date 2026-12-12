import assert from "node:assert/strict";
import test from "node:test";

import type { TrustedActor } from "../src/platform/identity/authorization.policy.ts";
import type {
  RecommendationCandidate,
} from "../src/applications/academy/recommendations/recommendation.policy.ts";
import {
  AcademyRecommendationService,
  type RecommendationRepository,
} from "../src/applications/academy/recommendations/recommendation.service.ts";

const tenant = "academy-a";
const actor: TrustedActor = Object.freeze({
  actorId: "daniel",
  tenantId: tenant,
  permissions: Object.freeze(["catalog:read"]),
});
const daniel = Object.freeze({
  budgetCents: 30000,
  weeklyHours: 6,
  knownSkills: Object.freeze(["python"]),
});

function offer(overrides: Partial<RecommendationCandidate> = {}): RecommendationCandidate {
  return Object.freeze({
    offerId: "offer-a",
    tenantId: tenant,
    title: "AI Backend Foundations",
    priceCents: 30000,
    currency: "USD",
    weeklyStudyHours: 6,
    requiredSkills: Object.freeze(["python"]),
    ...overrides,
  });
}

function setup(retrieve: () => Promise<unknown>) {
  const calls: [string, number][] = [];
  const repository: RecommendationRepository = {
    findActiveCandidatesByTenant(tenantId, limit) {
      calls.push([tenantId, limit]);
      return retrieve();
    },
  };
  return { service: new AcademyRecommendationService(repository), calls };
}

async function recommendFrom(data: unknown) {
  const { service, calls } = setup(async () => data);
  const result = await service.recommend(actor, tenant, daniel);
  assert.deepEqual(calls, [["academy-a", 1001]]);
  return result;
}

test("S01 returns Daniel's two ranked offers with policy facts and reasons", async () => {
  const first = offer();
  const second = offer({
    offerId: "offer-b", title: "Python API Engineering",
    priceCents: 18000, weeklyStudyHours: 4,
  });
  const excluded = offer({
    offerId: "offer-c", title: "Database Engineering", priceCents: 22000,
    weeklyStudyHours: 5, requiredSkills: Object.freeze(["sql"]),
  });
  const offers = Object.freeze([second, excluded, first]);
  const { service, calls } = setup(async () => offers);

  const result = await service.recommend(actor, tenant, daniel);
  assert.deepEqual(result.recommendations.map(item => item.offerId), ["offer-a", "offer-b"]);
  const reasons = [
    "Within declared budget",
    "Within weekly study availability",
    "Matches declared prerequisite skills",
  ];
  assert.deepEqual(result, {
    decision: "ALLOW",
    recommendations: [{ ...first, reasons }, { ...second, reasons }],
  });
  assert.deepEqual(calls, [["academy-a", 1001]]);
});

test("S02 rejects a missing trusted actor before retrieval", async () => {
  const { service, calls } = setup(async () => []);
  assert.deepEqual(await service.recommend(undefined, tenant, daniel), {
    decision: "UNAUTHENTICATED", recommendations: [],
  });
  assert.deepEqual(calls, []);
});

test("S03 rejects missing actor IDs or tenants before retrieval", async () => {
  const { service, calls } = setup(async () => []);
  for (const incomplete of [{ ...actor, actorId: "" }, { ...actor, tenantId: "" }]) {
    assert.deepEqual(await service.recommend(incomplete, tenant, daniel), {
      decision: "UNAUTHENTICATED", recommendations: [],
    });
    assert.deepEqual(calls, []);
  }
});

test("S04 rejects a cross-tenant request before retrieval", async () => {
  const { service, calls } = setup(async () => []);
  assert.deepEqual(await service.recommend(actor, "academy-b", daniel), {
    decision: "FORBIDDEN", recommendations: [],
  });
  assert.deepEqual(calls, []);
});

test("S05 rejects missing catalog:read permission before retrieval", async () => {
  const { service, calls } = setup(async () => []);
  const unauthorized = { ...actor, permissions: ["catalog:write"] };
  assert.deepEqual(await service.recommend(unauthorized, tenant, daniel), {
    decision: "FORBIDDEN", recommendations: [],
  });
  assert.deepEqual(calls, []);
});

test("S06 rejects invalid input before authorization or retrieval", async () => {
  const { service, calls } = setup(async () => []);
  for (const context of [actor, undefined]) {
    assert.deepEqual(await service.recommend(context, tenant, { ...daniel, budgetCents: "30000" }), {
      decision: "INVALID_REQUEST", recommendations: [],
    });
    assert.deepEqual(calls, []);
  }
});

test("S07 maps rejection and synchronous retrieval failure to catalog unavailability", async () => {
  const fail = (): never => { throw new Error("Synthetic repository detail"); };
  for (const retrieve of [async () => fail(), fail]) {
    const { service, calls } = setup(retrieve);
    assert.deepEqual(await service.recommend(actor, tenant, daniel), {
      decision: "CATALOG_UNAVAILABLE", recommendations: [],
    });
    assert.deepEqual(calls, [["academy-a", 1001]]);
  }
});

test("S08 rejects a non-array repository response", async () => {
  assert.deepEqual(await recommendFrom({ offers: [offer()] }), {
    decision: "INVALID_CATALOG_DATA", recommendations: [],
  });
});

test("S09 rejects a mixed-tenant response without partial recommendations", async () => {
  assert.deepEqual(await recommendFrom([
    offer(), offer({ offerId: "offer-b", tenantId: "academy-b" }),
  ]), {
    decision: "INVALID_CATALOG_DATA", recommendations: [],
  });
});

test("S10 rejects malformed candidates without partial recommendations", async () => {
  assert.deepEqual(await recommendFrom([
    offer(), { ...offer({ offerId: "offer-b" }), priceCents: "18000" },
  ]), {
    decision: "INVALID_CATALOG_DATA", recommendations: [],
  });
});

test("S11 rejects duplicate offer IDs", async () => {
  assert.deepEqual(await recommendFrom([offer(), offer({ title: "Duplicate" })]), {
    decision: "INVALID_CATALOG_DATA", recommendations: [],
  });
});

test("S12 accepts exactly 1,000 candidates and returns ten deterministic results", async () => {
  const offers = Array.from({ length: 1000 }, (_, index) =>
    offer({ offerId: `offer-${String(999 - index).padStart(3, "0")}` }),
  );
  const result = await recommendFrom(offers);
  assert.equal(result.decision, "ALLOW");
  assert.deepEqual(
    result.recommendations.map(item => item.offerId),
    Array.from({ length: 10 }, (_, index) => `offer-00${index}`),
  );
});

test("S13 rejects 1,001 candidates and oversized adapter responses before processing", async () => {
  for (const count of [1001, 1200]) {
    const offers = new Array<unknown>(count);
    Object.defineProperty(offers, 0, {
      get() { throw new Error("Overflow must precede record access"); },
    });
    assert.deepEqual(await recommendFrom(offers), {
      decision: "CANDIDATE_OVERFLOW", recommendations: [],
    });
  }
});

test("S14 ranks by hours, price and ID across retrieval orders and excludes EUR", async () => {
  const offers = [
    offer({ offerId: "z", weeklyStudyHours: 4, priceCents: 0 }),
    offer({ offerId: "c", priceCents: 28000 }),
    offer({ offerId: "b", priceCents: 20000 }),
    offer({ offerId: "a", priceCents: 20000 }),
    offer({ offerId: "unsupported", priceCents: 0, currency: "EUR" }),
  ];
  for (const catalog of [offers, [...offers].reverse()]) {
    const result = await recommendFrom(catalog);
    assert.equal(result.decision, "ALLOW");
    assert.deepEqual(result.recommendations.map(item => item.offerId), ["a", "b", "c", "z"]);
  }
});

test("S15 returns the ten highest-ranked offers from fifteen suitable candidates", async () => {
  const offers = Array.from({ length: 15 }, (_, index) =>
    offer({ offerId: `offer-${index}`, priceCents: 15000 - index * 100 }),
  );
  const result = await recommendFrom(offers);
  assert.equal(result.decision, "ALLOW");
  assert.deepEqual(
    result.recommendations.map(item => item.offerId),
    Array.from({ length: 10 }, (_, index) => `offer-${14 - index}`),
  );
});

test("S16 accepts empty catalogs and catalogs without any suitable offers", async () => {
  for (const catalog of [[], [offer({ priceCents: 30001 })]]) {
    assert.deepEqual(await recommendFrom(catalog), {
      decision: "ALLOW", recommendations: [],
    });
  }
});
