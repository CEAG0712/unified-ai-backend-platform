# ADR-0001 — Evidence-Driven Platform Extraction

**Status:** Accepted

**Decision owner:** Carlos Arosemena

**Date:** December 9, 2026

**Origin:** ENGINEERGAME v10.3 — Day 3, Nugget 07A

**Product:** Unified AI Backend Engineering Platform

## Context

The platform targets eleven candidate applications. The Academy AI advisor is its first synthetic reference application, not the definition of the platform itself.

Daniel is a synthetic learner with a $300 budget, six weekly study hours and declared Python skills. His journey exercises authorized recommendations, deterministic eligibility and pricing, verified simulated purchases, durable enrollment, provider execution, reconciliation and audited access.

UE-002-B established deterministic catalog-read authorization through two TypeScript files and four passing local tests.

UE-002-C proposed catalog-read application enforcement using Academy-specific CourseOffer records and a repository contract.

The owner questioned whether introducing Academy-specific terminology and business entities could undermine the platform's intended reusability.

The approved architecture already establishes modular boundaries, application-owned business policies, explicit ports and adapters, and bounded second-application transfer.

This decision clarifies how implementation must uphold those requirements.

## Decision

Adopt Evidence-Driven Platform Extraction.

This is the project's internal name for a development approach combining evolutionary design, Domain-Driven Design, ports and adapters, dependency inversion, Test-Driven Development and evidence-based reuse.

It is not an established industry-standard methodology under that name.

Establish responsibility boundaries upfront. Develop concrete customer behavior, verify it, identify stable shared responsibilities, extract justified platform capabilities and validate transfer against another application.

Use the following development sequence:

1. Discover the customer's business obligation.
2. Implement the smallest sound concrete behavior.
3. Verify correctness and failure handling.
4. Identify stable shared engineering contracts.
5. Extract justified reusable capabilities.
6. Demonstrate transfer through another application.
7. Measure reuse, integration effort, limitations and outcomes.

Do not create speculative abstractions merely because future applications might require them.

Do not defer tenant isolation, security, correctness, durable execution, recovery or testability under the justification of evolutionary design.

The reusable platform must not depend on Academy-specific entities, permissions, business policies or workflows.

## Alternatives considered

### Alternative 1 — Generic framework first

Build a comprehensive universal framework before validating a reference application.

Benefits: potentially consistent interfaces and early standardization.

Risks: speculative requirements, excessive abstraction, unnecessary complexity and expensive future corrections.

### Alternative 2 — Application first without explicit boundaries

Build a tightly coupled Academy application and extract reusable capabilities later.

Benefits: rapid initial delivery.

Risks: business-domain coupling, unclear ownership, expensive extraction and security-boundary erosion.

### Alternative 3 — Explicit boundaries with incremental extraction

Establish responsibility boundaries early, implement concrete behaviors, verify them and extract shared mechanisms when justified.

Benefits: concrete feedback, early verification, maintainability and evidence-based reuse.

Tradeoffs: requires continuing architectural discipline, regression testing and deliberate extraction work.

Select Alternative 3.

## Architectural responsibilities

| Layer | Responsibility |
|---|---|
| Reusable platform | Shared identity, authorization, durable execution, reconciliation, AI runtime, authorized tool execution, retrieval contracts and observability mechanisms. |
| Applications | Business entities, domain policies, business permissions, eligibility, pricing, workflow coordination and domain-specific AI instructions. |
| Ports | Explicit contracts for authorized interactions, owned by the appropriate application or platform responsibility. |
| Adapters | Implementations connecting contracts to storage, model providers, messaging and external systems. |
| Infrastructure | Deployment, networking, persistence infrastructure and operational mechanisms. |
| Engineering harness | Capability discovery, bounded authorization, implementation, verification and productionization guidance. |

Maintain the modular monolith as the default architecture.

Extract a separately deployed service only when justified by workload, ownership, security or operational requirements, with demonstrated contract and failure equivalence.

Physical directory separation alone does not establish architectural independence. Verify dependency direction and actual behavior.

