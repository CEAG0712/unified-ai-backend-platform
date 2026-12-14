<h1 align="center">Unified AI Backend Engineering Platform</h1>
<p align="center"><strong>Build once. Adapt intelligently. Verify rigorously.</strong></p>
<p align="center">Created by Carlos Arosemena</p>

**Status · Engineering prototype** | **Academy · Durable enrollment admission verified locally** | **License · Apache 2.0**

Engineering teams repeatedly build identity, authorization, model integration, knowledge retrieval, durable execution, recovery, observability, and infrastructure for new AI applications. This reusable AI backend engineering prototype is designed to reduce that duplicated work and make trustworthy application development more repeatable.

The platform is intended for developers, engineering teams, and forward deployed engineers. **Productionizable** means designed for controlled evolution toward production. Integrated implementation, deployment, and production validation are ahead.

| Pillar | Intended value |
| --- | --- |
| Intelligent engineering harness | Inspect existing capabilities, scope authorized work, and capture reproducible evidence. |
| Reusable AI backend capabilities | Integrate models and tools while keeping identity, permissions, and consequential actions under backend control. |
| Cloud productionization architecture | Transfer verified local contracts toward AWS, with explicit capacity, security, and recovery gates. |
| Developer enablement | Support guided learning and experienced-engineer delivery under the same engineering standards. |

## Designed architecture

Daniel is a synthetic Academy learner with a $300 budget, six weekly study hours, and declared Python skills. Day 4 locally verified authorized recommendations. In Day 5, Daniel selects AI Backend Foundations, and synthetic authorities provide formal eligibility, the applicable price, consent, approval and simulated purchase evidence. The verification service checks these facts before returning business prerequisites. Day 6 makes the enrollment obligation durable in PostgreSQL. Provider execution, reconciliation of uncertain provider effects, delivered course access and audit are downstream stages.

```mermaid
flowchart TD
    Learner["Synthetic Academy learner"] --> Catalog["Authorized recommendations"]
    Catalog -.-> AI["Optional AI and authorized tools"]
    Catalog --> Gate["Backend verifies eligibility, price, consent, approval and purchase"]
    Gate --> Store[("Durable admission in PostgreSQL")]
    Store --> Worker["Authorized provider execution"]
    Worker -->|"confirmed"| Outcome["Verified access and audit"]
    Worker -->|"uncertain"| Recovery["Reconcile with provider evidence"]
    Recovery -->|"confirmed"| Outcome
    Recovery -->|"inconclusive"| Review["Human review"]
    Worker -.-> AWS["AWS deployment target"]
    AWS -.-> GPU["Production GPU deferred"]

    classDef business fill:#D97706,stroke:#92400E,color:#111827
    classDef infra fill:#2563EB,stroke:#1E40AF,color:#FFFFFF
    classDef ai fill:#7C3AED,stroke:#5B21B6,color:#FFFFFF
    classDef engineering fill:#0891B2,stroke:#155E75,color:#111827
    classDef evidence fill:#059669,stroke:#065F46,color:#111827
    classDef risk fill:#DC2626,stroke:#991B1B,color:#FFFFFF
    classDef deferred fill:#64748B,stroke:#334155,color:#FFFFFF

    class Learner business
    class Store,AWS infra
    class AI ai
    class Catalog,Gate,Worker engineering
    class Outcome evidence
    class Recovery,Review risk
    class GPU deferred
```

## Evidence and roadmap

| Area | Current evidence |
| --- | --- |
| Initial publication | Twelve tracked files comprising eleven engineering foundation files and the Apache-2.0 [LICENSE](LICENSE). |
| Inherited verification | Predecessor repositories passed 66 top-level tests and two P1 subtests. Full-workflow integration tests and CI are planned. |
| Design scope | 32 historical capability groups, 42 planned acceptance criteria, and eleven candidate applications. |
| Delivery | Day 4 verified authorized recommendations, Day 5 verified synthetic purchase prerequisites, and Day 6 verified durable admission locally. Provider execution, AWS deployment, benchmarks and adoption evidence are ahead. |

The intended stack is a TypeScript/NestJS modular monolith with PostgreSQL, Docker, and deterministic local adapters. The roadmap covers execution and recovery, bounded MCP and LangChain integration, a retail-advisor transfer experiment, and a separate catalog extraction exercise. Terraform and AWS are deployment targets, with services chosen against workload and recovery requirements. [Development roadmap](docs/PROGRESS.md)

