# Acceptance criteria

All 42 criteria are PLANNED. Documentary presence supplies design context. Verification requires criterion-specific evidence from the applicable revision and environment.

## Business criteria (14)

| ID | Test | Input | Expected result | Evidence |
|---|---|---|---|---|
| AC-01 | Valid recommendation | Daniel's $300 budget and six-hour availability | Only authorized, suitable catalog offers are returned. | PLANNED |
| AC-02 | Unsuitable or invalid input | Insufficient budget, prerequisites or malformed request | Invalid offers or requests rejected according to contract. | PLANNED |
| AC-03 | Tenant isolation | Academy A caller requests Academy B records | No protected information or unauthorized business action. | PLANNED |
| AC-04 | Model hallucination / injection | Model proposes invalid offer, price or unauthorized tool action | Backend rejects proposal before consequential execution. | PLANNED |
| AC-05 | Normal enrollment | Authoritative simulated purchase and valid selected offer | One authorized enrollment; verified access and correlated audit evidence. | PLANNED |
| AC-06 | Duplicate and concurrent admission | Repeated matching idempotency key, including simultaneous requests | One durable obligation; no second business effect in tested cases. | PLANNED |
| AC-07 | Conflicting submission | Same scoped key with different canonical request data | Conflict response; original operation preserved. | PLANNED |
| AC-08 | Unauthorized enrollment | Missing, invalid or cross-tenant purchase evidence | No entitlement execution admitted. | PLANNED |
| AC-09 | Unknown provider outcome | Provider succeeds but response is lost | RECONCILING; authoritative lookup confirms existing entitlement without blind retry. | PLANNED |
| AC-10 | Unresolved provider outcome | Provider evidence remains inconclusive | Uncertainty preserved; bounded escalation to NEEDS_REVIEW. | PLANNED |
| AC-11 | Restart and redelivery | Worker interruption and repeated delivery | Accepted obligation remains recoverable; verified effects not duplicated. | PLANNED |
| AC-12 | Wrong event order / revenue evidence | Out-of-order or duplicate simulated financial events | Correct authorized financial state or explicit quarantine; no invented revenue. | PLANNED |
| AC-13 | Observability | Successful and failed correlated operations | Traceable request, state transitions, provider evidence and outcome without secret leakage. | PLANNED |
| AC-14 | Reproducibility | Clean checkout and documented setup | Another engineer can execute supported local workflow and tests. | PLANNED |

## Developer experience criteria (16)

| ID | Criterion | Expected evidence | Status |
|---|---|---|---|
| A3-AC01 | Developer onboarding | A clean supported checkout can follow documented setup and run the reference workflow. | PLANNED |
| A3-AC02 | Codex preflight | Codex loads applicable instructions, identifies real capabilities and respects the authorization gate. | PLANNED |
| A3-AC03 | Claude Code preflight | Claude Code follows equivalent shared engineering rules without contradictory instructions. | PLANNED |
| A3-AC04 | Project intake | A new business request produces a traceable capability and gap assessment. | PLANNED |
| A3-AC05 | Capability catalog | Implemented, designed, planned and deferred mechanisms distinguished accurately. | PLANNED |
| A3-AC06 | Modular architecture | Application-specific code separated from reusable platform responsibilities. | PLANNED |
| A3-AC07 | Module extraction | Selected capability works in-process and behind separate service contract, including failure tests. | PLANNED |
| A3-AC08 | TDD demonstration | Recorded failing business test becomes passing after justified implementation. | PLANNED |
| A3-AC09 | CI verification | Approved automated workflow builds and checks supported code and tests. | PLANNED |
| A3-AC10 | MCP integration | Authorized tool discoverable and callable; unauthorized invocation denied. | PLANNED |
| A3-AC11 | LangChain integration | Bounded orchestration produces validated outputs without overriding backend authority. | PLANNED |
| A3-AC12 | LangGraph / RAG extensions | Where implemented, routing and retrieval tests verify boundaries, failures and grounding; otherwise explicitly deferred or partial. | PLANNED |
| A3-AC13 | Provider independence | Supported fake/provider adapter substituted without changing domain authority. | PLANNED |
| A3-AC14 | Developer experience modes | Same project supports documented guided-learning and accelerator workflows. | PLANNED |
| A3-AC15 | Second-application reuse | Bounded new application uses inspected shared components with recorded effort and test evidence. | PLANNED |
| A3-AC16 | Documentation accuracy | Instructions, configuration, tests, known limitations and architecture match tested revision. | PLANNED |

## AWS productionization criteria (12)

| ID | Required evidence | Status |
|---|---|---|
| AWS-AC01 | Project-specific production requirements documented. | PLANNED |
| AWS-AC02 | Capacity calculations reproducible with explicit assumptions and units. | PLANNED |
| AWS-AC03 | Architecture reuse, adaptation and service choices justified. | PLANNED |
| AWS-AC04 | CPU, memory and replica recommendations tied to representative benchmarks or explicitly labeled hypotheses. | PLANNED |
| AWS-AC05 | Regional cost estimates with sources and known exclusions. | PLANNED |
| AWS-AC06 | Reusable Terraform module examples and supported configuration documented. | PLANNED |
| AWS-AC07 | Infrastructure syntax and configuration validation demonstrated where authorized. | PLANNED |
| AWS-AC08 | Codex and Claude Code infrastructure preflight tested within authorized boundaries. | PLANNED |
| AWS-AC09 | IAM, networking, encryption, secrets and environment isolation reviewed. | PLANNED |
| AWS-AC10 | CI/CD, infrastructure plan review and release approval workflow documented. | PLANNED |
| AWS-AC11 | Disaster recovery, RTO/RPO and reconciliation procedures defined. | PLANNED |
| AWS-AC12 | Production-readiness report distinguishes completed verification from remaining deployment blockers. | PLANNED |

## Supplemental verification

These checks support the canonical criteria above. Record revision, environment, fixture, exact command, exit status, observed outcome, limits and evidence owner.

- **AC-05–AC-08:** Prove that admission and its durable record commit before the 202 response. Cover concurrent replay, canonical payload conflict and business uniqueness across distinct keys. Check that denied requests leave no executable obligation.
- **AC-09–AC-11:** Exercise lost provider responses, restart and redelivery, and a stale worker resuming after ownership changes. Verify that fencing prevents stale authoritative updates, reconciliation finds the external result before retries, and ambiguity can reach human review. Retain provider evidence, operation history and observed recovery results.
- **A3-AC02, A3-AC03, AWS-AC08:** Run independent Codex and Claude Code preflights against the shared rules. Record independently observed instruction discovery, available capabilities and scope enforcement.
- **A3-AC07, A3-AC15:** Obtain approval for the extraction exercise. Compare the catalog in-process and across the service boundary with the same authorized contract cases, including denial, timeouts and failures. Record second-application transfer separately.
- **A3-AC08, A3-AC09, A3-AC16:** Retain the RED and GREEN commands and results, and tie CI workflow configuration, run results and documentation to the tested revision.
- **AWS-AC07, AWS-AC10–AWS-AC12:** Retain evidence for authorized IaC validation, release approvals, restore tests, measured recovery objectives where tested, and reconciliation of durable obligations and external effects. Identify any remaining deployment blockers.
