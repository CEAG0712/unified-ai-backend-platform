import assert from "node:assert/strict";
import test from "node:test";

import {
  validateRecommendationCandidates,
  validateRecommendationRequest,
} from "../src/applications/academy/recommendations/recommendation.validation.ts";

const tenant = "academy-a";
const daniel = Object.freeze({
  budgetCents: 30000,
  weeklyHours: 6,
  knownSkills: Object.freeze(["python"]),
});
const offer = Object.freeze({
  offerId: "offer-a",
  tenantId: tenant,
  title: "AI Backend Foundations",
  priceCents: 30000,
  currency: "USD",
  weeklyStudyHours: 6,
  requiredSkills: Object.freeze(["python"]),
});
const invalid = { valid: false };
const maxSkills = Array.from({ length: 32 }, (_, index) => `skill-${index}`);
maxSkills[0] = "a".repeat(64);

const invalidMoney = ["30000", 0.5, -1, 100000001, 2 ** 53, NaN, Infinity];
const invalidHours = ["6", 1.5, 0, -1, 169, NaN, Infinity];
const invalidSkillIds = [
  7, "Python", " python", "python ", "", "-python", "python-",
  "web--api", "web_api", "café", "python\n", "a".repeat(65),
];

test("V01 accepts Daniel's request and copies his declared skills", () => {
  const result = validateRecommendationRequest(daniel);
  assert.deepEqual(result, { valid: true, value: daniel });
  if (result.valid) {
    assert.notStrictEqual(result.value, daniel);
    assert.notStrictEqual(result.value.knownSkills, daniel.knownSkills);
  }
});

test("V02 accepts inclusive request boundaries and null-prototype records", () => {
  const minimum = { budgetCents: 0, weeklyHours: 1, knownSkills: [] };
  const maximum = {
    budgetCents: 100000000, weeklyHours: 168, knownSkills: maxSkills,
  };
  for (const value of [minimum, maximum]) {
    assert.deepEqual(
      validateRecommendationRequest(Object.assign(Object.create(null), value)),
      { valid: true, value },
    );
  }
});

test("V03 rejects invalid request shapes, inherited fields and accessors", () => {
  class Request {
    budgetCents = daniel.budgetCents;
    weeklyHours = daniel.weeklyHours;
    knownSkills = daniel.knownSkills;
  }
  const accessor = {
    ...daniel,
    get knownSkills(): never { throw new Error("Unexpected getter call"); },
  };
  for (const input of [
    null, [], 3, new Request(), {}, { budgetCents: 0 }, Object.create(daniel),
    { ...daniel, tenantId: tenant }, { ...daniel, [Symbol()]: true }, accessor,
    Object.defineProperty({ ...daniel }, "extra", { value: true }),
  ]) {
    assert.deepEqual(validateRecommendationRequest(input), invalid);
  }
});

test("V04 rejects invalid budgets", () => {
  for (const budgetCents of invalidMoney) {
    assert.deepEqual(validateRecommendationRequest({ ...daniel, budgetCents }), invalid);
  }
});

test("V05 rejects invalid weekly hours", () => {
  for (const weeklyHours of invalidHours) {
    assert.deepEqual(validateRecommendationRequest({ ...daniel, weeklyHours }), invalid);
  }
});

test("V06 rejects non-array skill collections", () => {
  for (const knownSkills of [null, undefined, "python", {}, new Set(["python"])]) {
    assert.deepEqual(validateRecommendationRequest({ ...daniel, knownSkills }), invalid);
  }
});

test("V07 rejects more than 32 skills", () => {
  const knownSkills = [...maxSkills, "extra"];
  assert.deepEqual(validateRecommendationRequest({ ...daniel, knownSkills }), invalid);
});

test("V08 rejects invalid skill identifiers", () => {
  for (const skill of invalidSkillIds) {
    assert.deepEqual(validateRecommendationRequest({ ...daniel, knownSkills: [skill] }), invalid);
  }
});

test("V09 rejects duplicate skills", () => {
  const knownSkills = ["python", "python"];
  assert.deepEqual(validateRecommendationRequest({ ...daniel, knownSkills }), invalid);
});

test("V10 rejects sparse and accessor-based skill arrays", () => {
  const accessor = Object.defineProperty(["python"], 0, {
    get() { throw new Error("Unexpected getter call"); },
  });
  for (const knownSkills of [Array(1), accessor]) {
    assert.deepEqual(validateRecommendationRequest({ ...daniel, knownSkills }), invalid);
  }
});

