# Development roadmap

The project is at the **documentation foundation** stage. The Academy workflow and its backend contracts are designed. Application code, a runnable local setup, CI, and deployed infrastructure are planned.

## Evidence today

| Area | Evidence |
| --- | --- |
| Engineering foundation | Eleven foundation files establish the architecture, capability register, acceptance criteria, shared agent instructions, project intake, and verification preflights. |
| Inherited baseline | Predecessor repositories passed 66 top-level tests and two P1 subtests covering focused concurrency, financial contracts, and recommendation behavior. Unified Platform integration and code reuse still need their own evidence. |
| Architecture | The design uses a modular monolith, PostgreSQL for authoritative records, deterministic business authority, durable enrollment admission, and reconciliation of uncertain provider effects. |
| Scope | 32 historical capability groups, twelve Addendum 3 amendments, and eleven candidate applications. All 42 acceptance criteria remain PLANNED. |

## Delivery sequence

| Phase | Intended outcome and evidence |
| --- | --- |
| Core Academy workflow | Implement authorized recommendations and verified simulated purchases, followed by durable enrollment admission, provider execution, reconciliation, and audited access. Prove tenant isolation, denial paths, concurrent replay, business uniqueness, stale-worker handling, and restart recovery. |
| Repeatable development and CI | Provide Docker, PostgreSQL, and deterministic adapters. Verify clean-checkout onboarding, reproduce TDD evidence, and run approved checks in isolated CI. Consider optional LocalStack after verifying version, API coverage, licensing, and entitlement. |
| Bounded AI integration | Keep model providers interchangeable. Integrate a read-only catalog tool through MCP and bounded LangChain orchestration, with validated outputs, scoped permissions, unauthorized-denial tests, and a deterministic path. Evaluate LangGraph, permission-aware retrieval, and a native SDK adapter where justified. |
| Portability and reuse | Use a bounded retail advisor as the second application. Measure shared components, onboarding effort, new domain code, shared contract results, and integration friction. Separately prove contract and failure equivalence for in-process and extracted catalog adapters. |
| Cloud productionization | Compare AWS services against the customer workload and recovery requirements. Verify security, capacity, costs, environment isolation, Terraform configuration, and restoration under separately authorized infrastructure increments. |

Correctness, security, durability, recovery, and reproducibility take priority. Bounded AI integration, coding-agent interoperability, second-application transfer, and extraction proof follow. Advanced orchestration, vector storage, and additional infrastructure examples remain conditional. Each increment needs a bounded scope, evidence gates, and explicit human authorization.

## Addendum 3 traceability

| Group | Planned outcome or reference |
| --- | --- |
| A3-01 Architectural portability | Modular monolith by default, justified extraction, versioned authorized contracts, logical data ownership, ports and adapters, dependency inversion, and failure equivalence. [Architecture](architecture.md) |
| A3-02 Professional engineering foundation | TDD, SOLID, Clean Architecture, DDD, CI/CD, IaC, security, observability, and recovery. [Engineering instructions](../AGENTS.md) · [AWS preflight](../harness/productionization.md) |
| A3-03 Engineering harness | Keep coding-agent workflows, AI runtime orchestration, and durable business execution distinct. [Engineering preflight](../harness/preflight.md) |
| A3-04 Coding-agent interoperability | Shared instructions, actual capability inspection, explicit authorization, and independent Codex and Claude Code compatibility tests. [Acceptance criteria](acceptance-criteria.md) |
| A3-05 Project intake | Trace customer needs, constraints, authoritative systems, and capability transfer. [Intake](../harness/project-intake.md) |
| A3-06 Learning and accelerator modes | Apply shared engineering standards across guided learning and experienced-engineer delivery. [Working modes](../harness/project-intake.md#working-modes) |
| A3-07 Practical AI integration | Preserve bounded and conditional AI integration decisions and their evidence gates. [Capability register](capability-register.md#effective-addendum-3-overlay) |
| A3-08 Documentation as code | Align overview, prerequisites, supported quickstart, capability catalog, architecture, integration, project creation, extraction, engineering workflow, security, verification, operations, learning, upgrades, and contribution guidance to tested revisions. [Foundation entry point](../README.md) |
| A3-09 Repeatable verification | Record revision, exact commands, environment, outcomes, limitations, and authorization. [Supplemental verification](acceptance-criteria.md#supplemental-verification) |
| A3-10 Second-application transfer | Measure actual retail-advisor reuse, onboarding, contract coverage, and integration effort. Record extraction equivalence separately. |
| A3-11 Delivery management | Track priority, budget, evidence, risks, and explicit authorization through bounded increments. |
| A3-12 Evidence-driven career visibility | Present engineering decisions and outcomes with traceable evidence and clear limitations. Verify role-specific claims against official sources before use. |
| A3-13 AWS productionization | Cover all nine infrastructure requirements with project-specific evidence and authorization. [AWS productionization preflight](../harness/productionization.md#a3-13-productionization-traceability) |

## Limits and community direction

Application behavior, actual code reuse, the retail transfer experiment, extraction equivalence, CI, independent agent compatibility, LocalStack functionality, AWS deployment, production performance, and measured adoption remain unverified. The reference scenario uses simulated purchases and deterministic test adapters in its planned core path. Live payments and production GPU deployment are deferred.

The intended direction is a public open-source prototype. The project is licensed under the Apache License 2.0. Public GitHub publication remains pending explicit authorization. Future managed cloud, premium capabilities, services, integrations, support, training, and partnerships are prospective. [Collaboration and licensing](../README.md#collaboration-licensing-and-contact)