## Initial authorization extraction

The existing UE-002-B implementation contains:

- TrustedActor.
- AuthorizationDecision.
- authorizeCatalogRead.
- The application-specific catalog:read permission.

The approved architectural direction is to extract a domain-independent authorization mechanism:

`authorizeTenantAction(actor, resourceTenantId, requiredPermission)`

The reusable policy validates established actor context, tenant scope and required permission.

Required permissions must originate from trusted server-side application policy. User-supplied and model-supplied values cannot establish authorization authority.

Actor identity and resource tenancy must come from authoritative sources.

Retain authorizeCatalogRead temporarily as a compatibility wrapper so its four existing regression tests can remain unchanged.

The wrapper is not the reusable platform core.

Place CourseOffer, CatalogReadService and Academy-specific repository contracts inside the Academy application.

Do not introduce a universal Product/Course/Reservation entity or implement Retail as part of this documentation increment.

The revised implementation proposal remains pending separate authorization.

## Proposed implementation boundaries

The following paths describe the proposed next implementation, not the current repository state:

- `src/platform/identity/authorization.policy.ts` — reusable authorization policy.
- `src/identity/authorization.policy.ts` — temporary compatibility wrapper.
- `src/applications/academy/catalog/catalog-read.service.ts` — Academy-specific service.
- `tests/authorization.policy.test.ts` — existing regression tests, unchanged.
- `tests/tenant-authorization.policy.test.ts` — proposed shared policy tests.
- `tests/catalog-read.service.test.ts` — proposed Academy service tests.

Create these application paths only during separately authorized implementation.

## AI backend engineering implications

Compare deterministic solutions, improved deterministic solutions and AI-assisted solutions against the same customer requirements and evaluation fixtures.

Use simple, composable model and tool integrations before introducing additional orchestration complexity.

The backend retains authoritative control over identity, tenant permissions, eligibility, price, payment, approvals and consequential actions.

Treat prompts, retrieved content, model outputs and tool responses as untrusted.

Reusable AI infrastructure may provide model-provider contracts, tool execution boundaries, evaluation mechanisms and retrieval interfaces.

Application-specific prompts, business rules and authorized workflow definitions remain application-owned.

No model may override deterministic business authority.

## Evidence and acceptance

Published documentation baseline:

`003d874f1e7bdbdf29cd2f829bf44c34f2ba2178`

UE-002-B evidence reported by Codex and reviewed in the engineering session:

- Meaningful RED assertion failure, exit 1.
- Four GREEN tests passed, zero failures and zero skips.
- Strict TypeScript verification passed.
- Twelve existing foundation files remained unchanged.
- Two local untracked implementation/test files.
- No new dependencies.

UE-002-C original catalog service proposal:

- Five proposed application-service tests.
- Read-only local preflight completed.
- No application-service implementation occurred.

Revised UE-002-C:

- Five proposed domain-independent authorization tests.
- Five proposed Academy application-service tests.
- Four existing regression tests preserved.
- Target of fourteen passing tests.
- Implementation and verification pending separate authorization.

Relevant canonical criteria:

- AC-03: Tenant isolation.
- A3-AC06: Modular architecture.
- A3-AC08: TDD demonstration.
- A3-AC15: Second-application reuse.
- A3-AC16: Documentation accuracy.

See [Acceptance criteria](../acceptance-criteria.md).

All 42 canonical acceptance criteria remain PLANNED until separately reviewed against sufficient evidence.

Generic authorization tests using non-Academy permission fixtures do not prove that a second application has successfully adopted the platform.

Real authentication, secure runtime context construction, authoritative resource ownership, database isolation, production reliability, cross-domain application reuse and independent human mastery remain unverified.

## Second-application transfer

Use the already approved bounded Retail advisor experiment to validate actual cross-domain reuse.

Record:

- Shared source components consumed without modification.
- Shared components requiring adaptation.
- New application-specific code.
- Dependency direction.
- Contract and regression test results.
- Integration effort and onboarding friction.
- Security and failure-handling evidence.
- Remaining gaps and ownership.

