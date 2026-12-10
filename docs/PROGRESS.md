# Development roadmap

The **Day 2 documentation foundation** was published at `003d874f1e7bdbdf29cd2f829bf44c34f2ba2178`. Day 3 added locally verified Academy and shared authorization components. The integrated Academy workflow, reproducible local provisioning, CI, and deployed infrastructure remain planned.

## Evidence today

| Area | Evidence |
| --- | --- |
| Engineering foundation | The initial publication contained twelve tracked files, comprising eleven engineering foundation files and the Apache-2.0 `LICENSE`. The foundation covers architecture, the capability register, acceptance criteria, shared agent instructions, project intake, and verification preflights. |
| Inherited baseline | Predecessor repositories passed 66 top-level tests and two P1 subtests covering focused concurrency, financial contracts, and recommendation behavior. Unified Platform integration and code reuse still need their own evidence. |
| Architecture | The design uses a modular monolith, PostgreSQL for authoritative records, deterministic business authority, durable enrollment admission, and reconciliation of uncertain provider effects. |
| Scope | 32 historical capability groups, twelve effective Addendum 3 amendments, and eleven candidate applications. All 42 acceptance criteria remain PLANNED. |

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

The [UE-ADD03-V1 effective overlay](capability-register.md#effective-addendum-3-overlay) lists twelve amendments keyed to historical capability IDs. This roadmap lists thirteen extension groups, `A3-01` through `A3-13`, to trace planned outcomes across the engineering scope. The records establish both inventories. They supply no one-to-one mapping between the overlay rows and roadmap groups.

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

## Day 3 learning and implementation closeout

Day 3 engineering and learning were accepted with evidence caveats at the demonstrated component level. At the engineering closeout, GitHub and Confluence publication of Day 3 work were pending. The fifteen entries below are learning checkpoints.

| Nugget | Outcome |
| --- | --- |
| 01 | Customer context and Daniel's intended journey |
| 02 | Actual predecessor source inspection |
| 03 | Local repository and toolchain preflight |
| 04 | UE-002-B initial authorization implementation |
| 05 | Four-test authorization review |
| 06 | Ports, adapters and application-owned contracts |
| 07 | Original catalog-enforcement proposal, superseded where applicable |
| 07A | ADR-0001 architectural clarification and documentation |
| 08 | UE-002-C1/C2 reusable authorization and synthetic catalog enforcement |
| 09 | Implementation review and guided engineering defense |
| 10 | Deterministic recommendation design and P3 reconciliation |
| 10A | Exact TDD preparation and accepted read-only preflight |
| 10B | UE-002-D deterministic recommendation implementation |
| 11 | Senior/Staff security and architecture consolidation |
| 12 | Engineering completeness gate and closeout |

### Accepted implementation evidence

**UE-002-B — Initial authorization.** The original deterministic catalog authorization recorded an intended RED assertion failure, four passing GREEN tests, and successful strict static verification.

**UE-D3-ADR-001 — Architectural decision.** [ADR-0001](adr/0001-evidence-driven-platform-extraction.md) was accepted with its nine engineering references. The increment added the [architecture](architecture.md) cross-reference and the governing rule in [AGENTS.md](../AGENTS.md). The four existing tests were preserved and passed. Reference text and URLs were preserved and checked offline for formatting. Live accessibility was not freshly verified. ADR SHA-256 is `bbad39e9be0749bb1615ed9f1f716bce2bda7318a2125d36250977cc2cdba7fc`.

**UE-002-C1 — Shared authorization.** [`authorizeTenantAction`](../src/platform/identity/authorization.policy.ts) evaluates established actor context against the resource tenant scope and a trusted permission selected by the calling application. The platform policy is domain-independent. The original [`authorizeCatalogRead`](../src/identity/authorization.policy.ts) entry point remains a compatibility wrapper. An intended RED failure preceded nine passing tests and strict four-file static verification.

**UE-002-C2 — Academy catalog enforcement.** The Academy owns `CourseOffer` and `CatalogRepository`. [`CatalogReadService`](../src/applications/academy/catalog/catalog-read.service.ts) receives the repository through its constructor, authorizes before calling it, queries with the trusted actor tenant, and rejects a mixed-tenant response. In the synthetic tests, the allowed request made one repository call for `academy-a` and returned only `offer-a`. Cross-tenant requests, missing identity, and missing permission each yielded zero repository calls. A mixed response was rejected with `Catalog scope violation`. An intended RED failure preceded fourteen passing tests and strict six-file static verification.

**UE-002-D — Deterministic recommendations.** [`recommendCourses`](../src/applications/academy/recommendations/recommendation.policy.ts) evaluated Daniel's 30,000 USD cents, six weekly study hours, and declared `python` skill against synthetic validated candidates. The policy filters by USD, budget, hours, and exact prerequisites. It ranks by weekly hours descending, price ascending, and offer identifier ascending. It projects explicit candidate facts, gives fixed reasons, preserves the input records, and copies prerequisite arrays. The ranking is a provisional business heuristic. Educational quality has not been verified.

The eight policy tests cover exact limits, one-cent budget exclusion, excess hours, exact prerequisites, unsupported currency, deterministic ranking, empty results, and input preservation. The exact-limit test failed as intended against the RED stub. GREEN passed all twenty-two tests and strict eight-file static verification. Authorized enriched catalog integration remains pending.

### Predecessor traceability

| Predecessor and inspected revision | Transfer disposition |
| --- | --- |
| P1 — Reliable Academy Workflows · `1cb6894844d205c450d87cea159ca0f4cafd5871` | **KEEP SEPARATE** now. **ADAPT** conditional ownership, fencing, and uncertain external outcome patterns during durable execution work. |
| P2 — Revenue & Learning Analytics · `98deadffc634269129dadf0dfca656938d79c585` | **ADAPT** server-derived tenant authority, scoped financial event identity, canonical timestamps, and integer monetary units as applicable. Financial integration remains pending. |
| P3 — AI Program Advisor · `9a68edba2e823e3c7e9fe341f529cb4b5a29bc44` | **ADAPT** deterministic suitability, explainable ranking, authorized retrieval boundaries, and grounded facts through original implementation. |

These dispositions record how predecessor patterns informed the design. Direct source reuse, combined system integration, and cross-domain transfer remain unverified.

### Local verification and acceptance limits

At the accepted local implementation checkpoint, the working tree held twelve tracked foundation files and nine authorized untracked files, for twenty-one project files, with zero new dependencies. The historical UE-002-D full test invocation took approximately 105.91 ms. This is local test-run timing. Production latency and throughput remain unmeasured.

UE-D3-DOC-002 used an existing macOS arm64 toolchain with Node.js 24.22.0 native TypeScript stripping, TypeScript 5.9.3, and `@types/node` 24.9.2. The fresh pre-edit regression exited 0 in 101.258083 ms as reported by Node, with four original authorization, five shared authorization, five synthetic catalog, and eight recommendation tests passing. There were zero failures and zero skips. The closeout uses these test and static verification commands:

```sh
node --test \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts

/opt/homebrew/bin/tsc --noEmit --strict --target ES2022 \
  --module preserve --moduleResolution bundler --verbatimModuleSyntax \
  --erasableSyntaxOnly --allowImportingTsExtensions \
  --types node --typeRoots /opt/homebrew/lib/node_modules/ts-node/node_modules/@types \
  src/platform/identity/authorization.policy.ts \
  src/identity/authorization.policy.ts \
  src/applications/academy/catalog/catalog-read.service.ts \
  src/applications/academy/recommendations/recommendation.policy.ts \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts
```

The post-edit regression exited 0 with 22 passing tests, zero failures, and zero skips in 99.212125 ms as reported by Node. Strict eight-file TypeScript verification exited 0 without diagnostics or emitted files.

Partial evidence contributes to AC-01 for suitable recommendations, AC-02 for unsuitable candidate exclusion with runtime validation pending, AC-03 for synthetic tenant enforcement, A3-AC06 for the inspected dependency direction, and A3-AC08 for meaningful RED and GREEN results. A3-AC15 requires actual Retail application transfer. A3-AC16 requires verified documentation and publication reconciliation. All 42 canonical criteria remain PLANNED. [Acceptance criteria](acceptance-criteria.md)

Remaining security and integration work includes authenticating callers and constructing trusted actors, runtime validation of requests and candidates, authoritative tenant ownership and storage isolation, active-record verification, enriched catalog integration, collection and output bounds, HTTP enforcement and safe error mapping, model and tool authorization, and AI grounding and evaluations. Remaining business and operational work includes formal eligibility, verified simulated purchase, durable enrollment, provider reconciliation and recovery, observability, reproducible provisioning and CI, actual Retail transfer, and production verification. Independent human mastery remains unassessed. The evidence reflects guided learning, coding-agent execution, and automated checks.

### Day 4 readiness

The next proposal is an Academy-owned authorized enriched recommendation operation. Day 4 is ready for discovery, design, and preparation of a bounded implementation proposal. Implementation requires separate authorization.

1. Receive trusted actor context.
2. Validate the learner request at runtime.
3. Enforce the application-selected permission.
4. Retrieve authoritative active candidates within the trusted tenant.
5. Validate candidate fields and tenant labels.
6. Enforce the agreed candidate bound.
7. Invoke the existing deterministic policy.
8. Enforce the agreed output limit.
9. Verify successful and denied operations with integration fixtures.
10. Preserve existing regression behavior.

P3's 1,000-candidate bound and ten-recommendation cap are design references. Unified Platform limits remain to be agreed and implemented. The present `CourseOffer` contract supplies only `offerId`, `tenantId`, and `title`. Enriched retrieval must supply authoritative price, currency, study hours, and prerequisites. Casting the narrow records would leave those facts missing.

### Timing record

Historical reported execution intervals were 45 seconds for UE-002-B, 70 seconds for ADR-0001, 78 seconds for UE-002-C1/C2, and 57 seconds for UE-002-D, for a recorded subtotal of 250 seconds (4 minutes 10 seconds). The UE-002-D timer excluded initial reads. These partial intervals do not measure total Day 3 engineering or learning time or establish daily capacity. The flexible planning rule is recorded in [AGENTS.md](../AGENTS.md#start-and-authorization).

## Limits and community direction

Integrated application behavior, cross-domain code reuse, the retail transfer experiment, extraction equivalence, CI, independent agent compatibility, LocalStack functionality, AWS deployment, production performance, and measured adoption remain unverified. The reference scenario uses simulated purchases and deterministic test adapters in its planned core path. Live payments and production GPU deployment are deferred.

The intended direction is a public open-source prototype. The project is licensed under the Apache License 2.0. The Day 2 GitHub publication contained the documentation foundation. Day 3 engineering acceptance preceded administrative publication. The Day 3 Confluence archive follows a separate authorization and verification process. Future managed cloud, premium capabilities, services, integrations, support, training, and partnerships are prospective. [Collaboration and licensing](../README.md#collaboration-licensing-and-contact)
