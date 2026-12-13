import assert from "node:assert/strict";
import test from "node:test";

import type { TrustedActor } from "../src/platform/identity/authorization.policy.ts";
import {
  AcademyPurchaseVerificationService,
  PURCHASE_VERIFY_PERMISSION,
  type PricedPurchaseContext,
  type PurchaseContext,
  type PurchaseVerificationAuthorities,
  type PurchaseVerificationFailure,
} from "../src/applications/academy/purchases/purchase-verification.service.ts";

const scope = { tenantId: "academy-a", learnerId: "daniel", offerId: "offer-a" };
const request = { offerId: scope.offerId, quoteId: "quote-v1", purchaseId: "purchase-001" };
const actor = {
  actorId: scope.learnerId, tenantId: scope.tenantId, permissions: [PURCHASE_VERIFY_PERMISSION],
};
const transaction = { quoteId: request.quoteId, amountCents: 30000, currency: "USD" } as const;
const records = {
  eligibility: { ...scope, policyVersion: "eligibility-v1", decision: "ELIGIBLE" },
  pricing: { tenantId: scope.tenantId, offerId: scope.offerId, ...transaction },
  consent: {
    ...scope, quoteId: transaction.quoteId,
    acceptedAmountCents: transaction.amountCents, currency: transaction.currency,
  },
  approval: {
    ...scope, quoteId: transaction.quoteId, policyVersion: "approval-v1",
    approvalRef: "approval-001", decision: "SATISFIED",
  },
  purchase: { ...scope, ...transaction, purchaseId: request.purchaseId, outcome: "SUCCEEDED" },
};
const context = { ...scope, requestedQuoteId: request.quoteId, purchaseId: request.purchaseId };
const priced = {
  ...context, applicableQuoteId: transaction.quoteId,
  amountCents: transaction.amountCents, currency: transaction.currency,
};
const success = {
  decision: "VERIFIED_PREREQUISITES",
  prerequisites: {
    ...scope, ...transaction, purchaseId: request.purchaseId,
    eligibilityPolicyVersion: "eligibility-v1",
    approvalPolicyVersion: "approval-v1",
    approvalRef: "approval-001",
  },
};
const stages = ["eligibility", "pricing", "consent", "approval", "purchase"] as const;
type Stage = (typeof stages)[number];
type Lookup = (context: PurchaseContext) => unknown;

function fixture(overrides: Partial<Record<Stage, Lookup>> = {}) {
  const calls: { stage: Stage; context: PurchaseContext | PricedPurchaseContext }[] = [];
  const receivedContexts: PurchaseContext[] = [];
  const commands: string[] = [];
  function lookup(stage: Stage, value: PurchaseContext): Promise<unknown> {
    receivedContexts.push(value);
    calls.push({ stage, context: { ...value } });
    const override = overrides[stage];
    return Promise.resolve(override ? override(value) : records[stage]);
  }
  const unexpectedCommand = (command: string) => {
    commands.push(command);
    assert.fail("A verification invoked a write or retry command");
  };
  const authorities = {
    findEligibility: (value: PurchaseContext) => lookup("eligibility", value),
    resolveApplicablePrice: (value: PurchaseContext) => lookup("pricing", value),
    findConsent: (value: PricedPurchaseContext) => lookup("consent", value),
    findApproval: (value: PricedPurchaseContext) => lookup("approval", value),
    findPurchase: (value: PricedPurchaseContext) => lookup("purchase", value),
    initiatePayment: () => unexpectedCommand("initiatePayment"),
    retryPayment: () => unexpectedCommand("retryPayment"),
    enroll: () => unexpectedCommand("enroll"),
  } satisfies PurchaseVerificationAuthorities & Record<string, unknown>;
  return { service: new AcademyPurchaseVerificationService(authorities), calls, receivedContexts, commands };
}

function expectedCalls(count: number = stages.length, price: PricedPurchaseContext = priced) {
  return stages.slice(0, count).map((stage, index) => ({
    stage, context: index < 2 ? context : price,
  }));
}

test("BS01 verifies Daniel's exact prerequisites through five authorized reads", async () => {
  const { service, calls } = fixture();
  const result = await service.verify(actor, scope.tenantId, request);
  assert.deepEqual(result, success);
  assert.deepEqual(calls, expectedCalls());
  for (const evidence of Object.values(records)) {
    assert.notStrictEqual(result.prerequisites, evidence);
  }
});

