# Development roadmap

The **Day 2 documentation foundation** was published at `003d874f1e7bdbdf29cd2f829bf44c34f2ba2178`. Day 3 added locally verified Academy and shared authorization components. Day 4 locally verified the Academy's authorized enriched recommendation operation with synthetic repositories. The integrated Academy workflow, reproducible local provisioning, CI, and deployed infrastructure remain planned.

## Evidence today

| Area | Evidence |
| --- | --- |
| Engineering foundation | The initial publication contained twelve tracked files, comprising eleven engineering foundation files and the Apache-2.0 `LICENSE`. The foundation covers architecture, the capability register, acceptance criteria, shared agent instructions, project intake, and verification preflights. |
| Inherited baseline | Predecessor repositories passed 66 top-level tests and two P1 subtests covering focused concurrency, financial contracts, and recommendation behavior. Unified Platform integration and code reuse still need their own evidence. |
| Architecture | The design uses a modular monolith, PostgreSQL for authoritative records, deterministic business authority, durable enrollment admission, and reconciliation of uncertain provider effects. |
| Scope | 32 historical capability groups, twelve effective Addendum 3 amendments, and eleven candidate applications. All 42 acceptance criteria remain PLANNED. |
| Day 4 recommendation operation | 62 local tests passed and strict twelve-file TypeScript verification passed. The Academy service validates requests and catalog data, enforces authorized retrieval, and ranks suitable offers using the existing policy. |

The Day 2 engineering closeout was accepted separately from Confluence publication. Four primary nuggets were published and verified in Confluence. Nuggets 05–14 and the remaining sub-increments are outstanding.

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

Day 4 engineering and guided learning were accepted with evidence caveats. UE-003-A was verified locally at the Day 4 engineering checkpoint. Day 3 was published at `172c16e8963db25955947dbc93dd820e8452e39d`. Its consolidated Confluence archive was published and accepted with evidence caveats. The Day 4 GitHub release follows the controlled publication process. The Day 4 Confluence archive requires a verified GitHub publication checkpoint and separate authorization. The Day 2 publication caveat above continues to apply.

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

### Day 5 readiness

Day 5 is ready for discovery and design only. Daniel has suitable recommendations and wants to know whether he is formally eligible and can purchase a selected course. Discovery covers eligibility rules, authoritative pricing, required approvals, verified simulated purchase, and the prerequisites and handoff for durable enrollment. Reconcile the exact scope with the approved roadmap and define ownership, failure paths, and verification obligations before proposing a bounded increment. Implementation and publication each require separate authorization.

## Limits and community direction

Integrated application behavior, cross-domain code reuse, the retail transfer experiment, extraction equivalence, CI, independent agent compatibility, LocalStack functionality, AWS deployment, production performance, and measured adoption remain unverified. The reference scenario uses simulated purchases and deterministic test adapters in its planned core path. Live payments and production GPU deployment are deferred.

The intended direction is a public open-source prototype. The project is licensed under the Apache License 2.0. The Day 2 GitHub publication contained the documentation foundation. Day 3 engineering acceptance preceded administrative publication. The Day 3 Confluence archive follows a separate authorization and verification process. Future managed cloud, premium capabilities, services, integrations, support, training, and partnerships are prospective. [Collaboration and licensing](../README.md#collaboration-licensing-and-contact)
