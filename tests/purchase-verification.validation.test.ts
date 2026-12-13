import assert from "node:assert/strict";
import test from "node:test";

import {
  validateApprovalEvidence,
  validateConsentEvidence,
  validateEligibilityEvidence,
  validatePricingEvidence,
  validatePurchaseEvidence,
  validatePurchaseVerificationRequest,
} from "../src/applications/academy/purchases/purchase-verification.validation.ts";

const request = { offerId: "offer-a", quoteId: "quote-v1", purchaseId: "purchase-001" };

test("BV01 projects Daniel's request and accepts a null prototype", () => {
  for (const input of [{ ...request }, Object.assign(Object.create(null), request)]) {
    const result = validatePurchaseVerificationRequest(input);
    assert.deepEqual(result, { valid: true, value: request });
    assert.ok(result.valid);
    assert.notStrictEqual(result.value, input);
    assert.deepEqual({ ...input }, request);
  }
});

class RequestRecord {
  offerId = request.offerId;
  quoteId = request.quoteId;
  purchaseId = request.purchaseId;
}

const invalidShapes = [null, undefined, 42, true, "record", Symbol(), [], () => {}, new RequestRecord()];
const invalidIds = [42, null, {}, "", " ", " offer-a", "offer-a\n", "😀".repeat(65)];
const invalidAmounts = ["30000", -1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, 100_000_001];
const invalid = { valid: false };

test("BV02 rejects non-records, class instances and unsupported prototypes", () => {
  for (const input of [...invalidShapes, Object.assign(Object.create({}), request)]) {
    assert.deepEqual(validatePurchaseVerificationRequest(input), invalid);
  }
});

test("BV03 rejects each missing request field", () => {
  for (const field of Object.keys(request)) {
    const input: Record<string, unknown> = { ...request };
    delete input[field];
    assert.deepEqual(validatePurchaseVerificationRequest(input), invalid, field);
  }
});

test("BV04 rejects client-supplied business authority fields", () => {
  for (const extra of [
    { amountCents: 30000 }, { tenantId: "academy-a" }, { learnerId: "daniel" },
    { eligibility: "ELIGIBLE" }, { approval: "SATISFIED" }, { outcome: "SUCCEEDED" },
  ]) {
    assert.deepEqual(validatePurchaseVerificationRequest({ ...request, ...extra }), invalid);
  }
});

test("BV05 enforces identifier type, whitespace and UTF-16 length bounds", () => {
  for (const field of Object.keys(request)) {
    for (const value of invalidIds) {
      assert.deepEqual(validatePurchaseVerificationRequest({ ...request, [field]: value }), invalid);
    }
    for (const value of ["a", "😀".repeat(64)]) {
      const input = { ...request, [field]: value };
      assert.deepEqual(validatePurchaseVerificationRequest(input), { valid: true, value: input });
    }
  }
});

test("BV06 rejects inherited fields and accessors without running getters", () => {
  let getterCalls = 0;
  for (const field of Object.keys(request)) {
    const inherited: Record<string, unknown> = { ...request };
    Object.setPrototypeOf(inherited, request);
    delete inherited[field];
    assert.deepEqual(validatePurchaseVerificationRequest(inherited), invalid);
    const accessor = Object.defineProperty({ ...request }, field, {
      get() { getterCalls++; return "valid-id"; },
    });
    assert.deepEqual(validatePurchaseVerificationRequest(accessor), invalid);
  }
  assert.equal(getterCalls, 0);
});

test("BV07 rejects symbol and hidden properties, including hidden required fields", () => {
  for (const input of [
    { ...request, [Symbol()]: true },
    Object.defineProperty({ ...request }, "extra", { value: true }),
    ...Object.keys(request).map((field) => Object.defineProperty(
      { ...request }, field, { enumerable: false },
    )),
  ]) {
    assert.deepEqual(validatePurchaseVerificationRequest(input), invalid);
  }
});