async function expectFailure(
  result: ReturnType<AcademyPurchaseVerificationService["verify"]>,
  decision: PurchaseVerificationFailure,
) {
  assert.deepEqual(await result, { decision, prerequisites: null });
}

async function rejectEvidence(
  stage: Stage,
  overrides: readonly Lookup[],
  decision: PurchaseVerificationFailure,
) {
  for (const override of overrides) {
    const { service, calls, commands } = fixture({ [stage]: override });
    await expectFailure(service.verify(actor, scope.tenantId, request), decision);
    assert.deepEqual(calls, expectedCalls(stages.indexOf(stage) + 1));
    assert.deepEqual(commands, []);
  }
}

function returnValues(...values: unknown[]): Lookup[] {
  return values.map((value) => () => value);
}

function synchronousFailure(): never {
  throw new Error("private adapter details");
}
function rejectedLookup() {
  return Promise.reject(new Error("private adapter details"));
}

test("BS02 rejects a missing actor before protected reads", async () => {
  const { service, calls } = fixture();
  await expectFailure(service.verify(undefined, scope.tenantId, request), "UNAUTHENTICATED");
  assert.deepEqual(calls, []);
});

test("BS03 rejects incomplete trusted identity before protected reads", async () => {
  for (const incomplete of [{ ...actor, actorId: "" }, { ...actor, tenantId: "" }]) {
    const { service, calls } = fixture();
    await expectFailure(service.verify(incomplete, scope.tenantId, request), "UNAUTHENTICATED");
    assert.deepEqual(calls, []);
  }
});

test("BS04 rejects cross-tenant verification", async () => {
  const { service, calls } = fixture();
  await expectFailure(service.verify(actor, "academy-b", request), "FORBIDDEN");
  assert.deepEqual(calls, []);
});

test("BS05 requires the dedicated purchase verification permission", async () => {
  for (const permissions of [[], ["catalog:read"]]) {
    const { service, calls } = fixture();
    await expectFailure(service.verify({ ...actor, permissions }, scope.tenantId, request), "FORBIDDEN");
    assert.deepEqual(calls, []);
  }
});

test("BS06 gives malformed requests precedence over authorization", async () => {
  for (const trusted of [actor, undefined]) {
    const { service, calls } = fixture();
    const invalid = { ...request, learnerId: "someone-else" };
    await expectFailure(service.verify(trusted, scope.tenantId, invalid), "INVALID_REQUEST");
    assert.deepEqual(calls, []);
  }
});

test("BS07 stops at valid negative eligibility", async () => {
  await rejectEvidence("eligibility", returnValues({ ...records.eligibility, decision: "INELIGIBLE" }),
    "INELIGIBLE");
});

test("BS08 preserves unresolved eligibility and sanitizes dependency failures", async () => {
  await rejectEvidence("eligibility", [
    ...returnValues(null, { ...records.eligibility, decision: "UNDETERMINED" }),
    synchronousFailure, rejectedLookup,
  ], "ELIGIBILITY_UNDETERMINED");
});

test("BS09 checks eligibility scope before interpreting the decision", async () => {
  await rejectEvidence("eligibility", returnValues(
    { ...records.eligibility, tenantId: "academy-b", decision: "INELIGIBLE" },
    { ...records.eligibility, learnerId: "someone-else", decision: "UNDETERMINED" },
    { ...records.eligibility, offerId: "offer-b" },
  ), "INVALID_ELIGIBILITY_EVIDENCE");
});

test("BS10 fails closed on malformed eligibility evidence", async () => {
  await rejectEvidence("eligibility", returnValues(
    [], undefined, { ...records.eligibility, policyVersion: "" },
    { ...records.eligibility, tenantId: 42 }, { ...records.eligibility, decision: true },
    { ...records.eligibility, decision: "eligible" },
  ), "INVALID_ELIGIBILITY_EVIDENCE");
});

test("BS11 rejects consent to a quote superseded by applicable pricing", async () => {
  const latestPrice = { ...records.pricing, quoteId: "quote-v2", amountCents: 35000 };
  const { service, calls } = fixture({ pricing: () => latestPrice });
  await expectFailure(service.verify(actor, scope.tenantId, request), "CONSENT_MISMATCH");
  assert.deepEqual(calls, expectedCalls(3, {
    ...priced, applicableQuoteId: latestPrice.quoteId, amountCents: latestPrice.amountCents,
  }));
});

