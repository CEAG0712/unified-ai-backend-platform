# Architecture

## Accepted baseline

| Design baseline | Scope | Status |
| --- | --- | --- |
| Business and system architecture | Customer obligations, backend authority, durable execution, and AWS architecture | ACCEPTED WITH CAVEATS |
| Developer experience and portability | Engineering harness, practical AI integration, and bounded application transfer | ACCEPTED WITH CAVEATS |
| AWS productionization | Capacity engineering, infrastructure automation, and controlled releases | ACCEPTED WITH CAVEATS |

These decisions establish the design baseline. Later accepted amendments supersede only the requirements they expressly change. Implementation and production readiness require their own evidence. See the [development roadmap](PROGRESS.md) for current evidence and limitations.

## Customer journey and invariants

**Evidence status: DESIGNED.**

The Academy AI advisor is a synthetic reference application. Daniel is a synthetic learner with a $300 budget, six weekly study hours, and declared Python skills. The scenario exercises authorized recommendation → formal eligibility and authoritative pricing → verified simulated purchase → durable enrollment admission → provider execution → reconciliation when outcomes are uncertain → verified access and audit.

- Trusted authentication context supplies identity and tenant scope for every read, decision and action. User and model assertions carry no identity or tenant authority. Suitability ranks authorized offers against Daniel's constraints. Formal eligibility independently applies the academy's rules and checks prerequisite evidence. The backend owns permissions, authoritative prices, purchase evidence and approvals.
- Compare a deterministic catalog filter, an improved deterministic filter with explainable ranking, and optional AI-assisted interpretation or ranking against the same fixtures and business rules. The direct deterministic path is supported by the design. Treat model outputs, retrieved content and tool responses as untrusted. Validate schemas and facts, check caller permissions at execution, and deny invalid offers, prices and tool calls before consequential action.
- The purchase authority supplies a valid same-tenant verified simulated purchase before admission. Admission persists one durable obligation before acknowledgment. Concurrent same-key requests for the same payload share one obligation and effect; a conflicting payload preserves the original.
- A worker executes against a provider contract and records evidence. Interruption and redelivery recover from durable state. A timeout can conceal provider success. Preserve the unknown outcome and reconcile with authoritative provider evidence before retry. Use NEEDS_REVIEW when bounded reconciliation remains inconclusive.
- Verify customer access and audit the outcome. Process duplicate or out-of-order financial events according to versioned identity and ordering rules or quarantine them. Correlation supports investigation without disclosing secrets.

## API, persistent records and execution

**Evidence status: DESIGNED.**

| Endpoint | Responsibility and response |
| --- | --- |
| `POST /v1/recommendations` | Return authorized, suitable catalog offers within the caller's scope. |
| `POST /v1/enrollments` | Independently authorize admission using verified business facts. Return **202 Accepted** only after durable persistence, with a `Location` header pointing to the operation. An authorized matching scoped idempotency replay returns the same operation and location. Return **409 Conflict** for a different canonical payload under the same scoped key, preserving the original operation. |
| `GET /v1/operations/{operationId}` | Return **200 OK** for authorized access to operation progress and the verified outcome when available. |

Return **403 Forbidden** for forbidden access without exposing protected data or admitting an operation. Derive the caller and tenant from the trusted context on both the write and read paths.

Candidate PostgreSQL records are `tenants`, `users`, `course_offers`, `purchases`, `operations`, `entitlements` and `execution_attempts`. They capture tenant membership and identity references, authoritative offer and purchase facts, durable obligations, confirmed access and provider-attempt evidence. The physical schema remains open.

An atomic admission transaction enforces authorization and authoritative business facts at the admission boundary and persists the obligation with its scoped idempotency record. Compare replayed data against the canonical request. Enforce domain uniqueness for the underlying enrollment obligation across different keys. Use conditional worker claims with a version or fencing token for state changes and evidence writes, so a stale worker cannot overwrite the current owner's results. Provider effects still require authoritative reconciliation when ownership or outcome is uncertain.

