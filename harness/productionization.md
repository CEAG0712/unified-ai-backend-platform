# AWS productionization preflight

Produce a justified production architecture and infrastructure implementation proposal for the requested application. Trace each service and control to a workload, business obligation, or recovery requirement. Mark facts, assumptions, evidence gaps, and owners.

1. Inspect existing application modules, deployment configuration, and Terraform resources. Record revisions, environments, current boundaries, and unavailable inputs.
2. Identify infrastructure capabilities to REUSE, ADAPT, EXTEND, KEEP SEPARATE, or OMIT. Record fitness, contracts, dependencies, and ownership.
3. Collect workload, latency, availability, security, recovery, region, and budget requirements. Record demand windows, data classification, residency, retention, and approved limits.
4. Calculate external demand and internal processing requirements. Identify assumptions and missing measurements. Account for reads, writes, fan-out, model/tool calls, tokens, asynchronous queue arrivals, and retries from modeled failure cases.
5. Compare justified AWS service alternatives. Compare the simplest viable option with relevant alternatives such as managed containers versus serverless compute, managed PostgreSQL configurations, and queues for asynchronous work. Evaluate operational burden, scaling, quotas, failure domains, portability, and costs.
6. Recommend candidate CPU, memory, storage, network, and replica configurations. State which recommendations depend on benchmarks, which are hypotheses, and what headroom or failure allowance is required.
7. Produce representative benchmark and failure-verification plans. Give fixtures, conditions, instrumentation, success thresholds, and recovery checks.
8. Estimate monthly infrastructure and inference costs using sourced regional prices. Record date, region, source, currency, units, volume, and exclusions. Consider compute, storage, I/O, networking and egress, backups, messaging, logs, and model pricing.
9. Identify security boundaries, secrets, permissions, state isolation, and data protection. Review least-privilege IAM for humans, CI, workloads and operators, network reachability, encryption in transit and at rest, key access, secrets storage and rotation, redaction, and per-environment isolation.
10. Propose Terraform module reuse, new modules, and environment configuration. Identify versioned module inputs/outputs, separate state and access for each environment, protected state and locking, and plan review and drift checks.
11. Define CI/CD, deployment, rollback, disaster recovery, and business reconciliation. Specify immutable artifact promotion, required tests and deployment approvals, rollback of application releases, safe migration and recovery procedures, backups and restore tests, recovery time objective (RTO), and recovery point objective (RPO). Reconcile durable obligations and external effects after rollback or restoration.
12. Produce a production-readiness checklist and residual risks. For requirements, capacity and quotas, cost, security, IaC, release controls, observability, recovery and business outcomes, record evidence, blocker, owner and decision required.

## A3-13 productionization traceability