test("BS12 verifies an older quote when the authority still selects it", async () => {
  const catalogPrice = { quoteId: "quote-v2", amountCents: 35000 };
  const { service, calls } = fixture({ pricing: () => records.pricing });
  const result = await service.verify(actor, scope.tenantId, request);
  assert.deepEqual(result, success);
  assert.notEqual(result.prerequisites?.quoteId, catalogPrice.quoteId);
  assert.notEqual(result.prerequisites?.amountCents, catalogPrice.amountCents);
  assert.deepEqual(calls, expectedCalls());
});

test("BS13 rejects invalid pricing evidence before consent", async () => {
  await rejectEvidence("pricing", returnValues(
    { ...records.pricing, tenantId: "academy-b" }, { ...records.pricing, offerId: "offer-b" },
    { ...records.pricing, quoteId: "" }, { ...records.pricing, amountCents: "30000" },
    { ...records.pricing, extra: true }, { ...records.pricing, currency: "EUR" },
  ), "INVALID_PRICING_EVIDENCE");
});

test("BS14 stops when the authority finds no consent", async () => {
  await rejectEvidence("consent", returnValues(null), "CONSENT_NOT_ESTABLISHED");
});

test("BS15 requires consent to match the requested and applicable transaction", async () => {
  await rejectEvidence("consent", returnValues(
    { ...records.consent, tenantId: "academy-b" }, { ...records.consent, learnerId: "someone-else" },
    { ...records.consent, offerId: "offer-b" }, { ...records.consent, quoteId: "quote-v2" },
    { ...records.consent, acceptedAmountCents: 29999 },
  ), "CONSENT_MISMATCH");
  await rejectEvidence("consent", returnValues(
    { ...records.consent, currency: "EUR" }, { ...records.consent, acceptedAmountCents: -1 }, [],
  ), "INVALID_CONSENT_EVIDENCE");
  const { service, calls } = fixture({
    pricing: () => ({ ...records.pricing, quoteId: "quote-v2" }),
    consent: () => ({ ...records.consent, quoteId: "quote-v2" }),
  });
  await expectFailure(service.verify(actor, scope.tenantId, request), "CONSENT_MISMATCH");
  assert.deepEqual(calls, expectedCalls(3, { ...priced, applicableQuoteId: "quote-v2" }));
});

test("BS16 stops at each non-satisfied or absent approval", async () => {
  for (const [returned, expected] of [
    ["REQUIRED", "APPROVAL_REQUIRED"], ["DENIED", "APPROVAL_DENIED"],
    ["UNDETERMINED", "APPROVAL_UNDETERMINED"],
  ] as const) {
    await rejectEvidence("approval", returnValues({ ...records.approval, decision: returned }), expected);
  }
  await rejectEvidence("approval", returnValues(null), "APPROVAL_UNDETERMINED");
});

test("BS17 rejects unbound or malformed approval evidence before purchase", async () => {
  await rejectEvidence("approval", returnValues(
    { ...records.approval, tenantId: "academy-b", decision: "DENIED" },
    { ...records.approval, learnerId: "someone-else" }, { ...records.approval, offerId: "offer-b" },
    { ...records.approval, quoteId: "quote-v2" }, { ...records.approval, decision: "Approved" },
    { ...records.approval, approvalRef: " " }, { ...records.approval, extra: true },
  ), "INVALID_APPROVAL_EVIDENCE");
});

test("BS18 sanitizes unresolved pricing, consent and approval lookups", async () => {
  const errors = [synchronousFailure, rejectedLookup];
  await rejectEvidence("pricing", [...errors, () => null], "PRICING_UNDETERMINED");
  await rejectEvidence("consent", errors, "CONSENT_NOT_ESTABLISHED");
  await rejectEvidence("approval", errors, "APPROVAL_UNDETERMINED");
});

test("BS19 reports a confirmed matching purchase failure", async () => {
  await rejectEvidence("purchase", returnValues({ ...records.purchase, outcome: "FAILED" }),
    "PURCHASE_NOT_VERIFIED");
});

test("BS20 preserves an unknown outcome without repeating the lookup", async () => {
  await rejectEvidence("purchase", returnValues({ ...records.purchase, outcome: "UNKNOWN" }),
    "RECONCILIATION_REQUIRED");
});

test("BS21 maps missing and unavailable purchase evidence to reconciliation", async () => {
  await rejectEvidence("purchase", [synchronousFailure, rejectedLookup, () => null],
    "RECONCILIATION_REQUIRED");
});

