import type {
  CourseOffer,
} from "../catalog/catalog-read.service.ts";

export interface RecommendationCandidate
  extends CourseOffer {
  readonly priceCents: number;
  readonly currency: string;
  readonly weeklyStudyHours: number;
  readonly requiredSkills: readonly string[];
}

export interface RecommendationRequest {
  readonly budgetCents: number;
  readonly weeklyHours: number;
  readonly knownSkills: readonly string[];
}

export interface Recommendation
  extends RecommendationCandidate {
  readonly reasons: readonly string[];
}

export interface RecommendationResult {
  readonly recommendations:
    readonly Recommendation[];
}

/**
 * Requires authorized, validated, active,
 * tenant-scoped candidates and validated input.
 *
 * Evaluates declared suitability only.
 * Does not establish formal eligibility,
 * purchase authority or enrollment permission.
 */
export function recommendCourses(
  candidates: readonly RecommendationCandidate[],
  request: RecommendationRequest,
): RecommendationResult {
  const skills = new Set(request.knownSkills);

  const suitable = candidates.filter(candidate =>
    candidate.currency === "USD" &&
    candidate.priceCents <= request.budgetCents &&
    candidate.weeklyStudyHours <= request.weeklyHours &&
    candidate.requiredSkills.every(
      skill => skills.has(skill),
    ),
  );

  suitable.sort((a, b) =>
    b.weeklyStudyHours - a.weeklyStudyHours ||
    a.priceCents - b.priceCents ||
    (a.offerId < b.offerId
      ? -1
      : a.offerId > b.offerId
        ? 1
        : 0),
  );

  return {
    recommendations: suitable.map(offer => ({
      offerId: offer.offerId,
      tenantId: offer.tenantId,
      title: offer.title,
      priceCents: offer.priceCents,
      currency: offer.currency,
      weeklyStudyHours: offer.weeklyStudyHours,
      requiredSkills: [...offer.requiredSkills],
      reasons: [
        "Within declared budget",
        "Within weekly study availability",
        "Matches declared prerequisite skills",
      ],
    })),
  };
}