Distinguish designed reusability from demonstrated reusability.

Record service-extraction equivalence separately from second-application transfer.

Do not claim reuse across all eleven candidate applications from one successful transfer experiment.

## Engineering references

The following nine sources support different aspects of the underlying architectural approach.

| Reference | Relevance |
|---|---|
| [Martin Fowler — Is Design Dead?](https://martinfowler.com/articles/designDead.html) | Evolutionary design supported by engineering disciplines. |
| [Martin Fowler — YAGNI](https://martinfowler.com/bliki/Yagni.html) | Avoid speculative functionality while preserving ease of change. |
| [Sandi Metz — The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction) | Avoid maintaining inappropriate abstractions. |
| [AWS — Building Hexagonal Architectures](https://docs.aws.amazon.com/prescriptive-guidance/latest/hexagonal-architectures/introduction.html) | Domain boundaries, ports, adapters and independent verification. |
| [Anthropic — Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) | Simple, composable AI architectures and justified complexity. |
| [OpenAI — A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) | Incremental agent architecture, tools and evaluations. |
| [Netflix — Full Cycle Developers at Netflix](https://netflixtechblog.com/full-cycle-developers-at-netflix-a08c31f83249) | Shared engineering capabilities addressing common product-team needs. |
| [Google Cloud — Platform Engineering versus DevOps](https://cloud.google.com/discover/platform-engineering-vs-devops) | Standardized developer platforms and reusable workflows. |
| [Microsoft — Use Domain Analysis to Model Microservices](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) | Explicit business-domain boundaries. |

These references support aspects of the engineering rationale.

They do not establish employer endorsement, identical internal implementation practices or proof that this platform meets employer-specific production standards.

## Shadow Carlos knowledge transfer

Preserve the traceability chain:

Customer problem → requirement → architectural decision → alternatives → source path and revision → implementation → verification command → observed result → limitation → next owner.

Distinguish designed, planned, simulated, implemented, partially verified and verified behavior.

Preserve superseded proposals as historical context rather than presenting them as completed implementation.

Independent human mastery must be assessed separately from guided implementation, coding-agent execution and automated test results.

### Senior Engineer interview defense

Question: Why did you start with an Academy workflow instead of immediately constructing a generic platform?

Worked answer:

I established architectural boundaries upfront but avoided speculative abstractions. The Academy provided a concrete customer workflow through which I could discover and verify backend responsibilities.

Once tenant and permission authorization became a clearly shared responsibility, I selected it for extraction while preserving regression tests and keeping Academy-specific business logic inside the application.

I distinguish designed reusability from demonstrated reusability and require an actual cross-domain transfer experiment before making stronger reuse claims.

### Staff Engineer challenge

Question: How do you prevent an evolutionary platform from becoming a collection of tightly coupled applications?

Worked answer:

I enforce responsibility boundaries, explicit contracts, dependency direction, regression testing and evidence-based extraction. Shared platform mechanisms must remain independent of application entities and business rules.

Security invariants remain mandatory throughout the evolution. I require authoritative identity and resource scope, deterministic business authorization, failure handling and separately verified integration boundaries.

### AI Backend Engineer challenge

Question: How does this principle apply to AI orchestration?

Worked answer:

I begin with the simplest architecture that satisfies the customer obligation and establish an evaluation baseline. I introduce model calls, retrieval, tools or orchestration when evidence justifies their value.

The reusable AI runtime supports application workflows but never replaces deterministic backend authority over protected data and consequential actions.

These are prepared interview explanations, not evidence that the owner has independently demonstrated mastery.

## Consequences

Concrete applications provide meaningful requirements and executable workloads.

The platform evolves through justified shared contracts rather than speculative generalization.

Application-specific business responsibilities remain explicitly owned.

Future developers and coding agents must consult this decision before introducing or extracting reusable platform capabilities.

The approved implementation budget, security requirements, acceptance register and authorization gates remain unchanged.

See [Architecture](../architecture.md) and [Engineering instructions](../../AGENTS.md).
