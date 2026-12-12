import {
  authorizeTenantAction,
  type TrustedActor,
} from "../../../platform/identity/authorization.policy.ts";
import { recommendCourses, type Recommendation } from "./recommendation.policy.ts";
import {
  validateRecommendationCandidates,
  validateRecommendationRequest,
} from "./recommendation.validation.ts";

export const MAX_CANDIDATES = 1000;
export const CANDIDATE_RETRIEVAL_LIMIT = 1001;
export const MAX_RECOMMENDATIONS = 10;

export interface RecommendationRepository {
  findActiveCandidatesByTenant(tenantId: string, limit: number): Promise<unknown>;
}

export type RecommendationServiceResult =
  | {
      readonly decision: "ALLOW";
      readonly recommendations: readonly Recommendation[];
    }
  | {
      readonly decision:
        | "INVALID_REQUEST"
        | "UNAUTHENTICATED"
        | "FORBIDDEN"
        | "CATALOG_UNAVAILABLE"
        | "CANDIDATE_OVERFLOW"
        | "INVALID_CATALOG_DATA";
      readonly recommendations: readonly [];
    };

export interface AcademyRecommendationOperation {
  recommend(
    actor: TrustedActor | undefined,
    requestedTenantId: string,
    request: unknown,
  ): Promise<RecommendationServiceResult>;
}

export class AcademyRecommendationService implements AcademyRecommendationOperation {
  private readonly repository: RecommendationRepository;

  constructor(repository: RecommendationRepository) {
    this.repository = repository;
  }

  async recommend(
    actor: TrustedActor | undefined,
    requestedTenantId: string,
    request: unknown,
  ): Promise<RecommendationServiceResult> {
    const validatedRequest = validateRecommendationRequest(request);
    if (!validatedRequest.valid) {
      return { decision: "INVALID_REQUEST", recommendations: [] };
    }

    const decision = authorizeTenantAction(actor, requestedTenantId, "catalog:read");
    if (decision !== "ALLOW") {
      return { decision, recommendations: [] };
    }

    // ALLOW requires an actor, but the shared policy's return type does not narrow it.
    if (!actor) {
      throw new Error("Missing authorized actor");
    }
    const authorizedTenantId = actor.tenantId;

    let catalog: unknown;
    try {
      catalog = await this.repository.findActiveCandidatesByTenant(
        authorizedTenantId,
        CANDIDATE_RETRIEVAL_LIMIT,
      );
    } catch {
      return { decision: "CATALOG_UNAVAILABLE", recommendations: [] };
    }

    if (!Array.isArray(catalog)) {
      return { decision: "INVALID_CATALOG_DATA", recommendations: [] };
    }
    if (catalog.length > MAX_CANDIDATES) {
      return { decision: "CANDIDATE_OVERFLOW", recommendations: [] };
    }

    const validatedCandidates = validateRecommendationCandidates(catalog, authorizedTenantId);
    if (!validatedCandidates.valid) {
      return { decision: "INVALID_CATALOG_DATA", recommendations: [] };
    }

    const result = recommendCourses(validatedCandidates.value, validatedRequest.value);
    return {
      decision: "ALLOW",
      recommendations: result.recommendations.slice(0, MAX_RECOMMENDATIONS),
    };
  }
}
