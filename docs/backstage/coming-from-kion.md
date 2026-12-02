---
title: Kion to Portal Map
sidebar_label: Kion to Portal Map
description: How Kion's concepts map to the TAMU Cloud Portal, what changed in the model, and why.
---

# Kion to Portal Map

If you knew Kion well, the portal will feel familiar in purpose and different
in shape. This page explains the differences so the new model makes sense
rather than feeling arbitrary. For the step-by-step verification, use the
[transition checklist](launch-day.md).

## Projects became Environments and Workspaces

Kion had one container, the **Project**, used for everything from a
production ERP integration to a graduate student's experiment. The portal
splits that in two because the two have different owners, different support
models, and different rules:

- **Environment** — one deployment tier (sandbox, dev, test, staging, prod) of
  an institutional IT system. Owned by an office, operated by an IT team.
- **Research Workspace** — a research initiative under a PI, with a
  stewardship model that says who operates it.

During import, every Kion Project was classified as one or the other.
Projects that clearly served a single purpose across providers — "the AWS
account and the Azure subscription for the same application" — were
consolidated into one container. Names were normalized to be human-readable.
Cloud account IDs did not change.

See [How the platform is organized](../start/concepts.md).

## Cloud Access Roles became Access Profiles

In Kion, a Cloud Access Role bound a user or group to an IAM role in one
account. In the portal, an **Access Profile** binds Groups to a **role preset**
across **every account in a container**, plus Vantage and Wiz. Add an account
to the Environment and the existing profiles cover it; add a person to the
Group and they get every profile the Group has.

That is coarser than Kion in two ways: the presets don't cover every role
that was assigned in Kion, and a profile can't yet be limited to some of a
container's accounts. More granular profiles are coming soon.

The imported profiles are the standard administrative and read-only
assignments. Custom roles from Kion are being imported before Kion retires;
until then, verify them in Kion.

Access is **standing** today as it was in Kion. Just-in-time activation is
coming; see [Accessing cloud accounts](cloud-access.md).

## Owners, admins, and members became three separate things

Kion mixed responsibility and permission: a Project owner could both answer
for the project and log in to its accounts. The portal separates them
deliberately:

| Concept | Who | Grants console access? |
| --- | --- | --- |
| **Accountable Owner** | One person who answers for cost, data, and compliance | No |
| **Operating Team** | The Group that does the work | No — not by itself |
| **Access Profile** | A role grant to Groups | Yes |

In practice the Operating Team is almost always in an administrative Access
Profile, so the day-to-day experience is the same. The separation matters for
the director who should be accountable but shouldn't have admin rights, and
for the auditor who needs read access without being on the team.

## Financials and Compliance became Vantage and Wiz

Kion had built-in cost and compliance views. The portal instead connects two
best-in-class tools and shows you a summary:

- **Vantage** for cost: better reporting, cross-provider views, savings
  recommendations, exports. **Budgets and alerts were not migrated** — create
  them in Vantage. See [Costs in Vantage](costs.md).
- **Wiz** for security: the same compliance checks Kion ran plus
  vulnerability scanning, attack paths, and real evidence. See
  [Security in Wiz](security.md).

Enforcement actions (Kion's automatic responses to budget thresholds) have no
direct equivalent; Vantage alerts notify, and your team acts.

## The Kion CLI is retired

Each provider's CLI supports NetID SSO natively — `aws sso login`, `az login`,
`gcloud auth login` — and produces the same standard credentials Kion's CLI
did. There is no single cross-provider CLI and no plan for one; the native
tools are better supported by every SDK, IDE, and IaC tool than a wrapper
could be.

## Requests moved from TeamDynamix to the portal

New accounts, access, and teams are requested through portal templates that
open reviewed pull requests. Questions and non-templated requests go to
[cloudops@tamu.edu](mailto:cloudops@tamu.edu). The TeamDynamix form is
retired.

## Why the change

Kion was a good product for managing accounts in isolation. What the
university needed was a model that connects accounts to the *institutional
context* around them — which system, which tier, which team, which funding,
which classification — and that could extend beyond the three cloud providers
to the other platforms Technology Services operates. The portal's catalog is
that model, and the cloud accounts are its first residents.