test("BV08 snapshots the request and validates each authority schema", () => {
  const mutable = { ...request };
  const snapshot = validatePurchaseVerificationRequest(mutable);
  mutable.offerId = "offer-b";
  assert.deepEqual(snapshot, { valid: true, value: request });

  const scope = { tenantId: "academy-a", learnerId: "daniel", offerId: request.offerId };
  const quote = { quoteId: request.quoteId, currency: "USD" };
  const purchase = {
    ...scope, ...quote, amountCents: 30000, purchaseId: request.purchaseId, outcome: "SUCCEEDED",
  };
  const purchaseKeys = [
    "tenantId", "learnerId", "offerId", "purchaseId", "quoteId", "amountCents", "currency", "outcome",
  ].sort();
  assert.deepEqual(Reflect.ownKeys(purchase).sort(), purchaseKeys);
  const cases = [
    [validateEligibilityEvidence, { ...scope, policyVersion: "eligibility-v1", decision: "ELIGIBLE" }],
    [validatePricingEvidence, { tenantId: scope.tenantId, offerId: scope.offerId, ...quote, amountCents: 30000 }],
    [validateConsentEvidence, { ...scope, ...quote, acceptedAmountCents: 30000 }],
    [validateApprovalEvidence, {
      ...scope, quoteId: quote.quoteId, policyVersion: "approval-v1",
      approvalRef: "approval-001", decision: "SATISFIED",
    }],
    [validatePurchaseEvidence, purchase],
  ] as const;

  let getterCalls = 0;
  for (const [validate, record] of cases) {
    for (const input of [Object.freeze({ ...record }), Object.assign(Object.create(null), record)]) {
      const result = validate(input);
      assert.deepEqual(result, { valid: true, value: record });
      assert.ok(result.valid);
      if (validate === validatePurchaseEvidence) {
        assert.deepEqual(Reflect.ownKeys(result.value).sort(), purchaseKeys);
      }
      assert.notStrictEqual(result.value, input);
      assert.deepEqual({ ...input }, record);
    }
    for (const shape of [...invalidShapes, Object.assign(Object.create({}), record)]) {
      assert.deepEqual(validate(shape), invalid, validate.name);
    }
    for (const extra of [
      { ...record, extra: true },
      { ...record, [Symbol()]: true },
      Object.defineProperty({ ...record }, "extra", { value: true }),
    ]) {
      assert.deepEqual(validate(extra), invalid, validate.name);
    }
    for (const [field, value] of Object.entries(record)) {
      const missing: Record<string, unknown> = { ...record };
      delete missing[field];
      assert.deepEqual(validate(missing), invalid, field);
      assert.deepEqual(validate({ ...missing, replacement: value }), invalid, field);
      assert.deepEqual(validate(Object.setPrototypeOf({ ...missing }, record)), invalid, field);
      assert.deepEqual(validate(Object.defineProperty({ ...record }, field, {
        get() { getterCalls++; return value; },
      })), invalid, field);
      assert.deepEqual(validate(Object.defineProperty({ ...record }, field, {
        enumerable: false,
      })), invalid, field);

      const isMoney = field === "amountCents" || field === "acceptedAmountCents";
      const invalidValues = isMoney ? invalidAmounts
        : field === "currency" ? ["EUR", "usd", " USD", null]
        : field === "decision" || field === "outcome" ? ["OTHER", value.toString().toLowerCase(), true]
        : invalidIds;
      for (const badValue of invalidValues) {
        assert.deepEqual(validate({ ...record, [field]: badValue }), invalid, field);
      }
      if (isMoney) {
        for (const cents of [0, 100_000_000]) {
          const boundary: Record<string, unknown> = { ...record, [field]: cents };
          assert.deepEqual(validate(boundary), { valid: true, value: boundary });
        }
      }
    }
  }
  assert.equal(getterCalls, 0);
});
