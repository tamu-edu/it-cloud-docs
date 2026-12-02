---
title: Portal Tour
sidebar_label: Portal Tour
description: A page-by-page guide to the TAMU Cloud Portal and how to read an entity page.
---

# Portal Tour

## The sidebar

| Item | What it is |
| --- | --- |
| **Home** | Your starred entities, recent activity, and announcements |
| **Catalog** | Everything, searchable by kind |
| **Environments** | Institutional containers, by deployment tier |
| **Workspaces** | Research containers, by PI |
| **Create** | Every request template: Environment, Research Workspace, AWS Account, Azure Subscription, GCP Project, Group, Access Profile |
| **Services** | The institutional IT systems that Environments are tiers of (where enabled) |
| **Organization** | Colleges, divisions, and departments, and the teams and cost centers under them |
| **Settings** | Your profile, Group memberships, and feature preferences |

## Reading an entity page

Every Environment, Workspace, and cloud account page has the same shape.

**About.** Description, lifecycle, deployment tier or PI, data
classification, and links to source. If the description is "placeholder" or
out of date, the Operating Team can fix it; it's shown to everyone who finds
the entity.

**Ownership.** The **Accountable Owner** (one person) and the **Operating
Team** (a Group). For Workspaces, also the **PI** and, if co-managed, the
**IT sponsor team**. These are responsibility, not permission: being listed
here doesn't open a console.

**Organization and funding.** The org unit and **Cost Center**.

**Resources.** For a container, every allocated cloud account with its
provider and status. For an account, the container it's allocated to.

**Access Profiles.** Every profile that grants access to this entity, with the
role preset, the Groups it covers, and a button to open the console. You only
see the open-console button on profiles whose Groups you belong to.

**Costs.** Month-to-date spend, last month, run-rate, budget state if a
Vantage budget exists, and a service breakdown. Links into Vantage with the
right scope. See [Costs in Vantage](costs.md).

**Wiz.** Security score, open issues by severity, vulnerabilities, compliance
posture, and coverage warnings. Links into Wiz with the right scope. See
[Security in Wiz](security.md).

**Support.** Who to contact. For Environments operated by an IT team with a
TeamDynamix assignment group, a link that opens a ticket routed to them.

## Status indicators

Cloud accounts show a status from the platform:

| Status | Meaning |
| --- | --- |
| **Provisioning** | The request merged; the provider is creating the account. Usually under an hour. |
| **Ready** | Fully provisioned and connected to SSO, logging, Vantage, and Wiz. |
| **Degraded** | Something the platform manages isn't healthy. Cloud Services is notified; you don't need to act. |
| **Deleting** | A closure is in progress. |

## Requesting things

Every template follows the same pattern: a one-page form, a summary, and a
link to the pull request the portal opened. You can follow the request from
your task list under **Create** → **Tasks**. When it merges, the entity
appears or updates in the catalog.

The templates and what they're for:

| Template | Creates |
| --- | --- |
| **Create an Environment** | A deployment-tier container for institutional work, plus a default read-only Access Profile for its Operating Team |
| **Research Workspace** | A research container under a PI, plus a default read-only Access Profile |
| **Request an AWS Account / Azure Subscription / GCP Project** | A cloud account allocated to an existing container |
| **Access Profile** | A role grant for one or more Groups across a container's accounts, Vantage, and Wiz |
| **Create a Group** | An operating team, backed by an Entra ID group, optionally flagged as an IT team with a TeamDynamix queue |

See [Get a cloud account](../start/request-account.md) for the end-to-end
walk-through.

## Keeping the catalog accurate

The catalog is only as useful as it is correct. Operating Teams should keep
these current:

- **Descriptions** on Environments and accounts. Say what runs there.
- **Accountable Owner** when the responsible person changes roles.
- **Cost Center** when funding changes.
- **Group membership** in Entra ID as people join and leave.

Owner and Cost Center changes are reviewed; email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu). Descriptions and Group
membership you can change yourself.
