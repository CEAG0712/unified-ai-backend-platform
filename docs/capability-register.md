# Capability register

Historical ownership follows the accepted Day 1 register. Transfer boundaries below identify proposed engineering responsibilities. A means independently design, code, change, debug, test and defend. B means maintain and troubleshoot. C means understand integration and collaborate. A depth, an ownership label, an implementation disposition, and an evidence label each answer a different question.

## Portfolio transfer candidates

| Source | Candidate decision and capability | Boundary and proposed ownership | Learning priority | Evidence and verification needed |
| --- | --- | --- | --- | --- |
| P1 Reliable Academy Workflows | ADAPT concurrency, durable execution, and recovery | Enrollment backend owns admission and durable obligations, execution adapter owns provider-facing work | A | Inherited concurrency verification. Inspect claims, state and recovery contracts at the pinned revision, then demonstrate same-key concurrency, interruption and uncertain provider recovery in the unified platform. |
| P2 Revenue & Learning Analytics | REUSE/ADAPT versioned financial event contracts and identity mechanisms | Purchase/data owner supplies authoritative event identity and version. Enrollment consumes verified facts. | A | Inherited financial contract verification. Inspect versioning, duplicates, ordering and tenant identity, then verify compatibility and quarantine behavior. |
| P3 AI Program Advisor | REUSE candidate deterministic recommendation policy | Academy domain owns eligibility and suitability. AI runtime requests authorized options. | A | Inherited recommendation tests. Compare inputs, outputs and policy semantics at the pinned revisions and run transfer tests. |
| P4 | EXTEND authorized retrieval | Retrieval adapter enforces source permissions and tenant filters. Academy domain retains business authority. | A for authorization | Source unverified. Verify repository, source permissions, provenance, filtering, negative tests and fallback before transfer. |
| P5 | EXTEND read-only diagnostics | Operations owns read-only diagnostics and evidence handoff to remediation owners. | B | Source unverified. Verify repository, telemetry permissions, redaction and absence of side effects. |

Architectural reuse means transferring a pattern or contract with its assumptions. Claim actual code reuse only with inspected revisions, identified transferred code, compatible dependencies and licensing where applicable, and passing integration evidence. See [inherited results](PROGRESS.md).

## Historical Day 1 register

IMPLEMENT denotes accepted implementation scope. Completion requires separate evidence and authorization. DESIGN records a design or contract target, PRACTICE records an evaluation or learning exercise, and DEFER postpones work.

| ID | Capability | Disposition | Priority | Ownership |
|---|---|---|---|---|
| 1 | Identity, tenant isolation, API validation | IMPLEMENT | A | OWN |
| 2 | Eligibility, price, payment evidence, approval | IMPLEMENT | A | OWN |
| 3 | PostgreSQL schemas and transactions | IMPLEMENT | A | OWN |
| 4 | Durable admission, idempotency and worker ownership | IMPLEMENT | A | OWN |
| 5 | State machine and reconciliation | IMPLEMENT | A | OWN |
| 6 | Minimal agent harness and authorized tools | IMPLEMENT | A | OWN |
| 7 | Model-provider interface | IMPLEMENT | A | OWN |
| 8 | Grounded recommendation fixture | IMPLEMENT | A | OWN |
| 9 | Purchase/revenue/audit evidence | IMPLEMENT | A | OWN |
| 10 | P4 authorized retrieval / P5 diagnostics contracts | DESIGN | A | OWN |
| 11 | Evaluations and security regression tests | IMPLEMENT | A | OWN |
| 12 | Observability and business audit | IMPLEMENT | A | OWN |
| 13 | Versioned contracts, limits, human escalation | IMPLEMENT | A | OWN |
| 14 | Reproducible local environment and LocalStack | IMPLEMENT | A | OWN |
| 15 | AWS networking, IAM, deployment and recovery | DESIGN | A | COLLABORATE |
| 16 | Capacity, backpressure and inference economics | DESIGN | A | OWN |
| 17 | Permission-aware RAG / pgvector | PRACTICE | A | OWN |
| 18 | MCP | PRACTICE | A | OWN |
| 19 | LangChain | PRACTICE | A | OWN |
| 20 | Native model SDKs | PRACTICE | A | OWN |
| 21 | LangGraph | PRACTICE | B+ | OWN |
| 22 | Multi-agent orchestration | PRACTICE | B+ | COLLABORATE |
| 23 | A2A | PRACTICE | B | COLLABORATE |
| 24 | Agent skills, context and memory | DESIGN | A/B | OWN |
| 25 | CAG and KAG | PRACTICE | B proposed | COLLABORATE |
| 26 | Self-hosted inference and GPU sizing | PRACTICE | B+ | COLLABORATE |
| 27 | Quantization and fine-tuning | PRACTICE | B | COLLABORATE |
| 28 | P1 Go/DynamoDB/SQS and P2 Kafka/MongoDB | PRACTICE | B+ / B | COLLABORATE |
| 29 | Rust ranker; Java/Micronaut; Aurora/CDK; Kubernetes/Argo CD | PRACTICE | B/C | COLLABORATE |
| 30 | Supply-chain security and release rollback | DESIGN | A | COLLABORATE |
| 31 | Production GPU, live providers, real payments, full CDN | DEFER | B/C | HANDOFF |
| 32 | Ten additional application implementations | DEFER | A/B | OWN |