## Current implementation checkpoint

The published Day 3 checkpoint at `172c16e8963db25955947dbc93dd820e8452e39d` contains shared tenant and permission authorization, Academy catalog-read enforcement exercised with synthetic repositories, and deterministic course suitability and ranking. The authorization compatibility wrapper preserves the original interface and regression behavior. The narrow catalog service remains separate and unchanged.

The Day 4 operation validates the learner request at runtime and reuses shared tenant authorization with the Academy-selected `catalog:read` permission. It retrieves enriched offers through an injected repository contract exercised with synthetic fixtures. It requests up to 1,001 records to detect overflow, rejects catalogs above 1,000 candidates, and validates every candidate's fields and tenant before ranking. It reuses the deterministic recommendation policy and returns up to ten ranked results. [Recommendation service](src/applications/academy/recommendations/recommendation.service.ts)

The Day 4 local checkpoint passed 62 automated tests, comprising 22 existing regressions, 24 validation tests, and 16 service tests. Strict verification passed across 12 TypeScript files with zero new dependencies. [Day 4 evidence](docs/PROGRESS.md#day-4--authorized-enriched-recommendations), [ADR-0001](docs/adr/0001-evidence-driven-platform-extraction.md)

The Day 5 operation validates three request selectors and reuses shared authorization with the Academy-owned `purchase:verify` permission. It checks five read-shaped authorities in order: eligibility, pricing, consent, approval and simulated purchase. Consent must match the requested quote, applicable price and currency. Matching evidence returns explicit verified prerequisites. An uncertain purchase returns a reconciliation-required decision. The tested reference behavior issues no payment or enrollment commands. [Purchase verification validator](src/applications/academy/purchases/purchase-verification.validation.ts), [Purchase verification service](src/applications/academy/purchases/purchase-verification.service.ts)

The Day 5 local checkpoint passed **98 top-level tests**: 62 existing regressions, eight new validator tests and twenty-eight new service tests. Strict sixteen-file TypeScript verification passed with zero new dependencies. [Day 5 evidence](docs/PROGRESS.md#day-5--academy-business-prerequisite-verification)

Day 6 verifies synthetic purchase facts and commits one `PENDING` enrollment obligation with its scoped idempotency record. The in-process HTTP adapter returns `202 Accepted` with a Location after commit or a confirmed committed replay. Tenant isolation uses application authorization and tenant-scoped SQL. Authority consistency depends on cooperating PostgreSQL writers. Course access delivery and crash or failover durability remain unverified. The final local review passed all **98 regression tests**, **17 PostgreSQL integration tests** and strict TypeScript verification. [Day 6 evidence and isolated verification](docs/PROGRESS.md#ue-d6-gh-001-a--final-local-verification)

## Explore the foundation

Read the [architecture](docs/architecture.md), [capability register](docs/capability-register.md), and [acceptance criteria](docs/acceptance-criteria.md) to trace the Academy workflow from customer requirements to planned tests. The local review instructions describe how to run the PostgreSQL verification with Docker and synthetic fixtures. [Isolated verification](docs/PROGRESS.md#reproduce-the-isolated-postgresql-verification)

- **Guided learning** uses the [engineering instructions](AGENTS.md) to work through a customer obligation and its verification.
- **Accelerator mode** begins with [project intake](harness/project-intake.md), the [engineering preflight](harness/preflight.md), the [Claude Code entry point](CLAUDE.md), and the [AWS preflight](harness/productionization.md).

## Collaboration, licensing and contact

The open-source foundation is intended to remain freely usable under Apache 2.0, including for commercial use permitted by the license without payment to Carlos.

Potential open-core opportunities include managed cloud subscriptions, premium enterprise features, professional engineering services, custom integrations, support and maintenance, developer training, and commercial partnerships. Future premium capabilities and services may have separate terms subject to ownership and dependency obligations. These offerings are prospective.

Carlos welcomes engineering collaboration, employment discussions, enterprise inquiries, partnerships, investment, and acquisition discussions. [Carlos Arosemena on GitHub](https://github.com/CEAG0712)

## License

Copyright © 2026 Carlos Arosemena.

The original material released as part of this project is licensed under the [Apache License 2.0](LICENSE).

Third-party materials, where identified, remain subject to their respective licenses.
