<h1 align="center">Unified AI Backend Engineering Platform</h1>
<p align="center"><strong>Build once. Adapt intelligently. Verify rigorously.</strong></p>
<p align="center">Created by Carlos Arosemena</p>

**Status · Engineering prototype** | **Academy · Components verified locally** | **License · Apache 2.0**

Engineering teams repeatedly build identity, authorization, model integration, knowledge retrieval, durable execution, recovery, observability, and infrastructure for new AI applications. This reusable AI backend engineering prototype is designed to reduce that duplicated work and make trustworthy application development more repeatable.

The platform is intended for developers, engineering teams, and forward deployed engineers. **Productionizable** means designed for controlled evolution toward production. Integrated implementation, deployment, and production validation are ahead.

| Pillar | Intended value |
| --- | --- |
| Intelligent engineering harness | Inspect existing capabilities, scope authorized work, and capture reproducible evidence. |
| Reusable AI backend capabilities | Integrate models and tools while keeping identity, permissions, and consequential actions under backend control. |
| Cloud productionization architecture | Transfer verified local contracts toward AWS, with explicit capacity, security, and recovery gates. |
| Developer enablement | Support guided learning and experienced-engineer delivery under the same engineering standards. |

## Designed architecture

Daniel is a synthetic Academy learner with a $300 budget, six weekly study hours, and declared Python skills. The advisor recommends authorized offers. The backend checks formal eligibility and authoritative pricing, verifies a simulated purchase, and persists the enrollment obligation before acknowledging it. A worker executes the purchase-backed enrollment, verifies provider access, and reconciles uncertain outcomes before any retry.

```mermaid
flowchart TD
    Learner["Synthetic Academy learner"] --> Catalog["Authorized recommendations"]
    Catalog -.-> AI["Optional AI and authorized tools"]
    Catalog --> Gate["Backend verifies eligibility, price and purchase"]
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
| Inherited verification | Predecessor repositories passed 66 top-level tests and two P1 subtests. Unified Platform integration tests and CI are planned. |
| Design scope | 32 historical capability groups, 42 planned acceptance criteria, and eleven candidate applications. |
| Delivery | The Academy workflow is designed. The Day 3 checkpoint supplies locally verified component evidence. The runnable platform, AWS deployment, benchmarks, and adoption evidence are ahead. |

The intended stack is a TypeScript/NestJS modular monolith with PostgreSQL, Docker, and deterministic local adapters. The [development roadmap](docs/PROGRESS.md) next proposes authorized enriched recommendations, followed by verified simulated purchase, durable enrollment, and recovery. It then covers reproducible onboarding, bounded MCP and LangChain integration, a retail-advisor transfer experiment, and a separate catalog extraction exercise. Terraform and AWS are deployment targets, with services chosen against workload and recovery requirements.

## Current implementation checkpoint

The Day 3 checkpoint contains reusable tenant and permission authorization, Academy catalog-read enforcement exercised with synthetic repository adapters, and deterministic course suitability and ranking over validated candidate fixtures. The authorization compatibility wrapper preserves the original interface and regression behavior.

The recommendation policy filters by currency, budget, weekly study availability, and exact declared prerequisites. It ranks suitable offers and projects catalog facts. The local implementation passed 22 automated tests and strict eight-file TypeScript verification. [ADR-0001 — Evidence-Driven Platform Extraction](docs/adr/0001-evidence-driven-platform-extraction.md) governs the application and platform boundaries.

The evidence covers components under controlled local conditions. Real authentication, enriched authorized catalog integration, database isolation, AI integration, durable execution, clean-checkout reproducibility, CI, and production readiness remain outstanding.

## Explore the foundation

Read the [architecture](docs/architecture.md), [capability register](docs/capability-register.md), and [acceptance criteria](docs/acceptance-criteria.md) to trace the Academy workflow from customer requirements to planned tests. Today, onboarding is a documentation walkthrough. The future runnable setup starts with Docker, PostgreSQL, and deterministic adapters, with optional LocalStack subject to compatibility, licensing, and entitlement checks.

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
