import test from "node:test";
import assert from "node:assert/strict";

import {
  recommendCourses,
  type RecommendationCandidate,
  type RecommendationRequest,
} from "../src/applications/academy/recommendations/recommendation.policy.ts";

const daniel: RecommendationRequest =
  Object.freeze({
    budgetCents: 30000,
    weeklyHours: 6,
    knownSkills: Object.freeze(["python"]),
  });

function candidate(
  overrides: Partial<RecommendationCandidate> = {},
): RecommendationCandidate {
  return {
    offerId: "offer-a",
    tenantId: "academy-a",
    title: "AI Backend Foundations",
    priceCents: 30000,
    currency: "USD",
    weeklyStudyHours: 6,
    requiredSkills: ["python"],
    ...overrides,
  };
}

test("includes a course at Daniel's exact limits", () => {
  const offer = candidate();

  assert.deepEqual(
    recommendCourses([offer], daniel),
    {
      recommendations: [{
        ...offer,
        reasons: [
          "Within declared budget",
          "Within weekly study availability",
          "Matches declared prerequisite skills",
        ],
      }],
    },
  );
});

test("excludes a course one cent over budget", () => {
  assert.deepEqual(
    recommendCourses(
      [candidate({ priceCents: 30001 })],
      daniel,
    ),
    { recommendations: [] },
  );
});

test("excludes a course exceeding available hours", () => {
  assert.deepEqual(
    recommendCourses(
      [candidate({ weeklyStudyHours: 7 })],
      daniel,
    ),
    { recommendations: [] },
  );
});

test("requires every exact prerequisite skill", () => {
  const offers = [
    candidate({
      offerId: "missing-sql",
      requiredSkills: ["python", "sql"],
    }),
    candidate({
      offerId: "different-skill",
      requiredSkills: ["advanced-python"],
    }),
  ];

  assert.deepEqual(
    recommendCourses(offers, daniel),
    { recommendations: [] },
  );
});

test("excludes unsupported currency", () => {
  assert.deepEqual(
    recommendCourses(
      [candidate({ currency: "EUR" })],
      daniel,
    ),
    { recommendations: [] },
  );
});

test("ranks deterministically by hours price and identifier", () => {
  const offers = [
    candidate({
      offerId: "z",
      weeklyStudyHours: 4,
      priceCents: 10000,
    }),
    candidate({
      offerId: "c",
      priceCents: 25000,
    }),
    candidate({
      offerId: "b",
      priceCents: 20000,
    }),
    candidate({
      offerId: "a",
      priceCents: 20000,
    }),
  ];

  for (const input of [
    offers,
    [...offers].reverse(),
  ]) {
    assert.deepEqual(
      recommendCourses(input, daniel)
        .recommendations.map(
          offer => offer.offerId,
        ),
      ["a", "b", "c", "z"],
    );
  }
});

test("returns no recommendations when none are suitable", () => {
  const offers = [
    candidate({ priceCents: 45000 }),
  ];

  assert.deepEqual(
    recommendCourses(offers, daniel),
    { recommendations: [] },
  );

  assert.deepEqual(
    recommendCourses([], daniel),
    { recommendations: [] },
  );
});

test("preserves candidate records and input ordering", () => {
  const first = Object.freeze(candidate({
    offerId: "z",
    requiredSkills: Object.freeze(["python"]),
  }));

  const second = Object.freeze(candidate({
    offerId: "a",
    requiredSkills: Object.freeze(["python"]),
  }));

  const offers = Object.freeze([first, second]);
  const before = structuredClone(offers);

  const result = recommendCourses(offers, daniel);

  assert.deepEqual(offers, before);

  assert.deepEqual(
    result.recommendations.map(
      offer => offer.offerId,
    ),
    ["a", "z"],
  );

  assert.notStrictEqual(
    result.recommendations[0],
    second,
  );

  assert.notStrictEqual(
    result.recommendations[0].requiredSkills,
    second.requiredSkills,
  );
});