test("BS22 rejects a cross-tenant purchase at every valid outcome", async () => {
  const wrongTenant = ["SUCCEEDED", "UNKNOWN", "FAILED"].map(
    (outcome) => ({ ...records.purchase, tenantId: "academy-b", outcome }),
  );
  await rejectEvidence("purchase", returnValues(...wrongTenant), "INVALID_PURCHASE_EVIDENCE");
});

test("BS23 checks learner, offer, quote and purchase associations independently", async () => {
  await rejectEvidence("purchase", returnValues(
    { ...records.purchase, learnerId: "someone-else" }, { ...records.purchase, offerId: "offer-b" },
    { ...records.purchase, quoteId: "quote-v2" }, { ...records.purchase, purchaseId: "purchase-002" },
  ), "INVALID_PURCHASE_EVIDENCE");
});

test("BS24 requires the exact authoritative amount and currency even on success", async () => {
  await rejectEvidence("purchase", returnValues(
    { ...records.purchase, amountCents: 29999 }, { ...records.purchase, currency: "EUR" },
  ), "INVALID_PURCHASE_EVIDENCE");
});

test("BS25 rejects malformed purchase records without invoking ordinary accessors", async () => {
  const missing: Partial<typeof records.purchase> = { ...records.purchase };
  delete missing.outcome;
  let getterCalls = 0;
  const accessor = Object.defineProperty({ ...records.purchase }, "outcome", {
    get() { getterCalls++; return "SUCCEEDED"; },
  });
  await rejectEvidence("purchase", returnValues(
    missing, { ...records.purchase, extra: true }, { ...records.purchase, purchaseId: " " },
    { ...records.purchase, amountCents: NaN }, { ...records.purchase, outcome: true }, accessor,
  ), "INVALID_PURCHASE_EVIDENCE");
  assert.equal(getterCalls, 0);
});

test("BS26 rechecks repeated matching evidence through two complete read sequences", async () => {
  const { service, calls, commands } = fixture();
  const first = await service.verify(actor, scope.tenantId, request);
  const second = await service.verify(actor, scope.tenantId, request);
  assert.deepEqual(first, success);
  assert.deepEqual(second, success);
  assert.notStrictEqual(first.prerequisites, second.prerequisites);
  assert.deepEqual(calls, [...expectedCalls(), ...expectedCalls()]);
  assert.deepEqual(commands, []);
});

test("BS27 checks the same purchase reference against current authoritative facts", async () => {
  for (const changed of [
    { ...records.purchase, amountCents: 30001 },
    { ...records.purchase, quoteId: "quote-v2" },
  ]) {
    let current: unknown = records.purchase;
    const { service, calls } = fixture({ purchase: () => current });
    assert.deepEqual(await service.verify(actor, scope.tenantId, request), success);
    current = changed;
    await expectFailure(service.verify(actor, scope.tenantId, request), "INVALID_PURCHASE_EVIDENCE");
    assert.deepEqual(calls, [...expectedCalls(), ...expectedCalls()]);
  }
});

test("BS28 captures server and client context before the first asynchronous suspension", async () => {
  let resume: ((evidence: unknown) => void) | undefined;
  const pending = new Promise<unknown>((resolve) => { resume = resolve; });
  const { service, calls, receivedContexts } = fixture({
    eligibility: () => pending,
    consent: (value) => {
      Object.assign(value, { applicableQuoteId: "mutated-quote", amountCents: 1 });
      return records.consent;
    },
  });
  const mutableRequest = { ...request };
  const mutableActor = { ...actor, permissions: [...actor.permissions] } satisfies TrustedActor;
  const result = service.verify(mutableActor, scope.tenantId, mutableRequest);
  assert.deepEqual(calls, expectedCalls(1));
  Object.assign(mutableRequest, { offerId: "offer-b", quoteId: "quote-v2", purchaseId: "purchase-002" });
  Object.assign(mutableActor, { actorId: "someone-else", tenantId: "academy-b" });
  mutableActor.permissions.length = 0;
  Object.assign(receivedContexts[0], { tenantId: "mutated-tenant", offerId: "mutated-offer" });
  assert.ok(resume);
  resume(records.eligibility);
  assert.deepEqual(await result, success);
  assert.deepEqual(calls, expectedCalls());
  assert.equal(new Set(receivedContexts).size, 5);
});
