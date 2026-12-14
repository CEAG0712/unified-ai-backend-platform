# Development roadmap

The **Day 2 documentation foundation** was published at `003d874f1e7bdbdf29cd2f829bf44c34f2ba2178`. Day 3 added locally verified Academy and shared authorization components. Day 4 locally verified the Academy's authorized enriched recommendation operation with synthetic repositories. Day 5 locally verified the Academy's UE-004-A business prerequisite verification with synthetic authorities. The integrated Academy workflow, reproducible local provisioning, CI, and deployed infrastructure remain planned.

## Evidence today

| Area | Evidence |
| --- | --- |
| Engineering foundation | The initial publication contained twelve tracked files, comprising eleven engineering foundation files and the Apache-2.0 `LICENSE`. The foundation covers architecture, the capability register, acceptance criteria, shared agent instructions, project intake, and verification preflights. |
| Inherited baseline | Predecessor repositories passed 66 top-level tests and two P1 subtests covering focused concurrency, financial contracts, and recommendation behavior. Unified Platform integration and code reuse still need their own evidence. |
| Architecture | The design uses a modular monolith, PostgreSQL for authoritative records, deterministic business authority, durable enrollment admission, and reconciliation of uncertain provider effects. |
| Scope | 32 historical capability groups, twelve effective Addendum 3 amendments, and eleven candidate applications. All 42 acceptance criteria remain PLANNED. |
| Day 4 recommendation operation | 62 local tests passed and strict twelve-file TypeScript verification passed. The Academy service validates requests and catalog data, enforces authorized retrieval, and ranks suitable offers using the existing policy. |
| Day 5 purchase prerequisite verification | 98 local top-level tests passed and strict sixteen-file TypeScript verification passed. The Academy verifies synthetic eligibility, applicable pricing, consent, approval and purchase evidence, returning explicit verified prerequisites or a failure decision. Durable admission and provider execution remain planned. |

The Day 2 engineering closeout was accepted separately from Confluence publication. Four primary nuggets were published and verified in Confluence. Nuggets 05–14 and the remaining sub-increments are outstanding.

## Delivery sequence

| Phase | Intended outcome and evidence |
| --- | --- |
| Core Academy workflow | Build on locally verified authorized recommendations and synthetic purchase prerequisites. Next design durable enrollment admission, followed by provider execution, reconciliation and audited access. Prove tenant isolation, denial paths, concurrent replay, business uniqueness, stale-worker handling, and restart recovery. |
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

### Day 4 readiness at the Day 3 closeout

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

## Day 4 — Authorized Enriched Recommendations

Day 4 engineering and guided learning were accepted with evidence caveats. UE-003-A was verified locally at the Day 4 engineering checkpoint. Day 3 was published at `172c16e8963db25955947dbc93dd820e8452e39d`. Its consolidated Confluence archive was published and accepted with evidence caveats. The Day 4 GitHub release was verified at `c256f3f6f7a7cd49dab201e165777c063c87745b` at its controlled publication checkpoint. The accepted Day 4 consolidated Confluence archive status carries forward with evidence caveats. The Day 2 publication caveat above continues to apply.

### Day 4 nugget record

| Nugget | Accepted guided learning checkpoint |
| --- | --- |
| 01 | Discovered how to connect shared authorization and the existing suitability policy using trustworthy enriched course facts. |
| 02 | Designed the Academy-owned enriched repository contract and examined authoritative data ownership, tenant scope, the retrieval sentinel, and candidate bounds. |
| 03 | Designed request validation with integer cents, exact fields, bounded skill arrays, and an explicit invalid-request result. |
| 04 | Designed `AcademyRecommendationService` orchestration, constructor injection, normal and failure paths, and ownership. |
| 05 | Designed grouped verification scenarios and meaningful RED and GREEN gates. Examined application-side complexity and the limits of local evidence. |
| 06 | Accepted the four-file implementation blueprint with 24 validation tests, 16 service tests, 22 protected regressions, and security gates. |
| 07 | Executed UE-003-A with two intended RED failures, 62 passing tests, strict twelve-file verification, and protected inventory checks. |
| 08 | Reviewed the actual source, including descriptors, own keys, type narrowing, sets, defensive copies, asynchronous retrieval, failure behavior, capacity, and memory. |
| 09 | Practiced Senior, Staff, and FDE defense, customer and executive explanations, architecture alternatives, incident reasoning, Retail transfer, and ethical influence. |
| 10 | Accepted engineering completeness with evidence caveats, defined controlled publication gates, and established Day 5 discovery readiness. |

### Accepted UE-003-A scope

Daniel, the synthetic Academy learner, declared a budget of 30,000 USD cents, six study hours a week, and the skill `python`. The fixture supplies the trusted actor `daniel` in `academy-a` with `catalog:read`.

| Synthetic offer | USD cents | Study hours per week | Required skill |
| --- | ---: | ---: | --- |
| `offer-a` · AI Backend Foundations | 30,000 | 6 | `python` |
| `offer-b` · Python API Engineering | 18,000 | 4 | `python` |
| `offer-c` · Database Engineering | 22,000 | 5 | `sql` |

S01 observed `ALLOW` with `offer-a` followed by `offer-b`, including the catalog facts and the following policy reasons. The requirement for `sql` excluded `offer-c`. Formal eligibility, purchase approval, enrollment permission, and educational quality sit outside the available evidence.

- Within declared budget
- Within weekly study availability
- Matches declared prerequisite skills

The Academy extends its application with validation and orchestration and owns the enriched repository contract and `catalog:read` permission. It reuses shared `authorizeTenantAction` and the existing `recommendCourses` types and policy. The compatibility wrapper remains available, and the separate narrow catalog service supplies `CourseOffer` records with ID, tenant, and title. Enriched facts come from the new port. The policy filters on USD, budget, hours, and exact prerequisites and orders suitable offers by hours descending, price ascending, and offer ID ascending. [Shared authorization](../src/platform/identity/authorization.policy.ts), [compatibility wrapper](../src/identity/authorization.policy.ts), [recommendation policy](../src/applications/academy/recommendations/recommendation.policy.ts), [narrow catalog-read service](../src/applications/academy/catalog/catalog-read.service.ts), [ADR-0001](adr/0001-evidence-driven-platform-extraction.md)

The accepted implementation was limited to four new files. The Day 3 baseline was `172c16e8963db25955947dbc93dd820e8452e39d` on `main`, with tree `c61c737ccb9a0a31e65ff25111a01c640a2b5f93`. At the UE-003-A handoff all 21 baseline file hashes matched and the four new paths were untracked.

| Source or test path | Accepted SHA-256 |
| --- | --- |
| [src/applications/academy/recommendations/recommendation.validation.ts](../src/applications/academy/recommendations/recommendation.validation.ts) | `3a75bdc62fcdca05869e2b59d84bc70a33bf3d29a52d323a20b1a54e6f5715b7` |
| [src/applications/academy/recommendations/recommendation.service.ts](../src/applications/academy/recommendations/recommendation.service.ts) | `426ef4a8dcdf0f0916f5ca4f1b4ee8d0457abe1b0519add51aef913876b2cd31` |
| [tests/recommendation.validation.test.ts](../tests/recommendation.validation.test.ts) | `4a106f67ab7cd3850d7b68e985e89e76d2cccefca32fcfa395e38fdd4a81c2af` |
| [tests/recommendation.service.test.ts](../tests/recommendation.service.test.ts) | `1eb8aeb2510c6ff2e7c95e22ea4a3ea8fc37656a4d6169c6dd1820d6aa91ec46` |