Operation states are **PENDING**, **RUNNING**, **RECONCILING**, **COMPLETED**, **FAILED** and **NEEDS_REVIEW**. Admission creates a PENDING obligation. A valid claim enables RUNNING. Unknown effects enter RECONCILING, where an authorized worker looks up authoritative provider evidence before a retry can be considered. COMPLETED requires authoritative external confirmation of access. FAILED records a known failure under the applicable contract. Unresolved uncertainty can escalate to NEEDS_REVIEW for authorized human action. The transition matrix, retry limits and review permissions remain design decisions.

## Module and integration boundaries

The planned application starts as a modular TypeScript/NestJS backend with PostgreSQL as the authoritative persistence layer. Keep application-specific eligibility, offers, and enrollment policy within the academy domain. Establish explicit change-controlled contracts for identity/tenancy, recommendation policy, purchase verification, admission and execution, provider reconciliation, and audit.

Application ports define versioned, authorized provider, catalog, model, retrieval and messaging interfaces. Infrastructure adapters depend on those ports. AI runtime validates structured outputs and delegates tool requests through server-side permissions. PostgreSQL stores durable obligations and authoritative business state with logical ownership by domain modules. Keep the coding-agent harness, AI runtime harness, and durable business execution distinct.

The modular monolith is the default. Selective extraction or a hybrid architecture requires a justified workload, operational or ownership boundary. Run the same catalog contract cases against the in-process port and a separately authorized service adapter. Verify equivalent business responses, tenant scoping, denial and failure handling, including timeouts and dependency outages.

Reference applications provide concrete workloads for discovering and verifying shared backend capabilities. Keep application-domain entities, business permissions, policies and workflow coordination outside the reusable platform core. Extract justified shared contracts incrementally, preserve regression tests, and require actual cross-domain transfer evidence before claiming demonstrated reuse. See [ADR-0001 — Evidence-Driven Platform Extraction](adr/0001-evidence-driven-platform-extraction.md).

## Local profiles and environment promotion

- **Core local (proposed).** Docker, PostgreSQL, and deterministic adapters for local development and tests.
- **Optional AWS emulation (proposed).** Verify LocalStack version compatibility, exact API coverage, appropriate licensing, and entitlement before use. Core development can run without LocalStack. Emulation evidence is scoped to the tested local behavior.

Promotion path: **Local/POC → isolated CI tests → AWS development → test/QA → staging → production**. Consider sandbox, preview, and disaster recovery environments when workload, access, or recovery requirements justify them.

Transfer architecture by mapping verified local contracts and failure expectations to AWS service, IAM, network and recovery behavior. Promote versioned artifacts with isolated configuration and secrets, environment-specific verification, reviewed IaC plans, and human deployment approval. Verify migrations and rollback compatibility. Define application rollback, data restoration, RTO/RPO, and reconciliation of outstanding external obligations. Apply the [AWS productionization preflight](../harness/productionization.md) before proposing infrastructure implementation.

## Terraform module targets

| Target | Proposed responsibility |
| --- | --- |
| network | VPC, private/public reachability where required, endpoints, segmentation and network policy |
| compute | Runtime, deployment settings, autoscaling inputs and health checks |
| database | PostgreSQL topology, encryption, backups, retention and recovery configuration |
| messaging | Queues or topics, delivery policy, dead-letter handling and alarms when justified |
| identity | Workload and deployment roles with least privilege and scoped trust |
| observability | Logs, metrics, traces, alerting, and retention with sanitization |

Share versioned modules with explicit inputs/outputs. Use isolated configuration, state, state access, secrets and deployment boundaries for each environment. Resource creation requires separate authorization.

## Semantic palette

| Color | Hex | Meaning |
| --- | --- | --- |
| AMBER | #D97706 | Business justification and customer needs |
| BLUE | #2563EB | AWS foundations and infrastructure |
| PURPLE | #7C3AED | AI architecture and Staff judgment |
| TEAL | #0891B2 | Engineering responsibility |
| GREEN | #059669 | Successful outcomes and verification |
| RED | #DC2626 | Failure, risk and recovery |
| GRAY | #64748B | Inactive or deferred scope |

Use text labels with colors. Track learning depth (A independently design, code, change, debug, test and defend, B maintain and troubleshoot, C understand integration and collaborate), ownership (OWN, COLLABORATE, UNDERSTAND, HANDOFF / VERIFY), and evidence status as separate attributes.
