---
title: Kion Transition Checklist
sidebar_label: Kion Transition Checklist
description: What to check in the TAMU Cloud Portal before Kion is retired on January 1, 2027.
---

# Kion Transition Checklist

The TAMU Cloud Portal replaced Kion on **December 1, 2026**. Kion remains
available until **January 1, 2027** so you can compare. Everything you had in
Kion has been imported; this checklist is how you confirm it.

:::warning
If something looks missing or wrong, email [cloudops@tamu.edu](mailto:cloudops@tamu.edu). Every Kion project and account should be assumed imported; a gap might just be a simple mapping or access fix, not a signal that something was lost or needs to be recreated.
:::

## 1. Sign in

Open [backstage.it.tamu.edu](https://backstage.it.tamu.edu) with your NetID
and Duo. If you were a Kion user you can sign in; if the portal shows you
nothing, you may not have been in any Kion project's groups — email us.

## 2. Find each former Kion Project

Your Kion Projects became **Environments** (institutional work) or
**Workspaces** (research). Names may differ, and related Projects were
consolidated where they clearly served one purpose.

Search the **Catalog** by **cloud account ID** — that didn't change — and
confirm each account is allocated to the Environment or Workspace you expect.
See [Finding your resources](finding-resources.md).

## 3. Confirm ownership and funding

On each Environment or Workspace, check:

- **Accountable Owner** — the right person?
- **Operating Team** — the right people? Open the team and check members.
- **Cost Center** — the right FAMIS account?
- **Data classification** — accurate?

Report or fix anything wrong.

## 4. Confirm access

Kion **Cloud Access Roles** became **Access Profiles**. On each container,
check that the profiles cover the people who need them, and open each console
to confirm it works. See [Accessing cloud accounts](cloud-access.md).

Standard administrative and read-only assignments were imported. If you had
a **custom role** assigned in Kion, it may not be represented yet; those are
being imported before Kion retires. Verify it still works in Kion and email us
if it is absent from the portal after mid-December.

## 5. (Re)create budgets

Kion budgets, alerts, and enforcement actions were **not** migrated. Create a
Vantage budget on every Environment and Workspace now. It takes two minutes.
See [Costs in Vantage](costs.md#set-a-budget--today).

## 6. Check costs and security load

Open the **Costs** and **Wiz** tabs on each container. Confirm figures are
plausible against Kion and the provider console, and that Wiz shows coverage.
Once an account is provisioned, platform-enabled logging, security, and
configuration-monitoring services can produce charges even if you have not
deployed an application. Very light use may still fall within provider free
tier allowances and show a low or zero amount. Report any cost that looks like
the wrong scope, not merely a number that differs from what you expected.

## 7. Replace CLI workflows

The Kion CLI is retired. Use each provider's native SSO:

- AWS: `aws configure sso` / `aws sso login`
- Azure: `az login`
- GCP: `gcloud auth login`

See [Accessing cloud accounts](cloud-access.md#use-the-command-line). Pipelines and other machine access should move to OIDC workload identity rather than static credentials, or worse, a person's credentials.

## 8. Update bookmarks and runbooks

- Portal: https://backstage.it.tamu.edu
- Documentation: https://docs.cloud.tamu.edu
- Support: [cloudops@tamu.edu](mailto:cloudops@tamu.edu) and the *Team -
  Cloud Platforms* Teams team

Remove Kion URLs and the old TeamDynamix form from your documentation.

## 9. Export anything you want to keep from Kion

Kion dashboards, saved reports, and notes are not migrated. Export them
before January 1, 2027.

## What's different, in one table

| Kion | Portal | Note |
| --- | --- | --- |
| Project | Environment or Workspace | Split by institutional vs research; may be consolidated or renamed |
| Cloud Access Role | Access Profile | Today: covers all accounts in the container, with fixed role presets. Per-account scope and more roles are coming soon. |
| Project owner / admin / member | Accountable Owner, Operating Team, Access Profile groups | Responsibility and permission are now separate things |
| Financials, budgets, enforcements | Costs tab → Vantage | Budgets not migrated; recreate |
| Compliance findings | Wiz tab → Wiz | Richer; same findings, better evidence |
| Kion CLI | Provider-native CLI with SSO | `aws sso login`, `az login`, `gcloud auth login` |
| TeamDynamix request form | Portal templates and email | Retired |

Longer explanation: [Kion to portal map](coming-from-kion.md).