| Accepted subrequirement | Preflight steps | Planned evidence |
| --- | --- | --- |
| 1. Production requirements contract | 1, 3 | Customer obligations, workload, service levels, data, region and recovery requirements. |
| 2. Workload-to-infrastructure estimation | 4 | Reproducible demand, concurrency and dependency-load calculations. |
| 3. Benchmark-driven infrastructure sizing | 6–7 | CPU, memory and replicas tied to representative tests or labeled hypotheses. |
| 4. Infrastructure capability catalog and architecture transfer | 2, 5 | Inspected capabilities, justified service choices and changed operating assumptions. |
| 5. Infrastructure as Code automation | 10 | Versioned reusable Terraform modules, isolated environments and authorized validation. |
| 6. Codex and Claude Code productionization workflow | 1–12 | Independent preflight observations, capability and scope checks, and gated handoff. |
| 7. Project-specific infrastructure and inference economics | 8 | Regional estimates with sources, dates, units, assumptions and exclusions. |
| 8. Controlled production delivery, security and disaster recovery | 9–11 | Least privilege, controlled releases, rollback, restore and business reconciliation. |
| 9. Additional verification register | 12 | [AWS-AC01 through AWS-AC12](../docs/acceptance-criteria.md#aws-productionization-criteria-12), with revision, evidence, limits and blockers. |

## Capacity and cost formulas

| Quantity | Formula |
| --- | --- |
| Daily requests | Daily active users × requests per user |
| Average requests/sec | Daily requests / 86,400 seconds |
| Peak requests/sec | Average requests/sec × peak multiplier |
| Mean in-flight requests | Stable arrival rate × mean duration |
| Replicas | ceiling(peak demand / safe measured throughput per replica) |
| Monthly inference cost | Monthly input token volume × input unit price + monthly output token volume × output unit price, using matching units |

**Workload.** 10,000 daily active customers × 3 requests/customer/day = 30,000 requests/day. Dividing by 86,400 seconds gives 0.3472 average requests/sec. A peak multiplier of 10 gives 3.4722 modeled peak requests/sec. A mean processing duration of 3 seconds yields 10.4167 mean in-flight requests at stable peak arrivals. Maximum concurrency requires separate evidence. Two model calls/request yields 60,000 calls/day and approximately 6.9444 calls/sec at modeled peak. Round the displayed values after calculation.

**Infrastructure sizing.** At a hypothetical 35 requests/sec peak, hypothetical maximum throughput of 20 requests/sec/task, and target fraction of 70%, planning throughput is 14 requests/sec/task. Minimum capacity-based tasks = ceil(35 / 14) = 3. Representative performance tests, production validation and availability-zone failure sizing remain separate evidence gates.

**Inference cost.** 30,000 requests/day × 2 model calls/request × 30 days = 1.8 million monthly calls. At 2,000 input and 300 output tokens/call, monthly volume is 3.6 billion input tokens and 540 million output tokens. Hypothetical prices of $1/M input and $5/M output give $3,600 + $2,700 = **$6,300/month for inference alone**. Other infrastructure costs remain unknown. For sourced estimates record date, region, source, currency, units, assumptions and exclusions. Track estimates, measurements and invoices separately.

## Benchmark coverage

| Profile | Workload and evidence |
| --- | --- |
| Normal | Representative traffic and tenant mix. Record throughput, error rate, latency percentiles, CPU/memory, storage and network use, and token use. |
| Peak | Approved peak arrival rate, burst pattern, and queue behavior. Check latency, backpressure, time to scale, and quota headroom. |
| Stress | Step increases past the target. Observe saturation, rejection, safe degradation, and recovery after load falls. |
| Sustained | Representative long-running load. Observe resource trends, queue age, connection pressure, storage growth, and cost drivers. |
| Failure | Provider timeout after a possible success, database or worker interruption, redelivery, and applicable infrastructure failure. Observe state, alarms, restoration time, and redelivery or reconciliation results. |

Use anonymized or synthetic workloads. Record revision, environment, topology, traffic and data shape, duration, repetition, and results with units. Use safe measured throughput from a representative benchmark for replica sizing, with the stated failure allowance and headroom. Label any unrun fault test PLANNED.

## Candidate AWS services

| Requirement | Candidates and decision |
| --- | --- |
| API and worker compute | Compare ECS/Fargate and Lambda against traffic, work duration, scaling, runtime and operating burden. Consider EKS only with justified orchestration requirements. |
| Authoritative data | Compare RDS PostgreSQL and Aurora for transaction requirements, failover, restore and cost. |
| Asynchronous work | Evaluate SQS for queued delivery and redrive. Consider MSK only for justified streaming and replay requirements. |
| Objects and content delivery | Use S3 where object storage fits. Consider CloudFront when delivery and cache requirements justify it. |
| Inference | Consider Bedrock or an authorized external provider. Evaluate private GPU compute conditionally against workload, isolation and economics. |
| Evidence and operations | Evaluate CloudWatch for logs, metrics and alarms and CloudTrail for AWS audit events. |

Select services from customer requirements and operational constraints. Design Multi-AZ architecture for production and test failure capacity. Justify multi-region recovery with business RTO/RPO and measured restore needs. Use least-privilege roles, encryption, isolated state, scoped secrets, release approval, compatible migrations and rollback. Test restoration and reconcile accepted obligations and provider effects after recovery.

## Terraform and environment boundaries

Plan reusable [network, compute, database, messaging, identity and observability modules](../docs/architecture.md#terraform-module-targets), with versioned interfaces and reference examples for isolated environments. Keep credentials, configuration, customer data, resources and Terraform state isolated. Environments can share versioned infrastructure code while owning separate live resources and state.

| Command | Boundary |
| --- | --- |
| `terraform fmt -check` | Checks formatting. |
| `terraform init -backend=false` | May download dependencies. |
| `terraform validate` | Checks syntax and configuration. |
| `terraform test` | May create real resources. |
| `terraform plan` | May access remote services and state. |
| `terraform apply` | Changes infrastructure only under separate explicit authorization. |

Core local development uses Docker, PostgreSQL and deterministic adapters. Optional LocalStack emulation requires verification of version compatibility, exact API coverage, appropriate licensing and entitlement before use.

Promotion follows local proof of concept → isolated CI → AWS dev → test/QA → staging → production. Add sandbox, preview and disaster recovery environments when justified.

Stop after delivering the proposal. Cloud access, resource changes, paid inference, spending, and deployment require separate authorization.
