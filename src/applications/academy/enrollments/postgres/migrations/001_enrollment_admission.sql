CREATE SCHEMA academy;
REVOKE ALL ON SCHEMA academy FROM PUBLIC;

CREATE TABLE academy.authority_scopes (
  tenant_id text COLLATE "C" PRIMARY KEY,
  revision integer NOT NULL CHECK (revision > 0)
);

CREATE TABLE academy.offerings (
  tenant_id text COLLATE "C" REFERENCES academy.authority_scopes,
  offering_id text COLLATE "C",
  PRIMARY KEY (tenant_id, offering_id)
);

CREATE TABLE academy.offers (
  tenant_id text COLLATE "C",
  offer_id text COLLATE "C",
  offering_id text COLLATE "C" NOT NULL,
  PRIMARY KEY (tenant_id, offer_id),
  FOREIGN KEY (tenant_id, offering_id) REFERENCES academy.offerings
);

CREATE TABLE academy.eligibility (
  tenant_id text COLLATE "C",
  learner_id text COLLATE "C",
  offer_id text COLLATE "C",
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'object'),
  PRIMARY KEY (tenant_id, learner_id, offer_id),
  FOREIGN KEY (tenant_id, offer_id) REFERENCES academy.offers
);

CREATE TABLE academy.pricing (
  tenant_id text COLLATE "C",
  offer_id text COLLATE "C",
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'object'),
  PRIMARY KEY (tenant_id, offer_id),
  FOREIGN KEY (tenant_id, offer_id) REFERENCES academy.offers
);

CREATE TABLE academy.consent (
  tenant_id text COLLATE "C",
  learner_id text COLLATE "C",
  offer_id text COLLATE "C",
  quote_id text COLLATE "C",
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'object'),
  PRIMARY KEY (tenant_id, learner_id, offer_id, quote_id),
  FOREIGN KEY (tenant_id, offer_id) REFERENCES academy.offers
);

CREATE TABLE academy.approvals (
  tenant_id text COLLATE "C",
  learner_id text COLLATE "C",
  offer_id text COLLATE "C",
  quote_id text COLLATE "C",
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'object'),
  PRIMARY KEY (tenant_id, learner_id, offer_id, quote_id),
  FOREIGN KEY (tenant_id, offer_id) REFERENCES academy.offers
);

CREATE TABLE academy.purchases (
  tenant_id text COLLATE "C",
  learner_id text COLLATE "C",
  offer_id text COLLATE "C",
  purchase_id text COLLATE "C",
  evidence jsonb NOT NULL CHECK (jsonb_typeof(evidence) = 'object'),
  PRIMARY KEY (tenant_id, learner_id, offer_id, purchase_id),
  FOREIGN KEY (tenant_id, offer_id) REFERENCES academy.offers
);

CREATE TABLE academy.operations (
  operation_id uuid PRIMARY KEY,
  tenant_id text COLLATE "C" NOT NULL,
  learner_id text COLLATE "C" NOT NULL,
  offering_id text COLLATE "C" NOT NULL,
  status text NOT NULL CHECK (status = 'PENDING'),
  authority_revision integer NOT NULL CHECK (authority_revision > 0),
  prerequisites jsonb NOT NULL CHECK (jsonb_typeof(prerequisites) = 'object'),
  admitted_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT enrollment_obligation_unique UNIQUE (tenant_id, learner_id, offering_id),
  UNIQUE (tenant_id, learner_id, operation_id),
  FOREIGN KEY (tenant_id, offering_id) REFERENCES academy.offerings
);

CREATE TABLE academy.idempotency (
  tenant_id text COLLATE "C" NOT NULL,
  actor_id text COLLATE "C" NOT NULL,
  action text COLLATE "C" NOT NULL CHECK (action = 'enrollment:admit'),
  idempotency_key text COLLATE "C" NOT NULL CHECK (idempotency_key ~ '^[A-Za-z0-9._~-]{1,128}$'),
  offer_id text COLLATE "C" NOT NULL,
  quote_id text COLLATE "C" NOT NULL,
  purchase_id text COLLATE "C" NOT NULL,
  operation_id uuid NOT NULL UNIQUE,
  CONSTRAINT enrollment_idempotency_scope PRIMARY KEY (tenant_id, actor_id, action, idempotency_key),
  CONSTRAINT enrollment_idempotency_operation FOREIGN KEY (tenant_id, actor_id, operation_id)
    REFERENCES academy.operations (tenant_id, learner_id, operation_id) DEFERRABLE INITIALLY DEFERRED
);

GRANT USAGE ON SCHEMA academy TO academy_admission_runtime, academy_authority_writer;
GRANT SELECT ON ALL TABLES IN SCHEMA academy TO academy_admission_runtime;
GRANT INSERT ON academy.operations, academy.idempotency TO academy_admission_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON academy.authority_scopes, academy.offerings, academy.offers,
  academy.eligibility, academy.pricing, academy.consent, academy.approvals, academy.purchases
  TO academy_authority_writer;
