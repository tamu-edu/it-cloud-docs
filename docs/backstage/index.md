---
title: TAMU Cloud Portal
sidebar_label: Overview
description: The TAMU Cloud Portal is where you request cloud resources, see what you own, open consoles, and track cost and security across AWS, Azure, and GCP.
---

# TAMU Cloud Portal

The **TAMU Cloud Portal** at [backstage.it.tamu.edu](https://backstage.it.tamu.edu)
is the front door to cloud at Texas A&M. It is a catalog of every Environment,
Research Workspace, cloud account, team, and permission the university
operates, with the actions you need attached to each one. It is built on the
open-source [Backstage](https://backstage.io) platform, and we liked the name, which is why you'll see it in references and URLs.

Sign in with your NetID. If you are full-time faculty or staff you can start
requesting resources immediately; everyone else sees the portal once they've
been added to an Environment or Workspace.

:::important Feedback is a gift  
The Cloud Portal is brand new and under heavy development. We will be making changes often, especially right after initial release, so watch our [Teams channels](/backstage/help) for announcements.

**We want to make the Cloud Portal the best tool for _you_, so let us know what you think - the good _and_ the bad!**  
:::

## What you do here

| Task | Where |
| --- | --- |
| Request an Environment, Research Workspace, or cloud account | **Create** → the matching template. See [Get a cloud account](../start/request-account.md). |
| Find your cloud accounts and see who owns and operates them | **Environments**, **Workspaces**, or **Catalog**. See [Finding your resources](finding-resources.md). |
| Open the AWS, Azure, or GCP console | The **Access Profiles** card on any Environment, Workspace, or account. See [Accessing cloud accounts](cloud-access.md). |
| Grant a team access to cloud accounts | **Create** → **Access Profile**. |
| See what you're spending and set budgets | The **Costs** tab, which links into Vantage. See [Costs in Vantage](costs.md). |
| See security findings and compliance posture | The **Wiz** tab, which links into Wiz. See [Security in Wiz](security.md). |
| Create or manage an operating team | **Create** → **Create a Group**; membership is managed in the Entra ID group it creates. |
| Get help | [Getting help](help.md) |

## What the portal is, and isn't

The portal is the **system of record for ownership, allocation, and access**:
which accounts exist, which Environment they belong to, who is accountable,
who operates them, who pays, and who can get in. Those facts are maintained
here and flow out to the providers and the tools.

The portal is **not** a replacement for the provider consoles, Vantage, or
Wiz. It shows you a summary and sends you to the right place with the right
scope:

- **Cloud administration** happens in the AWS console, Azure portal, or GCP
  console, opened from an Access Profile.
- **Cost analysis, budgets, and reports** happen in Vantage.
- **Security investigation and remediation** happen in Wiz.
- **Incidents and service requests** are tracked in TeamDynamix, routed to
  the IT team the portal records.

This keeps one place for context and navigation without duplicating anyone
else's data.

## How changes work

Every request you submit becomes a reviewed pull request against the
platform's configuration, and the platform reconciles the merged result into
the cloud providers and tools. This means:

- **Things may not happen instantly.** Requests are reviewed within one business day today.  
- **Everything is auditable.** Who asked for what, who approved it, and when it
  took effect are in the history.
- **The catalog can lead reality briefly.** A new account appears in the
  portal as soon as its request merges, a little before the provider finishes
  creating it. Its page shows a healthy status when it's ready.

See [How the platform is organized](../start/concepts.md) for the model behind the catalog.

:::tip[beep-beep]  
As we improve our process and guardrails, we _do_ hope to make this automatic for near-instant approvals and provisioning.  
:::

## In this section

- [Finding your resources](finding-resources.md)
- [Portal tour](using-the-portal.md) — what each page shows and how to read
  an entity page
- [Accessing cloud accounts](cloud-access.md)
- [Costs in Vantage](costs.md)
- [Security in Wiz](security.md)
- [Getting help](help.md)
- [Kion transition checklist](launch-day.md) and
  [Kion to portal map](coming-from-kion.md)

:::info Kion
The portal replaced Kion as the cloud management interface on
**December 1, 2026**. Kion remains available read-only until
**January 1, 2027**. If you are coming from Kion, the
[transition checklist](launch-day.md) is the fastest path.
:::
