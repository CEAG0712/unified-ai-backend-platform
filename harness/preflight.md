# Codex and Claude Code preflight

Use this sequence for an application or infrastructure increment. Record the evidence and unresolved decisions as you go.

1. **Repository inspection.** Confirm the intended root, current revision or unborn branch, status, applicable instructions, progress, acceptance criteria, and scope of authorized reads. Inspect architecture, manifests, lockfiles, scripts, runtime versions, test entry points, and relevant configuration where present. Preserve existing work.
2. **Project intake.** Describe the customer obligation, current and proposed workflow, business authority, success criteria, actors, and workload using the [intake template](project-intake.md).
3. **Capability discovery.** Pin the source and map evidence to each contract, dependency, and owner.
4. **Architecture transfer.** Apply REUSE, ADAPT, EXTEND, KEEP SEPARATE, or OMIT. Explain the simplest viable design and what changes across applications or environments.
5. **Integration gaps.** Check API/schema versions, semantics, identity and tenancy, licensing, supported runtime and dependency ranges, provider compatibility, and reproducibility. Record missing source or compatibility evidence.
6. **Security and failure analysis.** Trace malicious and invalid inputs, cross-tenant access, duplicate and reordered events, interruption, timeout, restoration, and uncertain side effects. Define authority, containment, reconciliation, and review.
7. **Bounded implementation proposal.** Identify the customer outcome, files and environments in scope, exclusions, cost and time, prerequisites, risk, and stop gate.
8. **Verification plan.** Define RED → GREEN → REFACTOR, clean-checkout commands, negative and fault cases, local and CI checks, evidence to capture, and handoff owner.
9. **Human authorization.** Present the proposal and evidence gaps. Proceed only within explicitly approved scope.

## Responsibility boundaries

| Surface | Responsibility |
| --- | --- |
| Engineering coding-agent harness | Repository discovery, scoped engineering changes, TDD, verification and handoff |
| AI runtime harness | Provider calls, structured output validation, authorized tools, context, routing, deadlines, fallback, and runtime evaluation |
| Durable business execution | Deterministic authorization and admission, persistent obligations, side effects, recovery, and reconciliation |

## Proposed environment and handoff workflow

Start with the core local profile and deterministic adapters once setup is authorized. Inspect dependency versions, lockfiles, licenses, lifecycle scripts, and supported OS/runtime combinations before any approved setup. Validate database and adapter contracts against the intended versions. Use optional AWS emulation only for justified integrations with verified service coverage, licensing, and API compatibility. Use isolated CI to reproduce approved tests with synthetic fixtures, pinned inputs, and scoped permissions. Run compatibility and configuration checks only as authorized.

Record exact commands, revision, environment, expected and observed outcomes, exit status, residual risks, and owner. Hand off the latest checkpoint, changed files, acceptance status, and next bounded proposal. Completion of preflight, a passing test, or a handoff grants no implementation authorization.
