---
title: AWS Account Baseline
sidebar_label: Account Baseline
description: The organization policies, logging, and platform resources present in every TAMU AWS account, and what they mean for you.
---

# AWS Account Baseline

Every account in the Texas A&M AWS Organization inherits a baseline from the
organization. You don't configure it and you can't turn it off, which is the
point: the controls are consistent, audited, and already in place on the day
you get the account.

## Service Control Policies

SCPs are permission boundaries applied at the organization level. They don't
grant anything; they cap what any principal in the account — including an
administrator — can do. When an action is blocked by an SCP, the error says
`explicit deny in a service control policy`.

| Policy | What it blocks | Why |
| --- | --- | --- |
| **Network protection** | Creating or deleting VPCs, subnets, route tables, internet gateways, NAT gateways, VPN connections, Direct Connect, and Transit Gateway attachments | The shared VPC is the boundary. See [VPC policy](vpc_policy.md). |
| **Region restriction** | Any API call in a region outside the United States | University policy and data-residency expectations |
| **Platform protection** | Disabling or modifying the platform's logging, security, and identity resources, and leaving the organization | Audit continuity; SSO and monitoring depend on them |
| **Root user restriction** | Most actions as the root user | Root is for recovery only and is held by Cloud Services |

If a legitimate task runs into an SCP — a vendor template that creates a VPC,
a service only available in a non-US region — email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu). Exceptions are reviewed, and
there's usually an alternative that doesn't need one.

## Platform resources in your account

You will see a handful of resources you didn't create. Leave them alone; Wiz
and the organization monitor for changes.

| Resource | Purpose |
| --- | --- |
| CloudTrail organization trail | Records every API call to a central security account |
| AWS Config recorder and rules | Tracks resource configuration history and evaluates compliance |
| GuardDuty detector | Threat detection, managed centrally |
| Platform IAM roles | Used by Cloud Services for provisioning, by Wiz for scanning, and by Vantage for cost data. Their names identify them as platform-managed. |
| Resource Access Manager shares | Deliver the shared VPC subnets into the account |
| IAM Identity Center permission sets | Appear as roles; created and assigned through Access Profiles |

## What is not in the baseline

Deliberately, the baseline is small. These are **your** responsibility and
there are no mandates on how you do them:

- **Backups.** Enable them on RDS, snapshot EBS, version S3 buckets. AWS
  Backup can centralize this within your account.
- **Encryption at rest** for your data stores. Most services default to
  encryption with AWS-managed keys; use KMS customer-managed keys for
  Confidential data.
- **Tagging.** Recommended, not required. `Environment`, `Application`, and
  `Owner` cover most needs.
- **Application logging and alarms.** CloudWatch is available; the platform
  doesn't watch your application for you.
- **VPC Flow Logs** for your workloads' subnets, if you want them.

## Account lifecycle

- **Creation** takes about an hour after your request is merged. The account
  appears in the portal immediately with a "provisioning" status.
- **Ownership and cost center changes** are made on the Environment or
  Workspace, not on the account; email us to request them.
- **Closure.** Accounts have deletion protection. To close one, remove your
  resources, then email [cloudops@tamu.edu](mailto:cloudops@tamu.edu). AWS
  suspends closed accounts for 90 days before deletion, during which they can
  be recovered.
