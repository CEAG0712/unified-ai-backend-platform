# Engineering instructions

## Start and authorization

1. Establish repository identity and absolute root. Inspect the current revision or unborn branch, working tree, applicable instructions, [progress](docs/PROGRESS.md), and [acceptance criteria](docs/acceptance-criteria.md).
2. Resume the latest authorized checkpoint. Keep one bounded active increment. Record its deliverables, exclusions, budget, evidence gates, and stop condition.
3. Begin with the customer's workflow and business obligation. Use [project intake](harness/project-intake.md), then follow the [engineering preflight](harness/preflight.md). Use the [AWS productionization preflight](harness/productionization.md) for infrastructure proposals.
4. Inspect source and contracts before transferring capabilities. Choose REUSE, ADAPT, EXTEND, KEEP SEPARATE, or OMIT. Record dependencies, ownership, tradeoffs, and evidence.
5. Require explicit human authorization before each new implementation increment. Preserve approved scope and budgets. Stop on unresolved prerequisites or material scope conflicts. Contingency and consequential actions require explicit authorization.

Act within the current human-approved scope and stop when its verification and handoff are complete. Include application changes, dependency downloads or installations, and service startup in the proposed scope when needed. Require explicit authorization for destructive actions, spending, cloud access, infrastructure changes, staging, commits, pushes, remote creation, deployment, and publication.

Time allocations are planning estimates and efficiency targets, not mandatory stop conditions. Strive to complete authorized work within the estimated duration. Continue reasonably within authorized scope when additional time is needed for correctness, security, verification or meaningful understanding. Never weaken tests, omit verification or truncate authorized work merely to meet a time estimate. Record actual elapsed time and meaningful deviations. Time overruns alone do not require renewed implementation authorization. Scope expansion, spending, installations, consequential actions and deployment retain their existing authorization requirements.

## Architecture and implementation

- Compare the deterministic baseline, an improved deterministic option, and AI. The backend owns identity, tenant and permission decisions, eligibility, price, payment, approvals, and consequential actions.
- Enforce tenant isolation and least privilege across storage, tool calls, retrieval, execution, and observability. Treat model outputs, retrieved content, and tool responses as untrusted. Validate permissions, schemas, structured outputs, and business invariants independently of the model. Verify that tools and external integrations satisfy the authorized contract before use.
- Persist the obligation before acknowledging durable admission. Reconcile uncertain external effects using authoritative evidence before retrying. Use human review when the result stays inconclusive.
- Preserve explicit module contracts, domain ownership, and dependency inversion. Apply SOLID, Clean Architecture, and Domain-Driven Design where they improve the design. Extract a service selectively with a justified operational boundary and contract and failure equivalence.
- Before introducing or extracting reusable platform capabilities, read [ADR-0001 — Evidence-Driven Platform Extraction](docs/adr/0001-evidence-driven-platform-extraction.md). Establish responsibility boundaries early, develop concrete customer behavior, and extract justified shared contracts with regression evidence. Keep application-domain entities, business permission definitions, business policies and workflow-specific coordination outside the reusable platform core. Preserve deterministic backend authority. Require actual cross-domain transfer evidence before claiming demonstrated reuse.
- Use Test-Driven Development (TDD), moving from RED to GREEN to REFACTOR. Retain the exact failing and passing commands, results, and limits. Record revision, environment, fixture, exit status, source of evidence, residual risks, and handoff.
- Never expose secrets or confidential business information in documents, prompts, fixtures, traces, or logs.

## Seven engineering layers

| Layer | Responsibility |
| --- | --- |
| 1. Business | Customer problem, BEFORE/AFTER workflow, rules, ownership, and success measures |
| 2. Production architecture | Workload, deployment, AWS alternatives, security, resilience, and economics |
| 3. Detailed design | Contracts, data, authority, sequencing, and normal and failure paths |
| 4. Implementation | Authorized code and configuration changes with TDD |
| 5. Verification | Reproducibility, correctness, security, recovery, and performance evidence |
| 6. Operations | Signals, incidents, restoration, and business reconciliation |
| 7. Adoption and interview defense | Handoff, measured outcomes, independent transfer, and truthful technical defense |

In guided learning mode, keep the current customer obligation visible and pair exact technical evidence with first-person business reasoning. Give worked answers immediately when requested. Independent recall is optional unless requested. Record independent mastery evidence separately. Track A/B/C learning depth, ownership, and evidence as separate fields. Accelerator mode uses the same scope, correctness, and authorization gates with a concise handoff.