### Application contracts and dependencies

The validator exports `ValidationResult<T>`, `validateRecommendationRequest()`, and `validateRecommendationCandidates()`. `isPlainRecord()` checks for an ordinary or null prototype and uses `Reflect.ownKeys()` to count all own fields. `ownDataValue()` inspects property descriptors and rejects inherited fields and ordinary getters without invoking them. `isIntegerInRange()` and `isIdentifier()` narrow runtime types. `copySkills()` checks dense arrays and uses a `Set` to detect duplicates. `readCandidate()` checks authorized tenant equality and projects each accepted record explicitly. Projection and skill copies preserve the input objects and arrays.

| Input | Implemented contract |
| --- | --- |
| Learner request | Exactly three own data fields, `budgetCents`, `weeklyHours`, and `knownSkills`. Budget is a safe integer from 0 to 100,000,000 cents. Weekly hours are an integer from 1 to 168. |
| Skill arrays | Dense, with at most 32 unique identifiers. Each has 1–64 characters and uses lowercase ASCII alphanumeric segments separated by single hyphens. Values are checked as submitted. |
| Candidate collection | Dense array of plain records. Each has seven own data fields, `offerId`, `tenantId`, `title`, `priceCents`, `currency`, `weeklyStudyHours`, and `requiredSkills`. Offer IDs are unique. Any invalid record rejects the collection. |
| Candidate fields | Offer and tenant IDs are nonempty, at most 128 characters, and free of surrounding whitespace. The tenant must match exactly. Title is nonblank and at most 256 characters. Price is a safe integer from 0 to 100,000,000 cents. Currency has three uppercase ASCII letters. Study hours are an integer from 1 to 168. Prerequisites follow the same skill rules. EUR passes schema validation and is excluded by the USD policy. |

`AcademyRecommendationService` implements `AcademyRecommendationOperation` and returns `RecommendationServiceResult`. Its constructor receives a `RecommendationRepository`, whose `findActiveCandidatesByTenant()` returns `Promise<unknown>` at the validation boundary. The exports set `CANDIDATE_RETRIEVAL_LIMIT` to 1,001, `MAX_CANDIDATES` to 1,000, and `MAX_RECOMMENDATIONS` to ten.

```text
AcademyRecommendationService
  ├── validateRecommendationRequest()
  ├── shared authorizeTenantAction()
  ├── RecommendationRepository port
  │     └── synthetic repository in tests
  ├── validateRecommendationCandidates()
  └── existing recommendCourses()

Planned HTTP boundary and trusted authentication
  → locally verified AcademyRecommendationService
    → planned authoritative PostgreSQL adapter
```

The operation validates the request, calls `authorizeTenantAction(actor, requestedTenantId, "catalog:read")`, then captures the authorized tenant before awaiting one retrieval. The retrieval-only catch maps throws and rejections to a sanitized failure. The service checks array shape and overflow before validating candidates, invokes `recommendCourses()`, and slices the ranked result.

| Condition | Decision |
| --- | --- |
| Invalid request | `INVALID_REQUEST` |
| Missing actor context | `UNAUTHENTICATED` |
| Wrong tenant or missing permission | `FORBIDDEN` |
| Retrieval throws or rejects | `CATALOG_UNAVAILABLE` |
| Non-array result or invalid candidate collection | `INVALID_CATALOG_DATA` |
| More than 1,000 candidates | `CANDIDATE_OVERFLOW` |
| Valid authorized operation, including empty results | `ALLOW` |

Failures carry an empty recommendations array and their decision identifies the failure. HTTP response mapping remains future integration work.

### Local implementation evidence

The workstation ran Darwin arm64, Node.js 24.22.0 with native TypeScript stripping, TypeScript 5.9.3, and `@types/node` 24.9.2. The results below are from the UE-003-A implementation record. Durations come from the Node test runner.

| Gate | Observed result | Duration | Exit |
| --- | --- | ---: | ---: |
| Fresh baseline before implementation | 22 passed | 94.584166 ms | 0 |
| Validator RED | V01 failed with `ERR_ASSERTION` using `deepStrictEqual` | 79.360959 ms | 1 |
| Validator GREEN | 46 passed | 165.759333 ms | 0 |
| Validator strict verification | Ten files, zero diagnostics, zero emitted files | — | 0 |
| Service RED | S01 failed with `ERR_ASSERTION` using `deepStrictEqual` | 87.825666 ms | 1 |
| Service GREEN | 62 passed | 129.97075 ms | 0 |
| Final regression after source review | 62 passed | 159.774584 ms | 0 |
| Final strict verification | Twelve files, zero diagnostics, zero emitted files | — | 0 |

All passing test runs had zero failures, skips, and cancellations. V01 expected `{ valid: true, value: { budgetCents: 30000, weeklyHours: 6, knownSkills: ["python"] } }`. The rejecting stub returned `{ valid: false }`. S01 expected recommendation IDs `["offer-a", "offer-b"]`. The empty service stub returned `[]`, and S01 reached the result assertion before its repository call check.

The baseline command is recorded in the Day 3 closeout above. Validator GREEN ran the four baseline suites plus the validator suite. Its strict check used the twelve-file command below with the service implementation and service test paths omitted.

```sh
node --test --test-name-pattern="V01" tests/recommendation.validation.test.ts

node --test \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts

node --test --test-name-pattern="S01" tests/recommendation.service.test.ts

node --test \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts \
  tests/recommendation.service.test.ts

/opt/homebrew/bin/tsc --noEmit --strict --target ES2022 \
  --module preserve --moduleResolution bundler --verbatimModuleSyntax \
  --erasableSyntaxOnly --allowImportingTsExtensions \
  --types node --typeRoots /opt/homebrew/lib/node_modules/ts-node/node_modules/@types \
  src/platform/identity/authorization.policy.ts \
  src/identity/authorization.policy.ts \
  src/applications/academy/catalog/catalog-read.service.ts \
  src/applications/academy/recommendations/recommendation.policy.ts \
  src/applications/academy/recommendations/recommendation.validation.ts \
  src/applications/academy/recommendations/recommendation.service.ts \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts \
  tests/recommendation.service.test.ts
```

The final inventory comprised four original authorization tests, five shared authorization tests, five catalog-read tests, eight policy tests, 24 validator tests, and 16 service tests. Each test below passed in the final regression.

| Validation test | Observed coverage |
| --- | --- |
| V01 | Daniel's request and copied skills |
| V02 | Inclusive request boundaries, empty and maximum skill sets, and null-prototype records |
| V03 | Invalid request shapes, inherited fields, and accessors |
| V04 | Invalid budgets |
| V05 | Invalid weekly hours |
| V06 | Non-array skill collections |
| V07 | More than 32 skills |
| V08 | Invalid skill identifiers |
| V09 | Duplicate skills |
| V10 | Sparse and accessor-based skill arrays |
| V11 | Explicit candidate projection and frozen input preservation |
| V12 | Empty catalogs, inclusive candidate field boundaries, and EUR |
| V13 | Non-array, sparse, and accessor-based collections |
| V14 | Invalid candidate shapes, extra fields, and accessors |
| V15 | Each missing required candidate field |
| V16 | Invalid offer IDs |
| V17 | Invalid and out-of-scope tenant IDs |
| V18 | Invalid titles |
| V19 | Invalid prices |
| V20 | Malformed currencies |
| V21 | Invalid study hours |
| V22 | Invalid prerequisite collections and identifiers |
| V23 | Duplicate prerequisites |
| V24 | Duplicate offer IDs |