test("V11 projects all valid candidate fields and preserves frozen inputs", () => {
  const collection = Object.freeze([offer]);
  const before = structuredClone(collection);
  const result = validateRecommendationCandidates(collection, tenant);
  assert.deepEqual(result, { valid: true, value: before });
  assert.deepEqual(collection, before);
  if (result.valid) {
    assert.notStrictEqual(result.value, collection);
    assert.notStrictEqual(result.value[0], offer);
    assert.notStrictEqual(result.value[0].requiredSkills, offer.requiredSkills);
  }
});

test("V12 accepts empty catalogs, inclusive boundaries and EUR", () => {
  assert.deepEqual(validateRecommendationCandidates([], tenant), { valid: true, value: [] });
  const tenantId = "t".repeat(128);
  const minimum = {
    ...offer, offerId: "x", tenantId, title: "x",
    priceCents: 0, weeklyStudyHours: 1, requiredSkills: [],
  };
  const maximum = {
    ...offer, offerId: "o".repeat(128), tenantId, title: "t".repeat(256),
    priceCents: 100000000, weeklyStudyHours: 168, requiredSkills: maxSkills,
    currency: "EUR",
  };
  assert.deepEqual(
    validateRecommendationCandidates([minimum, maximum], tenantId),
    { valid: true, value: [minimum, maximum] },
  );
});

test("V13 rejects non-array, sparse and accessor-based collections", () => {
  const accessor = Object.defineProperty([offer], 0, {
    get() { throw new Error("Unexpected getter call"); },
  });
  for (const input of [null, undefined, {}, "offers", Array(1), accessor]) {
    assert.deepEqual(validateRecommendationCandidates(input, tenant), invalid);
  }
});

test("V14 rejects invalid candidate shapes, extra fields and accessors", () => {
  class Offer {}
  const accessor = {
    ...offer,
    get priceCents(): never { throw new Error("Unexpected getter call"); },
  };
  for (const record of [
    null, [], 3, Object.assign(new Offer(), offer), Object.create(offer),
    { ...offer, active: true }, accessor,
  ]) {
    assert.deepEqual(validateRecommendationCandidates([record], tenant), invalid);
  }
});

test("V15 rejects a candidate missing any required field", () => {
  for (const key of Object.keys(offer)) {
    const incomplete = Object.fromEntries(Object.entries(offer).filter(([field]) => field !== key));
    assert.deepEqual(validateRecommendationCandidates([incomplete], tenant), invalid);
  }
});

test("V16 rejects invalid offer identifiers", () => {
  for (const offerId of [5, "", " ", " offer-a", "offer-a ", "a".repeat(129)]) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, offerId }], tenant), invalid);
  }
});

test("V17 rejects invalid or out-of-scope tenant identifiers", () => {
  for (const tenantId of [5, "", " ", " academy-a", "academy-a ", "a".repeat(129), "academy-b"]) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, tenantId }], tenant), invalid);
  }
});

test("V18 rejects invalid titles", () => {
  for (const title of [5, "", " \t", "a".repeat(257)]) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, title }], tenant), invalid);
  }
});

test("V19 rejects invalid prices", () => {
  for (const priceCents of invalidMoney) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, priceCents }], tenant), invalid);
  }
});

test("V20 rejects malformed currencies", () => {
  for (const currency of [5, "", "US", "USDD", "usd", "US1", "ÜSD", "USD\n"]) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, currency }], tenant), invalid);
  }
});

test("V21 rejects invalid study hours", () => {
  for (const weeklyStudyHours of invalidHours) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, weeklyStudyHours }], tenant), invalid);
  }
});

test("V22 rejects invalid prerequisite collections and identifiers", () => {
  for (const requiredSkills of [
    null, "python", {}, Array(1), [...maxSkills, "extra"],
    ...invalidSkillIds.map(skill => [skill]),
  ]) {
    assert.deepEqual(validateRecommendationCandidates([{ ...offer, requiredSkills }], tenant), invalid);
  }
});

test("V23 rejects duplicate prerequisites", () => {
  const requiredSkills = ["python", "python"];
  assert.deepEqual(validateRecommendationCandidates([{ ...offer, requiredSkills }], tenant), invalid);
});

test("V24 rejects duplicate offer identifiers", () => {
  const input = [offer, { ...offer, title: "Different title" }];
  assert.deepEqual(validateRecommendationCandidates(input, tenant), invalid);
});
