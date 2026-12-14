---
title: Getting Help
sidebar_label: Getting Help
description: How to reach Cloud Services — email, Teams, office hours, consultations — and what to include so we can help fast.
---

# Getting Help

Cloud Services is a small team that would rather spend an hour with you
before you build than a week after. Reach out early.

## Ways to reach us

| Channel | Use it for | Response |
| --- | --- | --- |
| **Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu)** | Anything about accounts, access, the portal, Vantage, Wiz coverage, networking requests, and questions | Business hours; most replies same day |
| **Microsoft Teams: *Team - Cloud Platforms*** | Quick questions, community discussion, announcements. There's a channel per platform (AWS, Azure, GCP) and one for the portal. Any faculty or staff member can join. | Best-effort, often fast |
| **Book a consultation** | Architecture review, migration planning, cost review, "is the cloud right for this?" — 30 or 60 minutes with an engineer via [Microsoft Bookings](https://bookings.cloud.microsoft/book/AggieInnovationPlatform1@tamucs.onmicrosoft.com/s/pPFJELmv40m7nsM99TWddg2?ismsaljsauthenabled) | Scheduled; usually within the week |
| **Office hours** | Drop-in help, no appointment. *Schedule to be announced; watch the Teams team.* | Weekly |
| **Email [cloudsecurity@tamu.edu](mailto:cloudsecurity@tamu.edu)** | Security findings, suspected compromise, exposed credentials, data-handling questions | Urgent items are triaged immediately |
| **Email [github@tamu.edu](mailto:github@tamu.edu)** | Texas A&M GitHub organizations and teams | Business hours |

Cloud Account Requests have moved out of TeamDynamix ("TDX") and into Backstage; use the portal's
[request templates](../start/request-account.md).

:::note TeamDynamix ("TDX" in practice)
Automated systems may create TeamDynamix tickets for cloud account issues and security findings, assigning them to an associated IT Team when available. Because non-IT teams do not exist in TDX, tickets without a resolved IT Team are currently created under the Accountable Owner's name and routed to Cloud Security for tracking.

We haven't yet determined what the correct behavior should be in these cases. The leading proposal is to also create a TeamDynamix Assignment Group for each Operating Team in Backstage, even though the members of these teams are often not Technology Services employees. [Let us know](mailto:cloudops@tamu.edu) what you think about this!
:::

## What to include

For anything about a specific account or Environment, include:

- the portal entity name and URL;
- the provider account ID, subscription ID, or project ID;
- the Access Profile, Vantage report, or Wiz finding involved, if any;
- what you expected and what happened, with the exact error text;
- the date and approximate time;
- your NetID and your Operating Team.

:::danger Never spill the beans
Don't put passwords, MFA codes, access keys, session tokens, or private
vulnerability details in an email or chat. Describe the problem; we'll move to
a restricted channel if needed.
:::

## Quick checks before you write

**I can't sign in to the portal.** Use your Texas A&M account, not a personal
Microsoft account; complete Duo; try a private window if another Microsoft
session is active. If you're a student or affiliate, you need to be added to
an Environment or Workspace first.

**I can't find my Environment or account.** Clear filters, search the Catalog
by provider ID, and check both Environments and Workspaces. See
[Finding your resources](finding-resources.md).

**I can see it but can't open the console.** You're probably not in the Group
on the Access Profile. See [Accessing cloud accounts](cloud-access.md#troubleshooting).

**Something was denied by policy.** AWS: see [VPC policy](../cloud/aws/vpc_policy.md)
and [account baseline](../cloud/aws/account_baseline.md). Azure: see
[Policies](../cloud/azure/network/policies.md). The error names the policy;
include it when you write.

**My bill is higher than expected.** Open Vantage from the Costs tab, group by
service, and find what grew. It's almost always something left running. See
[Costs in Vantage](costs.md).

**A cost or security card is empty.** Open the detailed tab. An empty card can
mean no data, incomplete coverage, or an integration problem; don't read it as
zero. If the detail view shows a warning or error, include a screenshot.

## What we help with

- Choosing a platform and designing a high-level architecture
- Networking: subnets, private endpoints, Front Door origins, firewall rules,
  campus connectivity
- Migrating existing accounts, subscriptions, projects, and workloads into the
  platform
- Cost reviews and right-sizing
- Identity: SSO, workload identity federation for pipelines, Access Profiles
- Interpreting and remediating Wiz findings
- Vendor solutions that assume an unmanaged cloud account
- Anything that isn't working the way this documentation says it should

## What we don't do

- Operate your workloads. Patching, backups, deployments, and on-call for your
  application are your team's.
- Write your application or infrastructure code, though we'll review it when we have the cycles, and
  point you to patterns.
- Grant access outside the Access Profile model, or custom roles without a
  conversation.
- Refund provider charges. We'll help you find the cause and, where a provider
  erred, pursue a credit.