| Service test | Observed coverage |
| --- | --- |
| S01 | Daniel's two ranked offers, facts, and three fixed reasons |
| S02 | Missing trusted actor |
| S03 | Missing actor ID or tenant |
| S04 | Cross-tenant request |
| S05 | Missing catalog-read permission |
| S06 | Invalid input takes precedence over missing actor |
| S07 | Rejected promise and synchronous repository failure |
| S08 | Non-array repository response |
| S09 | Mixed-tenant catalog rejected in full |
| S10 | Malformed catalog rejected in full |
| S11 | Duplicate offer IDs |
| S12 | 1,000 valid records and ten deterministic results |
| S13 | Accessor-based fixtures of 1,001 and 1,200 records returned `CANDIDATE_OVERFLOW` |
| S14 | Stable ranking across retrieval orders and EUR exclusion |
| S15 | Ten highest-ranked results from fifteen suitable offers |
| S16 | Successful empty catalog and no-suitable-offer cases |

S06 paired invalid input with absent actor context. Every authorized fixture asserted one repository call with `["academy-a", 1001]`, and S02–S06 asserted zero calls. S13 checks the overflow decision and empty recommendations. Source inspection establishes that overflow checking precedes candidate validation, since descriptor inspection itself can occur without invoking a getter.

### Security review and residual risks

- **Source inspection.** Request validation runs before authorization. The shared policy checks trusted actor context and the requested tenant with the Academy-owned permission. The service captures `actor.tenantId` before awaiting one repository call with limit 1,001. The 1,001st record signals overflow. A response above 1,000 is rejected before candidate validation or ranking.
- **Source inspection.** The service checks all candidate records for schema, exact tenant labels, and unique offer IDs before it invokes the policy. It compares bounded safe-integer cents and rejects sparse arrays, duplicate skills, and unsupported record accessors. The validators copy the arrays and project explicit fields. Plain data is the supported boundary. Arbitrary in-process proxies fall outside it.
- **Observed in tests.** Repository failures returned `CATALOG_UNAVAILABLE` with empty recommendations and no internal error details. Bad data and overflow returned their specific failure decisions without partial results. Valid empty results returned `ALLOW`.
- **Authentication and storage.** A future authenticated entry point must establish the trusted actor. The service validates tenant labels in returned data. Database-level tenant isolation, active-record selection, and authoritative factual correctness require a real adapter and storage-level evidence.
- **Adapter deadlines and bounds.** The service awaits the adapter and supplies a retrieval limit. Deadlines, cancellation, and source-enforced retrieval limits remain open. The adapter can allocate an oversized response before the service rejects it. Request body-size enforcement belongs to the future transport. Query cost, external resource use, production observability, incident recovery, and reliability remain unverified.
- **Standalone validation and oversized objects.** The exported candidate validator walks its entire input collection if every record is valid. The 1,000 bound is enforced by the service before the validator runs. Both record validators use `Reflect.ownKeys()`, which enumerates and materializes all own keys before rejecting excess fields. Oversized objects can incur time and temporary allocation before rejection. Ordinary accessor checks apply to plain data. System-wide CPU, memory, and network bounds and isolation from arbitrary in-process code require controls outside these checks.

The guided source review found no material defect requiring immediate correction within the accepted plain-data and trusted-actor boundary.

### Application-side costs

Let `K` be declared learner skills, `P` actor permissions, `N` candidate records, `R` the maximum prerequisites per record, `M` suitable candidates, `S` total projected recommendation size before truncation, and `W` implementation-dependent sorting workspace. With bounded field lengths, schema-sized records, ordinary hashing, and comparison sorting, application-side time is `O(K + P + N(1 + R) + M log M + S)`. The operation copies validated learner skills, scans permissions, and validates candidates and prerequisites. The policy builds a skill set, filters candidates, sorts suitable records, and projects all suitable records and their prerequisite arrays before the service slices up to ten references. Rejecting oversized records can add work proportional to their own key counts.

Conservative additional memory for schema-sized inputs is `O(K + N(1 + R) + M + S + W)`. This includes the validated request, skill membership and duplicate sets, `O(N)` candidate IDs, `O(N(1 + R))` validated candidates and copied prerequisites, `O(M)` suitable references, and `O(S)` output projections and copied prerequisites. The original response is separate and can coexist with the validated copies and projections. Peak live memory is the storage held at once. Cumulative allocations also count short-lived descriptors, key arrays, and sets. The output cap limits returned record count, while all `M` suitable records undergo intermediate ranking and projection. A bounded top-ten ranking structure is a future optimization option. Repository execution, transport parsing, external calls, and serialized byte sizes are separate costs. Node test-run durations provide no request-latency or production-capacity evidence.

### Timing and evidence boundaries

