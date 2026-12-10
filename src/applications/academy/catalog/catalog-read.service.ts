import {
  authorizeTenantAction,
  type TrustedActor,
} from "../../../platform/identity/authorization.policy.ts";

export interface CourseOffer {
  readonly offerId: string;
  readonly tenantId: string;
  readonly title: string;
}

export interface CatalogRepository {
  findByTenant(
    tenantId: string,
  ): Promise<readonly CourseOffer[]>;
}

export type CatalogReadResult =
  | {
      readonly decision: "ALLOW";
      readonly offers: readonly CourseOffer[];
    }
  | {
      readonly decision:
        | "FORBIDDEN"
        | "UNAUTHENTICATED";
      readonly offers: readonly [];
    };

export class CatalogReadService {
  private readonly repository: CatalogRepository;

  constructor(repository: CatalogRepository) {
    this.repository = repository;
  }

  async read(
    actor: TrustedActor | undefined,
    requestedTenantId: string,
  ): Promise<CatalogReadResult> {
    const decision = authorizeTenantAction(
      actor,
      requestedTenantId,
      "catalog:read",
    );

    if (decision !== "ALLOW") {
      return { decision, offers: [] };
    }

    if (!actor) {
      throw new Error("Missing authorized actor");
    }

    const tenantId = actor.tenantId;

    const offers =
      await this.repository.findByTenant(tenantId);

    if (offers.some(
      offer => offer.tenantId !== tenantId
    )) {
      throw new Error("Catalog scope violation");
    }

    return { decision: "ALLOW", offers };
  }
}