Historical totals are **13 IMPLEMENT, 5 DESIGN, 12 PRACTICE and 2 DEFER**.

## Effective Addendum 3 overlay

UE-ADD03-V1 updates the scope below. Keep the historical table, including its original learning priorities and ownership.

| Original ID | Effective disposition | Boundary and verification target |
| --- | --- | --- |
| 7 | IMPLEMENT retained | Model-provider abstraction with interchangeable adapters, versioned contracts, deadlines, fallback and quality checks. |
| 18 | Bounded IMPLEMENT | Read-only catalog tool with discovery, invocation, schema validation, caller permissions and unauthorized denial. Retain deadlines and audit. |
| 19 | Bounded IMPLEMENT | Model/tool orchestration with structured output validation and deterministic fallback. The backend retains business authority. |
| 20 | Optional IMPLEMENT candidate, conditional P2 | Consider a native model SDK as an adapter behind the provider abstraction. |
| 21 | Conditional IMPLEMENT candidate | Evaluate routing, escalation, resume and cancellation. Graph checkpoints are separate from authoritative business execution. |
| 17 | Conditional IMPLEMENT candidate | Permission-aware retrieval with grounding, provenance, tenant isolation, cross-tenant denial and fallback. Add vector storage only when justified. |
| 22 | DESIGN/PRACTICE | Evaluate bounded delegation, context isolation, deadlines and cancellation against a single agent. |
| 23 | DESIGN/PRACTICE | Evaluate A2A identity, task and artifact contracts, authorization and cross-agent trust. |
| 24 | DESIGN | Use minimal context in the reference workflow. Address context scoping, versioning, consent, retention and deletion before considering persistent memory. |
| 25 | PRACTICE | Document extension guidance for freshness, token economics, and relational versus graph context. |
| 26 | DESIGN/PRACTICE | Evaluate self-hosted inference footprint, sizing, latency and cost with scoped evidence. |
| 31 | DEFERRED retained | Production GPU remains deferred. The other historical deferrals remain in scope as deferrals. |

Deterministic adapters can support the reference workflow. Live model calls and a distributed agent platform are optional. For conditional work, record customer need, simpler options, dependencies, security risks, owner, evaluation and authorization gate.

For evaluations and observability (IDs 11–12), plan versioned fixtures, quality thresholds, failure traces, sanitized audit, latency, token and cost signals. For infrastructure and portability (IDs 14–16 and 30), verify environment compatibility, capacity and backpressure, Terraform, supply-chain controls, IAM, recovery and release rollback in authorized increments. See the [AWS preflight](../harness/productionization.md) and [acceptance register](acceptance-criteria.md).
