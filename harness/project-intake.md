# Project intake

Complete one intake for the requested application or capability. Mark each input as sourced, assumed, or unresolved. Capture source, owner, and how each consequential assumption will be verified.

| Field | Fill in |
| --- | --- |
| Customer and business problem | Direct and indirect customers, trigger, affected outcome, and reason to invest |
| BEFORE workflow | Current steps, systems of record, handoffs, known friction, and baseline measures |
| AFTER workflow | Proposed steps, business consequence, ownership, exceptions, and recovery |
| Success and authority | Observable thresholds, eligibility, pricing and financial rules, approvals, invariants, and authoritative source per decision |
| Actors and permissions | User, operator, service, and external actor roles, authorization, tenant boundaries, and isolation requirements |
| Functional requirements | Required use cases, inputs and outputs, side effects, and lifecycle states |
| Non-functional requirements | Latency, availability, durability, operability, accessibility where applicable, and success thresholds |
| Workload and data | Active users, normal traffic, bursts, peak window, growth, payload sizes, retention and deletion |
| AI workload | Whether AI is needed, deterministic baseline and fallback, calls per request, input/output tokens, latency, quality and cost bounds |
| Integrations and authority | Provider and contract versions, authoritative sources, approvals, timeouts, idempotency, and unknown outcomes |
| Security and recovery | Threats, regulatory requirements, privacy, RTO/RPO, restoration and reconciliation |
| Infrastructure and budget | Region, existing infrastructure, environment constraints, available funds and hours |
| Acceptance tests | Observable normal, denied, invalid, concurrent, failure, recovery and clean-checkout outcomes, with expected evidence and owner |
| Open questions | Assumptions, integration gaps, risks, unresolved prerequisites and decision owner |

For each transfer candidate record source and inspected revision, contract and ownership, business fit, dependencies, evidence, and decision rationale. Use REUSE for a compatible capability, ADAPT for a needed interface or semantics change, EXTEND for added functionality, KEEP SEPARATE for an independent boundary, and OMIT when the capability has no justified role.

## Working modes

- Developer learning mode follows the seven engineering layers. Walk one business scenario through the relevant mechanism, explain ownership and A/B/C depth, give a worked answer, and record any separate recall or changed-constraint exercise.
- Experienced-engineer accelerator mode captures source evidence, open decisions, integration risks, proposed change, and verification in a concise handoff. Apply the same authority, failure, and scope requirements.

## Implementation authorization

Record proposed increment, exact scope and file or environment boundaries, time/cost envelope, verification plan, approver, date, explicit decision, and stop condition. Leave the increment pending until human authorization is received.
