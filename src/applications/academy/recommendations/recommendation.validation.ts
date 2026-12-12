import type {
  RecommendationCandidate,
  RecommendationRequest,
} from "./recommendation.policy.ts";

export type ValidationResult<T> =
  | { readonly valid: true; readonly value: T }
  | { readonly valid: false };

function isPlainRecord(input: unknown, fieldCount: number): input is object {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return false;
  }
  const prototype: unknown = Object.getPrototypeOf(input);
  return (prototype === Object.prototype || prototype === null)
    && Reflect.ownKeys(input).length === fieldCount;
}

function ownDataValue(input: object, key: PropertyKey): unknown {
  const descriptor = Object.getOwnPropertyDescriptor(input, key);
  return descriptor && Object.hasOwn(descriptor, "value")
    ? descriptor.value
    : undefined;
}

function isIntegerInRange(
  input: unknown,
  minimum: number,
  maximum: number,
): input is number {
  return typeof input === "number" && Number.isSafeInteger(input)
    && input >= minimum && input <= maximum;
}

function isIdentifier(input: unknown): input is string {
  return typeof input === "string" && input.length > 0
    && input.length <= 128 && input.trim() === input;
}

function copySkills(input: unknown): readonly string[] | undefined {
  if (!Array.isArray(input) || input.length > 32) {
    return undefined;
  }

  const skills: string[] = [];
  const seen = new Set<string>();
  for (let index = 0; index < input.length; index++) {
    const skill = ownDataValue(input, index);
    if (typeof skill !== "string" || skill.length < 1 || skill.length > 64
      || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skill) || seen.has(skill)) {
      return undefined;
    }
    seen.add(skill);
    skills.push(skill);
  }
  return skills;
}

export function validateRecommendationRequest(
  input: unknown,
): ValidationResult<RecommendationRequest> {
  if (!isPlainRecord(input, 3)) {
    return { valid: false };
  }

  const budgetCents = ownDataValue(input, "budgetCents");
  const weeklyHours = ownDataValue(input, "weeklyHours");
  const knownSkills = copySkills(ownDataValue(input, "knownSkills"));
  if (!isIntegerInRange(budgetCents, 0, 100000000)
    || !isIntegerInRange(weeklyHours, 1, 168) || knownSkills === undefined) {
    return { valid: false };
  }

  return { valid: true, value: { budgetCents, weeklyHours, knownSkills } };
}

function readCandidate(
  input: unknown,
  authorizedTenantId: string,
): RecommendationCandidate | undefined {
  if (!isPlainRecord(input, 7)) {
    return undefined;
  }

  const offerId = ownDataValue(input, "offerId");
  const tenantId = ownDataValue(input, "tenantId");
  const title = ownDataValue(input, "title");
  const priceCents = ownDataValue(input, "priceCents");
  const currency = ownDataValue(input, "currency");
  const weeklyStudyHours = ownDataValue(input, "weeklyStudyHours");
  const requiredSkills = copySkills(ownDataValue(input, "requiredSkills"));

  if (!isIdentifier(offerId) || !isIdentifier(tenantId) || tenantId !== authorizedTenantId
    || typeof title !== "string" || title.length > 256 || title.trim() === ""
    || !isIntegerInRange(priceCents, 0, 100000000)
    || typeof currency !== "string" || !/^[A-Z]{3}$/.test(currency)
    || !isIntegerInRange(weeklyStudyHours, 1, 168) || requiredSkills === undefined) {
    return undefined;
  }

  return { offerId, tenantId, title, priceCents, currency, weeklyStudyHours, requiredSkills };
}

export function validateRecommendationCandidates(
  input: unknown,
  authorizedTenantId: string,
): ValidationResult<readonly RecommendationCandidate[]> {
  if (!Array.isArray(input)) {
    return { valid: false };
  }

  const candidates: RecommendationCandidate[] = [];
  const offerIds = new Set<string>();
  for (let index = 0; index < input.length; index++) {
    const candidate = readCandidate(ownDataValue(input, index), authorizedTenantId);
    if (!candidate || offerIds.has(candidate.offerId)) {
      return { valid: false };
    }
    offerIds.add(candidate.offerId);
    candidates.push(candidate);
  }

  return { valid: true, value: candidates };
}
