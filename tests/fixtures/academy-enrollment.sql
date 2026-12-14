-- Execute under the exclusive authority locks for both tenants.
INSERT INTO academy.authority_scopes VALUES ('academy-a', 1), ('academy-b', 1);
INSERT INTO academy.offerings SELECT tenant_id, 'foundations-2026' FROM academy.authority_scopes;
INSERT INTO academy.offers
SELECT tenant_id, offer_id, offering_id
FROM academy.offerings CROSS JOIN (VALUES ('offer-a'), ('offer-a-alias')) AS aliases(offer_id);

INSERT INTO academy.eligibility
SELECT tenant_id, 'daniel', offer_id, jsonb_build_object(
  'tenantId', tenant_id, 'learnerId', 'daniel', 'offerId', offer_id,
  'policyVersion', 'eligibility-v1', 'decision', 'ELIGIBLE'
) FROM academy.offers;

INSERT INTO academy.pricing
SELECT tenant_id, offer_id, jsonb_build_object(
  'tenantId', tenant_id, 'offerId', offer_id, 'quoteId', 'quote-v1',
  'amountCents', 30000, 'currency', 'USD'
) FROM academy.offers;

INSERT INTO academy.consent
SELECT tenant_id, 'daniel', offer_id, 'quote-v1', jsonb_build_object(
  'tenantId', tenant_id, 'learnerId', 'daniel', 'offerId', offer_id,
  'quoteId', 'quote-v1', 'acceptedAmountCents', 30000, 'currency', 'USD'
) FROM academy.offers;

INSERT INTO academy.approvals
SELECT tenant_id, 'daniel', offer_id, 'quote-v1', jsonb_build_object(
  'tenantId', tenant_id, 'learnerId', 'daniel', 'offerId', offer_id,
  'quoteId', 'quote-v1', 'policyVersion', 'approval-v1',
  'approvalRef', 'approval-001', 'decision', 'SATISFIED'
) FROM academy.offers;

INSERT INTO academy.purchases
SELECT tenant_id, 'daniel', offer_id, 'purchase-001', jsonb_build_object(
  'tenantId', tenant_id, 'learnerId', 'daniel', 'offerId', offer_id,
  'purchaseId', 'purchase-001', 'quoteId', 'quote-v1',
  'amountCents', 30000, 'currency', 'USD', 'outcome', 'SUCCEEDED'
) FROM academy.offers;