UE-003-A reported **181 seconds** from the preflight timestamp at 14:20:34 to final preservation at 14:23:35 on December 12, 2026, Panama time. The interval excluded the initial attachment read and the final write-up. It is a partial coding-agent execution interval and does not measure total Day 4 engineering or learning time. [Flexible timing governance](../AGENTS.md#start-and-authorization)

### Shadow Carlos guided engineering defense

| Audience | Prepared explanation |
| --- | --- |
| Technical interviewer | I compose shared authorization and deterministic suitability in an Academy-owned service. I validate unknown input and authorize before protected retrieval, then verify candidate integrity and apply the workload and output bounds. |
| Customer | We establish which offers Daniel can access and recommend courses that fit his declared budget, schedule, and skills. A valid empty result and an unavailable catalog have distinct outcomes. |
| Executive | This increment extends verified components. The next investment is evidence for actual authentication, authoritative data integration, and operational readiness. |
| Senior and Staff Engineer | I keep permission selection and suitability in the Academy and shared authorization independent of it. Rejecting oversized or invalid catalogs protects ranking integrity. Application tests establish local behavior. Database isolation, production reliability, and reuse across domains each require direct evidence. |
| Forward Deployed Engineer | For a Retail advisor, I would reuse shared authorization, adapt boundary validation, extend a Retail-owned repository contract, and keep Retail suitability policy separate. Actual Retail transfer remains unverified. |

The in-process deterministic design fits explicit suitability rules. LLM-assisted discovery and explanation remain options with evaluation and authority safeguards. A separate recommendation service requires a justified operational boundary and adds network and failure costs.

| Guided incident scenario | Current behavior and customer consequence | Proposed investigation and verification owner |
| --- | --- | --- |
| Mixed-tenant response | `INVALID_CATALOG_DATA` withholds all recommendations. | The adapter owner traces tenant provenance and queries. The database owner verifies storage isolation. |
| Candidate overflow | `CANDIDATE_OVERFLOW` withholds a ranking that could otherwise omit a suitable offer. | The adapter owner checks the source limit and records returned. The Academy owner reviews expected catalog volume and verifies boundary cases. |
| Repository outage | A throw or rejection returns `CATALOG_UNAVAILABLE`, so the customer receives an unavailable outcome. | The adapter owner investigates storage connectivity and verifies failure classification. |
| Nonresponding repository | The await can remain pending and the customer can be left waiting. | The adapter owner designs and tests a source deadline and cancellation. The entry-point owner verifies a bounded customer response. |

In guided reviews, listen to the concern, agree on the objective, explain the technical distinction, and offer an evidence-based decision with clear trade-offs and accurate claims. Keep depth, ownership, and evidence status separate. All ten guided checkpoints are complete. Guided explanation, guided design, coding-agent implementation, and automated verification are recorded evidence. Independent human implementation, debugging, mathematical defense, teaching, changed-case transfer, and retention remain unassessed. Independent benchmarks belong to the approved Weeks 3–4 plan. [Shadow Carlos knowledge transfer](adr/0001-evidence-driven-platform-extraction.md#shadow-carlos-knowledge-transfer)

Day 4 supplies partial evidence for AC-01, AC-02, AC-03, A3-AC06, and A3-AC08. All 42 canonical criteria remain **PLANNED**. A3-AC15 requires actual Retail transfer. A3-AC16 requires documentation accuracy and publication reconciliation. Extraction equivalence, CI, and production operation also remain unverified. Evidence-Driven Platform Extraction is the project's internal approach. It retains the modular monolith default, domain-owned permissions and policy, shared platform independence, deterministic backend authority, and cross-domain transfer evidence before reuse claims. [Acceptance criteria](acceptance-criteria.md), [ADR-0001](adr/0001-evidence-driven-platform-extraction.md)

### Day 5 readiness at the Day 4 closeout

At the Day 4 closeout, Day 5 was ready for discovery and design only. Daniel has suitable recommendations and wants to know whether he is formally eligible and can purchase a selected course. Discovery covers eligibility rules, authoritative pricing, required approvals, verified simulated purchase, and the prerequisites and handoff for durable enrollment. Reconcile the exact scope with the approved roadmap and define ownership, failure paths, and verification obligations before proposing a bounded increment. Implementation and publication each require separate authorization.


## Day 5 — Academy Business Prerequisite Verification

Carlos accepted the locally verified UE-004-A engineering checkpoint and all ten guided learning nuggets with evidence caveats. Day 5 administrative closure follows the controlled GitHub release and a separately authorized consolidated Confluence archive verification. This evidence ledger records the local checkpoint.

### Day 5 nugget record

| Nugget | Accepted guided learning checkpoint |
| --- | --- |
| 01 | Business discovery: distinguish suitability from authoritative transaction prerequisites. |
| 02 | Formal eligibility: establish trusted evidence, explicit decisions and unresolved policy assumptions. |
| 03 | Authoritative pricing: identify applicable quote, money representation and customer agreement. |
| 04 | Approval and purchase evidence: distinguish intention, consent, authorization, verified success and uncertainty. |
| 05 | Domain contracts and ownership: trace field origin, content, purpose, authority, operation and downstream use. |
| 06 | Service orchestration and alternatives: compare modular deterministic coordination, distributed services and AI-directed orchestration. |
| 07 | TDD and bounded implementation proposal: define the reference rules, tests, scope and verification gates. |
| 08 | Actual UE-004-A implementation and source review: inspect validators, service, tests, context snapshots, security and mathematical costs. |
| 09 | Senior, Staff and FDE defense: connect actual source to engineering judgment, simulated incidents, executive communication, customer discovery and changed-domain transfer. |
| 10 | Completeness, evidence and controlled closeout: reconcile actual evidence, preserve amendments and plan separately authorized publication. |

### Accepted scope and Daniel's synthetic transaction

Daniel has a declared $300 USD budget, six weekly study hours and Python skills. Day 4 ranked `offer-a` (AI Backend Foundations) ahead of `offer-b` (Python API Engineering). Suitability establishes which options fit his profile. Formal eligibility, the applicable price, recorded consent, approval and purchase evidence each have their own authority. The trusted internal actor is `daniel` from `academy-a`. His request selects these three identifiers:

```json
{
  "offerId": "offer-a",
  "quoteId": "quote-v1",
  "purchaseId": "purchase-001"
}
```

| Authority | Canonical synthetic evidence |
| --- | --- |
| Eligibility | `ELIGIBLE` under `eligibility-v1` |
| Pricing | Applicable `quote-v1` for 30,000 USD cents |
| Consent | Recorded agreement to the same quote, amount and currency |
| Approval | `SATISFIED` under `approval-v1`, reference `approval-001` |
| Purchase | `purchase-001` with matching `SUCCEEDED` evidence |

The journey proceeds from authorized recommendations through eligibility, pricing, consent, approval and verified simulated purchase, then durable admission, provider execution, reconciliation, verified access and audit. The recommendation and prerequisite-verification components have local synthetic evidence. Future admission independently enforces authorization, evidence validity and atomic business invariants. The projection conveys prerequisite facts at verification time. Real receipts, attestations, reusable authorization and provider access require their own mechanisms.

### Contracts, dependencies and ownership

The Academy component uses plain TypeScript and Node's native type stripping. It reuses `TrustedActor` and `authorizeTenantAction()` with the Academy-owned `purchase:verify` permission. `AcademyPurchaseVerificationService` takes `PurchaseVerificationAuthorities` by constructor injection. The port methods `findEligibility`, `resolveApplicablePrice`, `findConsent`, `findApproval` and `findPurchase` each return `Promise<unknown>`.

| Runtime record | Exact own enumerable data fields |
| --- | ---: |
| `PurchaseVerificationRequest` | 3 |
| `EligibilityEvidence` | 5 |
| `PricingEvidence` | 5 |
| `ConsentEvidence` | 6 |
| `ApprovalEvidence` | 7 |
| `PurchaseEvidence` | 8 |

Purchase evidence requires `tenantId`, `learnerId`, `offerId`, `purchaseId`, `quoteId`, `amountCents`, `currency` and `outcome`. The validators accept ordinary and null-prototype records. They check the exact own-key count and require each expected key as an own enumerable data property. They reject inherited fields, ordinary accessors without invoking getters, unsupported prototypes, symbol extras, hidden fields and additional keys. Identifiers use 1–128 UTF-16 code units without surrounding whitespace. Amounts must be safe integers from 0 through 100,000,000 cents inclusive. The fixture contract accepts literal `USD` and exact decision literals. Valid data is projected into fresh records. TypeScript `readonly` is a compile-time constraint. Arbitrary executable objects and Proxy reflection traps remain outside the supported boundary.

| Disposition | Day 5 decision |
| --- | --- |
| REUSE | Shared trusted actor and tenant authorization |
| ADAPT | Descriptor-based validation, result unions, dependency injection and fail-early sequencing |
| EXTEND | Academy-owned prerequisite-verification contracts and coordination |
| KEEP SEPARATE | Suitability, eligibility, applicable pricing, consent, approval, purchase verification and future admission |
| OMIT | Speculative platform abstractions, unnecessary microservices, AI financial authority, live payment and entitlement execution |

ADR-0001 remains accepted. Business permissions, entities and orchestration stay within the Academy module. Logical authority boundaries do not require separate physical services. The designed target remains a TypeScript/NestJS modular monolith with PostgreSQL and deterministic adapters. Real adapters, HTTP integration and demonstrated Retail transfer remain future evidence. Historical capability 2, **Eligibility, price, payment evidence, approval**, is `IMPLEMENT`, priority `A`, ownership `OWN`, with partial synthetic implementation evidence. Target depth, ownership and demonstrated proficiency are separate. The historical register retains 32 groups (13 IMPLEMENT, 5 DESIGN, 12 PRACTICE, 2 DEFER), twelve effective Addendum 3 amendments, thirteen roadmap groups A3-01–A3-13 and eleven candidate applications. Conditional and deferred boundaries remain governed by those records. [ADR-0001](adr/0001-evidence-driven-platform-extraction.md), [Capability register](capability-register.md)

### Verified source inventory

| File | SHA-256 | Bytes | Lines |
| --- | --- | ---: | ---: |
| [Purchase verification validator](../src/applications/academy/purchases/purchase-verification.validation.ts) | `b8ff3f511fbe40aa9a1a7704a126b4a3b8fa7661e077cadac5712d57c417d104` | 6,998 | 190 |
| [Purchase verification service](../src/applications/academy/purchases/purchase-verification.service.ts) | `5bf2d5f28797729542154415521e71a081bb22fa368e14653652c0705f0f71dd` | 7,483 | 215 |
| [Validation tests](../tests/purchase-verification.validation.test.ts) | `1454a36e7381ab453bc9159fe19df81703e734eabab3f3b37d7d43a3f1d3fe16` | 7,451 | 176 |
| [Service tests](../tests/purchase-verification.service.test.ts) | `7d8ee5f3a1cde86b524844dd177a3f13e2c2723b5d4083edfe2559933ee69cf4` | 16,500 | 361 |
| **Total** | | **38,432** | **942** |

The local increment added 405 implementation lines and 537 test lines with zero new dependencies.

### Observed decision behavior

The service validates the request before checking authorization. It captures canonical scalar values before the first await and gives each adapter a distinct context copy. It checks eligibility, resolves applicable pricing, compares consent to the requested and applicable quote and the authoritative amount and currency, verifies approval and checks exact simulated purchase evidence. The happy path reads each authority once. Each failed gate stops later calls and returns null prerequisites.

| Boundary | Failure decisions |
| --- | --- |
| Request and authorization | `INVALID_REQUEST`, `UNAUTHENTICATED`, `FORBIDDEN` |
| Eligibility | `INELIGIBLE`, `ELIGIBILITY_UNDETERMINED`, `INVALID_ELIGIBILITY_EVIDENCE` |
| Pricing | `PRICING_UNDETERMINED`, `INVALID_PRICING_EVIDENCE` |
| Consent | `CONSENT_NOT_ESTABLISHED`, `CONSENT_MISMATCH`, `INVALID_CONSENT_EVIDENCE` |
| Approval | `APPROVAL_REQUIRED`, `APPROVAL_DENIED`, `APPROVAL_UNDETERMINED`, `INVALID_APPROVAL_EVIDENCE` |
| Purchase | `PURCHASE_NOT_VERIFIED`, `RECONCILIATION_REQUIRED`, `INVALID_PURCHASE_EVIDENCE` |

A valid matching `FAILED` purchase returns `PURCHASE_NOT_VERIFIED`. A valid matching `UNKNOWN` outcome, missing purchase evidence or unavailable purchase dependency yields `RECONCILIATION_REQUIRED`. This decision identifies work for a future reconciliation boundary. No retry or reconciliation runs inside this component, and the tested reference behavior issues no payment or enrollment commands.

The canonical fixture returned a fresh ten-field prerequisites projection:

```json
{
  "decision": "VERIFIED_PREREQUISITES",
  "prerequisites": {
    "tenantId": "academy-a",
    "learnerId": "daniel",
    "offerId": "offer-a",
    "quoteId": "quote-v1",
    "purchaseId": "purchase-001",
    "amountCents": 30000,
    "currency": "USD",
    "eligibilityPolicyVersion": "eligibility-v1",
    "approvalPolicyVersion": "approval-v1",
    "approvalRef": "approval-001"
  }
}
```

### Historical TDD and strict verification

These are UE-004-A implementation runs on Darwin arm64 with Node.js 24.22.0 native TypeScript stripping, TypeScript 5.9.3 and `@types/node` 24.9.2. Node durations and process wall times describe the local commands.

| Gate | Node runner duration | Process wall time | Exit | Observed result |
| --- | ---: | ---: | ---: | --- |
| A — Six baseline suites | 121.869125 ms | 0.16 s | 0 | 62 pass, 0 fail |
| B — BV01 intentional RED | 75.441333 ms | 0.11 s | 1 | Meaningful assertion failure |
| C — Initial seven suites | 153.390875 ms | 0.19 s | 1 | 69 pass, BV08 failed |
| C — Initial strict fourteen | — | 1.13 s | 2 | TS7022 at BV08 boundary |
| C — Corrected seven suites | 160.725041 ms | 0.20 s | 0 | 70 pass, 0 fail |
| C — Corrected strict fourteen | — | 1.12 s | 0 | Zero diagnostics, no emit |
| D — BS01 intentional RED | 77.935042 ms | 0.11 s | 1 | Meaningful assertion failure |
| E — First eight suites | 162.1165 ms | 0.20 s | 0 | 98 pass, 0 fail |
| F — First strict sixteen | — | 1.14 s | 2 | TS2322 at BS27 fixture |
| E/G — After fixture repair | 166.10575 ms | 0.20 s | 0 | 98 pass, 0 fail |
| F/G — Strict after repair | — | 1.13 s | 0 | Zero diagnostics, no emit |
| G — Final source-review regression | 170.444334 ms | 0.21 s | 0 | 98 pass, 0 fail |
| G — Final strict sixteen | — | 1.16 s | 0 | Zero diagnostics, no emit |

The final 98 top-level tests passed with zero failures, cancellations, skips or todo entries. BV01 intentionally expected a valid canonical request projection and observed `{ valid: false }`. BS01 intentionally expected the full successful prerequisites and observed `{ decision: "ELIGIBILITY_UNDETERMINED", prerequisites: null }`. Both reached business assertions. The first BV08 regression identified a specification inconsistency. TS7022 and TS2322 were compiler diagnostics on test fixtures.

### Workstation verification commands

The commands ran from the repository root with `/usr/bin/time -p`. The Day 4 six-suite inventory above is Gate A. Gate C added the new validation suite to those six and used the final strict command with the new purchase service and service-test paths omitted. Gate D and the final commands follow. Paths to the compiler and type library describe the installed workstation toolchain. Clean-checkout setup and CI reproduction remain separate evidence.

```sh
node --test --test-name-pattern="BV01" tests/purchase-verification.validation.test.ts

node --test \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts \
  tests/recommendation.service.test.ts \
  tests/purchase-verification.validation.test.ts

node --test --test-name-pattern="BS01" tests/purchase-verification.service.test.ts

node --test \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts \
  tests/recommendation.service.test.ts \
  tests/purchase-verification.validation.test.ts \
  tests/purchase-verification.service.test.ts

/opt/homebrew/bin/tsc \
  --noEmit \
  --strict \
  --target ES2022 \
  --module preserve \
  --moduleResolution bundler \
  --verbatimModuleSyntax \
  --erasableSyntaxOnly \
  --allowImportingTsExtensions \
  --types node \
  --typeRoots /opt/homebrew/lib/node_modules/ts-node/node_modules/@types \
  src/platform/identity/authorization.policy.ts \
  src/identity/authorization.policy.ts \
  src/applications/academy/catalog/catalog-read.service.ts \
  src/applications/academy/recommendations/recommendation.policy.ts \
  src/applications/academy/recommendations/recommendation.validation.ts \
  src/applications/academy/recommendations/recommendation.service.ts \
  tests/authorization.policy.test.ts \
  tests/tenant-authorization.policy.test.ts \
  tests/catalog-read.service.test.ts \
  tests/recommendation.policy.test.ts \
  tests/recommendation.validation.test.ts \
  tests/recommendation.service.test.ts \
  src/applications/academy/purchases/purchase-verification.validation.ts \
  src/applications/academy/purchases/purchase-verification.service.ts \
  tests/purchase-verification.validation.test.ts \
  tests/purchase-verification.service.test.ts
```

### Regression inventory

The 62 existing tests cover original authorization (4), shared authorization (5), catalog reads (5), deterministic recommendations (8), Day 4 validation (24) and Day 4 service behavior (16). The eight new validator tests and twenty-eight new service tests each run at the top level.

| ID | Observed coverage |
| --- | --- |
| BV01 | Canonical request, fresh projection, supported null-prototype record and input preservation |
| BV02 | Invalid non-record shapes, class instances and unsupported prototypes |
| BV03 | Every missing required request field |
| BV04 | Extra client-supplied authority fields |
| BV05 | Identifier types, whitespace and UTF-16 bounds |
| BV06 | Inherited fields and accessors; zero ordinary getter invocations |
| BV07 | Symbol and hidden fields, including hidden required fields |
| BV08 | Request snapshot and all five authority schemas, exact projections, eight-field purchase contract, missing/extra/renamed fields, malformed values, money bounds and zero ordinary getter invocations |

| ID | Observed coverage |
| --- | --- |
| BS01 | Daniel's exact successful result through five ordered authorized reads |
| BS02 | Missing actor; zero protected reads |
| BS03 | Empty actor identity or tenant; zero reads |
| BS04 | Cross-tenant request; zero reads |
| BS05 | Missing purchase:verify permission; zero reads |
| BS06 | Malformed request takes precedence over missing actor; zero reads |
| BS07 | Matching negative eligibility; one read |
| BS08 | Null, unresolved, throwing and rejected eligibility; one read |
| BS09 | Wrong eligibility scope rejected before interpreting its decision; one read |
| BS10 | Malformed eligibility evidence; one read |
| BS11 | Applicable quote changes to 35,000 cents while consent remains at 30,000; three reads |
| BS12 | Older quote remains applicable according to the synthetic authority; five reads and success |
| BS13 | Invalid or mismatched pricing evidence; two reads |
| BS14 | Missing consent; three reads |
| BS15 | Consent association and amount mismatches, malformed fields, and requested/applicable quote disagreement; three reads |
| BS16 | Required, denied, unresolved and absent approval; four reads |
| BS17 | Malformed or wrongly scoped approval; four reads |
| BS18 | Pricing, consent and approval dependency failures sanitized; respective two-, three- and four-read prefixes |
| BS19 | Valid matching FAILED purchase; five reads and PURCHASE_NOT_VERIFIED |
| BS20 | Valid matching UNKNOWN purchase; five reads, one purchase lookup, RECONCILIATION_REQUIRED |
| BS21 | Missing or unavailable purchase evidence; five reads and RECONCILIATION_REQUIRED |
| BS22 | Cross-tenant purchase rejected for every valid outcome; five reads |
| BS23 | Independently mismatched learner, offer, quote and purchase ID; five reads |
| BS24 | Successful status with incorrect amount or unsupported currency; five reads and invalid evidence |
| BS25 | Malformed purchase evidence, including accessors; five reads, zero ordinary getter calls |
| BS26 | Two repeated matching verifications, two complete five-read sequences, zero recorded payment/enrollment commands |
| BS27 | Same purchase reference with changed amount or quote against current authoritative facts; success followed by rejection |
| BS28 | Controlled asynchronous mutation of original request, actor, permission collection and adapter contexts; original canonical values retained and five distinct context objects |

BS26 observes two complete read sequences and no recorded write commands. BS27 checks consistency against current facts for each invocation. Durable deduplication and historical conflict detection across coordinated authority changes still require independent evidence. BS28 establishes a local snapshot and copy invariant under controlled mutation. Database transactions, real permission revocation and arbitrary malicious adapters are beyond that fixture.

### Controlled amendments

1. **Amendment 01.** Five pre-existing ignored runtime artifacts triggered a preflight stop. Read-only inspection and separate fingerprinting permitted their preservation. Their execution, provenance and external behavior were outside the verified operation.
2. **Amendment 02.** The generated specification included an extra hexadecimal character in the expected `harness/productionization.md` digest. The approved blob and working tree matched the corrected digest. The protected file stayed unchanged.
3. **Amendment 03.** The generated prose counted seven purchase fields, while the TypeScript contract and canonical fixture required eight. The validator was reconciled to eight fields. An explicit `Record<string, unknown>` annotation fixed the BV08 inference diagnostic. The subsequent BS27 repair declared `let current: unknown = records.purchase;` to match the raw adapter boundary. Neither repair reduced coverage.

Validate expected artifact formats before comparisons. Reconcile declared interfaces, inherited fields, runtime checks and canonical fixtures. Keep dependency responses unknown until validated and record genuine specification or compiler failures separately from intentional RED runs.

### Security and operational limits

- Real authentication and trusted actor issuance, actual eligibility policy, authoritative price storage, quote validity and reservations, consent authenticity and durable capture, and real approval workflows remain open.
- Synthetic authorization tests establish application-level checks. Database tenant isolation requires database evidence. Narrow catches sanitize dependency failures. Read-shaped interfaces alone cannot exclude hidden side effects in arbitrary adapters.
- Deadlines, cancellation and source-enforced response limits remain absent. A never-settling dependency can leave verification pending. Hostile Proxies, reflection traps and arbitrary malicious adapters lie outside the supported plain-data boundary.
- Evidence can become stale before admission. Per-call consistency leaves persistent idempotency and exactly-once behavior unverified. Payment initiation, capture, refunds, provider reconciliation and enrollment execution remain future work.
- Clean-checkout reproduction, CI, deployment, production capacity and outcomes, actual customer transactions, commercial savings, adoption, employer endorsement, second-application reuse and extraction equivalence are unverified. Independent human mastery remains unassessed.

### Application-side costs

Daniel's successful fixture validates one request and makes one authorization decision followed by five sequential authority reads. Six records have `3 + 5 + 5 + 6 + 7 + 8 = 34` fields (25 identifiers or references, three monetary fields, three currencies and three decisions or outcomes). Association checks total `3 + 2 + 7 + 4 + 7 = 23` for eligibility, pricing, consent, approval and purchase respectively. These are source-level counts.

For permission count `P`, fixed record shapes, bounded identifier lengths and the fixed sequence, local application time is `O(P + 1)` and additional application memory is `O(1)` within supported bounds. Oversized malformed objects add own-key enumeration and temporary memory. Input, adapter-response, transport and network allocations are separate. Cumulative record construction does not measure peak live heap. Earlier objects can remain reachable, including the previous raw response during a subsequent await. Sequential dependency waits add. Local timings establish neither deployed latency nor safe throughput, capacity, sizing or cost. Workload and business-value exercises remain hypothetical.

### Timing and preservation

| Historical interval on December 13, 2026, Panama UTC−05:00 | Recorded duration |
| --- | --- |
| Initial blocked preflight | Unrecorded |
| Amendment 01, 11:46:30–11:46:55 | 25 seconds |
| Amendment 02, 11:48:24–11:50:19 | Approximately 115 seconds |
| Amendment 03, 11:51:33.738564–11:55:18.066329 | 224.328 seconds |
| Recorded nonoverlapping subtotal | Approximately 364 seconds, or 6 minutes 4 seconds |

The last interval covers partial-state preflight, contract correction, implementation, tests, review and final preservation. Initial attachment reads, between-turn time and final handoff assembly were excluded. This is partial coding-agent execution time. Human engineering and learning time and productivity were not measured. [Flexible timing rule](../AGENTS.md#start-and-authorization)

At the UE-004-A local checkpoint, the 25 tracked baseline files and five separately fingerprinted ignored runtime artifacts were preserved. The four new source/test files were regular, untracked files. The documentation-only reconciliation preserves those four source/test fingerprints and changes only README and this ledger.

### Senior, Staff and FDE guided defense

| Audience or challenge | Prepared reasoning |
| --- | --- |
| Technical interviewer | Explain how runtime descriptors validate unknown input and why a type assertion alone adds no evidence. |
| Security engineer | Trace trusted identity and authorization before protected reads. Ask what database evidence would establish isolation. |
| Senior engineer | Use scalar snapshots and distinct context copies to defend the supported asynchronous behavior. |
| Staff engineer | Explain the gap between verified inputs and a persisted obligation with cross-system atomicity and recovery. |
| Operations engineer | Seek authoritative evidence for unknown outcomes before considering a retry. |
| Architect | Prefer deterministic modular coordination for the explicit rules. Justify service extraction with operational need and failure equivalence. |
| FDE and customer discovery | Identify the workflow failure and scope the customer obligation before proposing AI. |
| Executive | Describe the uncertainty reduced by local verification and the evidence still needed for operational and business outcomes. |
| Changed-domain transfer | Reuse shared authorization, adapt validation and discover Retail pricing, stock, reservation and fulfillment policies independently. |

These were guided simulations, including incidents, customer and executive conversations, hypothetical economics and Retail transfer. They exercised coding, security, mathematical, architectural, operational, business, linguistic and adaptive reasoning. Assessment of all 36 dimensions or all 20 capabilities was outside this work. Listen to the stakeholder's concern, agree on a shared objective, explain evidence and trade-offs and preserve decision autonomy. Guided explanation, coding-agent implementation and automated verification are recorded separately from independent performance.

### Canonical criteria and remaining evidence

All 42 canonical criteria remain **PLANNED** (14 business, 16 developer experience and 12 AWS productionization). Day 5 observations are partial contributions. [Acceptance criteria](acceptance-criteria.md)

| Criterion | Bounded contribution |
| --- | --- |
| AC-03 | Application-level tenant and permission enforcement |
| AC-04 | Deterministic rejection of malformed or unauthorized authority assertions, with model integration outstanding |
| AC-05 | Business prerequisite verification |
| AC-08 | Rejection of invalid purchase prerequisites before future durable admission |
| A3-AC06 | Application and platform responsibility separation |
| A3-AC08 | Observed intentional RED assertions and passing GREEN runs |
| A3-AC13 | Synthetic authority ports, with real provider substitution unverified |

AC-06 and AC-07 still require durable duplicate and conflict evidence. AC-09–AC-11 still require provider reconciliation and recovery evidence. `RECONCILIATION_REQUIRED` is a result of local verification. The durable `RECONCILING` state is part of future workflow design.

### Next core checkpoint

The next intended boundary is discovery and design for PostgreSQL-backed durable enrollment admission. It requires independent authorization and applicable business facts, atomic durable obligation creation, scoped idempotency, canonical payload conflict handling, domain uniqueness across distinct keys and acknowledgment only after durable persistence. Worker and provider execution, reconciliation and recovery remain separate verification obligations. Each new increment requires its own scope and authorization.

## Day 6 — UE-005-A PostgreSQL enrollment admission

The owner approved the bounded local increment after UE-005-PF-001 on December 14, 2026. Implementation and verification used Day 5 HEAD `8b2c571bae72af3d319d475a79584819d2045515` plus the unstaged Day 6 changes. Daniel's `academy-a` purchase for `offer-a`, `quote-v1` and `purchase-001` now admits one `PENDING` obligation against synthetic PostgreSQL authorities. Academy owns the admission and operation-read policy. Existing Day 5 verification and its `purchase:verify` permission are reused directly. The HTTP contract is exercised through its in-process adapter. All 42 canonical criteria retain **PLANNED** status pending engineering review.

- [Admission service](../src/applications/academy/enrollments/enrollment-admission.service.ts) and [HTTP adapter](../src/applications/academy/enrollments/enrollment-admission.http.ts) enforce independent admission, replay and read permissions. Scope is trusted tenant, actor, action and idempotency key. Exact comparison of the three validated selectors is independent of property order. A unique constraint on tenant, learner and authoritative course offering protects the obligation across different keys and offer aliases.
- [PostgreSQL store](../src/applications/academy/enrollments/postgres/enrollment-admission.store.ts), [Day 5 authority adapters](../src/applications/academy/enrollments/postgres/purchase-authorities.ts) and [migration](../src/applications/academy/enrollments/postgres/migrations/001_enrollment_admission.sql) use one `READ COMMITTED` client. Acquire the scoped reservation, then a shared transaction advisory lock on the hash of `academy:enrollment-authority:` plus the tenant, then the obligation constraint. Cooperating writers acquire the exclusive lock before any mutation and advance the revision in the same transaction. Multi-tenant fixture writers acquire locks in tenant order. Lock, statement, driver query and transaction limits are 1.5, 3, 4 and 8 seconds respectively. The mapping and obligation commit together. A positive acknowledgment requires the `COMMIT` tag or a matching committed row observed on a fresh writable primary connection. An unresolved commit returns `503` without a Location.

**Environment and fixture.** Darwin arm64, Node `24.22.0`, npm `11.19.1`, Docker CLI `29.9.3`. Generated the lockfile with `npm install --package-lock-only --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org` before running `npm ci --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org`. Both exited `0`. Checked all 18 resolved packages for npm registry URLs, SHA-512 integrity, declared MIT, ISC or Apache-2.0 licensing, and absence of install scripts. Direct pins are `pg@8.23.1`, `@types/pg@8.23.1`, `@types/node@24.9.2` and `typescript@5.9.3`. The cached official `linux/arm64` PostgreSQL `17.12` image ran with `--pull=never` at `postgres@sha256:0d938e975177bef9f1f61f3f9dbcf2e0aa0a139568f66d3415ed8892eb97f6ac`. The disposable loopback database `ue005_891a2d` used separate owner, runtime and authority-writer connections and the [synthetic SQL fixture](../tests/fixtures/academy-enrollment.sql).

| Gate | Command | Observed evidence |
| --- | --- | --- |
| Environment attempt | `node --test --test-name-pattern='^EA01 ' tests/enrollment-admission.pg.integration.ts` | Exit `1`, sandbox denied loopback with `EPERM`. The authorized retry reached PostgreSQL. |
| RED | `node --test --test-name-pattern='^EA01 ' tests/enrollment-admission.pg.integration.ts` | Exit `1`, 1 failed. The scaffold returned `501` when the business assertion expected `202`. |
| Migration | `node --test --test-name-pattern='^EA00 ' tests/enrollment-admission.pg.integration.ts` | Exit `0`, 1 passed. Fresh transactional migration, named constraints, restricted grants, logged tables, `fsync` and synchronous commit verified on PostgreSQL `17.12`. |
| GREEN | `node --test --test-name-pattern='^EA01 ' tests/enrollment-admission.pg.integration.ts` | Exit `0`, 1 passed. A separate database session observed the exact committed operation, prerequisites, authority revision and mapping. |
| Regression | `node --test tests/*.test.ts` | Exit `0`, 98 passed, 0 failed or skipped. |
| Strict TypeScript | `npm exec --offline -- tsc --project tsconfig.json` | Final exit `0`. An intermediate exit `2` (`TS2554`) identified the RED test's old one-argument adapter call before the test was wired to the service. |
| Final PostgreSQL matrix | `node --test tests/enrollment-admission.pg.integration.ts` | Exit `0`, 17 passed, 0 failed or skipped. Final Node runner time was 2.197 seconds. |

The PostgreSQL commands used `ACADEMY_TEST_DATABASE_URL`, `ACADEMY_TEST_RUNTIME_URL` and `ACADEMY_TEST_WRITER_URL` with the same loopback host, port and `ue005_<run-id>` database. The initial RED scaffold required only the owner URL. To reproduce, precreate the disposable database with comment `ENGINEERGAME UE-005 disposable integration database` and set up `academy_admission_runtime` and `academy_authority_writer` as separate LOGIN roles. The suite guards its target, applies the migration as owner and resets fixtures under the authority locks. The [matrix](../tests/enrollment-admission.pg.integration.ts:194) proves both concurrent authority orderings, same-key and offering-uniqueness contention on distinct PostgreSQL backends, absence of acknowledgment before commit, rollback between writes, role and tenant denials, stale or unavailable facts, lost responses, fresh-primary reconciliation, an actual aborted `COMMIT` returning `ROLLBACK`, a terminated backend, and bounded lock contention. The acknowledgment-loss tests inject the client-side loss around a real PostgreSQL transaction.

**Limits and handoff.** This evidence covers one primary with synthetic, cooperating authority writers. Tenant isolation is enforced through application authorization and scoped storage queries and constraints. Database row-level security, live identity revocation, real receipts, external authority freshness, crash or failover durability and provider execution remain unverified. The recorded setup-through-cleanup interval was about nine minutes, including the sandbox retry and the extra lock-timeout case. All test clients closed. The named run-owned container and volume were removed and their absence verified. The existing Docker Desktop session and cached image were retained. Day 5 source, tests and pre-existing ignored runtime artifacts were preserved. The Day 6 working tree is ready for local engineering review.

### UE-D6-GH-001-A — final local verification

Verified on December 14, 2026 from Day 5 HEAD `8b2c571bae72af3d319d475a79584819d2045515` and the unstaged Day 6 candidate. The application and test source are identical to UE-005-A. The historical RED and GREEN results above remain the original evidence.

| Command | Exit | Fresh results | Wall time |
| --- | --- | --- | --- |
| `node --test tests/*.test.ts` | `0` | 98 passed, zero failures or skips | 0.22 s |
| `npm exec --offline -- tsc --project tsconfig.json` | `0` | Strict check passed with no diagnostics | 1.46 s |
| `node --test tests/enrollment-admission.pg.integration.ts` | `0` | 17 passed, zero failures or skips | 2.26 s |

The Node runner recorded 167.488 ms for the regressions and 2226.690417 ms for PostgreSQL integration. The fresh PostgreSQL `17.12` primary used a loopback-only port, a run-owned Docker volume, an empty Academy schema and separate runtime and writer logins without superuser, database-creation or role-creation permissions. The suite validated the database name and disposable marker before applying its destructive setup to this run only. The labeled container and volume were removed and their absence verified.

The existing install matched all 18 lockfile entries by package version, recorded SHA-512 integrity and npm registry URL. The lockfile SHA-256 was `39843289a9e923a637c43c024f316232fa6ebeb1c1399d43a2707074a4bd8bb1`. This run reused the installed dependencies and cached image. A clean dependency installation was outside this final review. Tracked and new candidate files passed Git whitespace checks.

A committed `PENDING` operation records the enrollment obligation. Course access requires downstream provider execution. The fixtures are synthetic, and the HTTP adapter runs in-process. Tenant isolation depends on application authorization and scoped SQL. The authority lock protocol requires cooperating writers, and the runtime role has schema-wide read grants. Crash and failover durability, database row-level security, live identity revocation and provider effects remain unverified. All 42 canonical criteria remain **PLANNED**.

**Learning checkpoint.** Guided discovery and selected actual-code stations are complete for persistence, data modeling, transactions, idempotency, concurrency, advisory locks, constraints and commit reconciliation. Complete synchronized full-file NEO stations remain outstanding for the admission service, HTTP adapter, PostgreSQL store, authority adapters, SQL migration, fixtures and integration tests. Independent mastery is pending assessment.

#### Reproduce the isolated PostgreSQL verification

1. Use Node `24.22.0`, the approved lockfile installation and the cached `linux/arm64` PostgreSQL `17.12` image. On an authorized fresh setup, `npm ci --ignore-scripts --no-audit --no-fund` restores the pinned dependency graph.
2. Choose a fresh `ue005_<alphanumeric-run-id>` for both the container and database, a unique named volume, and three temporary credentials. Start the cached image with `--pull=never --platform linux/arm64 --publish 127.0.0.1::5432`. Set `POSTGRES_DB` to the chosen database name, set `POSTGRES_PASSWORD` for its owner, and mount the volume at `/var/lib/postgresql/data`. Use `postgres@sha256:0d938e975177bef9f1f61f3f9dbcf2e0aa0a139568f66d3415ed8892eb97f6ac`. Use `docker port <container> 5432/tcp` to confirm the loopback host and assigned port.
3. In the fresh server, use `psql` as `postgres` to create LOGIN roles `academy_admission_runtime` and `academy_authority_writer`, each with its own temporary password and default non-admin privileges. Revoke `CONNECT, TEMPORARY` on the run database from `PUBLIC`, grant `CONNECT` to both roles, and set the database comment to `ENGINEERGAME UE-005 disposable integration database`. Confirm the Academy schema is absent before the first run.
4. Export `ACADEMY_TEST_DATABASE_URL`, `ACADEMY_TEST_RUNTIME_URL` and `ACADEMY_TEST_WRITER_URL` as `postgresql://` URLs for `postgres`, `academy_admission_runtime` and `academy_authority_writer` respectively. Use the same `127.0.0.1` port and run database in each URL. Run the three table commands from the repository root. The PostgreSQL suite applies the migration and resets synthetic fixtures. It drops and recreates the `academy` schema in the marked database.
5. After the suite closes its clients, stop and remove the named test container and remove its run-owned volume. Confirm that both are gone and clear the three local URL variables.

## Limits and community direction

Integrated application behavior, cross-domain code reuse, the retail transfer experiment, extraction equivalence, CI, independent agent compatibility, LocalStack functionality, AWS deployment, production performance, and measured adoption remain unverified. The locally verified reference scenario uses simulated purchase evidence and deterministic test adapters. The integrated core path remains planned. Live payments and production GPU deployment are deferred.

The intended direction is a public open-source prototype. The project is licensed under the Apache License 2.0. The Day 2 GitHub publication contained the documentation foundation. Day 3 engineering acceptance preceded administrative publication. The accepted Day 3 and Day 4 consolidated Confluence archives carry their evidence caveats. Day 5 archive work follows a separate authorization and verification process. Future managed cloud, premium capabilities, services, integrations, support, training, and partnerships are prospective. [Collaboration and licensing](../README.md#collaboration-licensing-and-contact)
