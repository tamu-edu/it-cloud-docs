# Kion to Backstage Orientation

The TAMU IT Backstage Portal is the new interface for managing cloud resources, replacing Kion, and intends to preserve the most commonly used features and workflows while integrating cost and security features from best-in-class external tools Vantage and Wiz.

## Quick Equivalence Guide

| In Kion | In the TAMU IT Backstage Portal | What changes |
| --- | --- | --- |
| Projects | **Environments** and **Workspaces** | Business/IT resources use Environments; research resources use Workspaces. Names, ownership, and resource groupings may be clearer or more normalized. |
| Cloud Access Roles dropdown | **Access Profiles** | Select a profile with the correct role for the target entity, then use the provider links. |
| Financials, spend, and budgets | Cost cards and the **Costs** tab, powered by **Vantage** | The portal shows summaries and links to the scoped Vantage report. Detailed analysis and alerting happens in Vantage. |
| Compliance and security findings | Security cards and the **Wiz** tab, powered by **Wiz** | The portal shows posture and select findings. Full evidence, investigation, and remediation happen in Wiz. |
| Project admins, owners, and members | Operating Teams, Accountable Owners, and Access Profile groups. | A new model for accountability and operations; a single owner is accountable, but a team may share operational responsibility. Access Profiles are separate and determine resource access. |
| Kion API or CLI workflow | Provider-native, Vantage, Wiz, or documented portal workflow | Similar features are planned but won't be available immediately. Request help for a required unsupported workflow. |

## What Was Migrated

Existing Kion projects, cloud accounts, access roles, relationships are imported and connected to catalog entities. Customers do **not** need to request any new resources because Kion is being replaced.

Please verify all Cloud account IDs, ownerships, operational responsibilities, cost and security scope, and access eligibility. A thorough analysis was done by our team, but this does not guarantee accuracy or completeness and we rely on customers to confirm the details. See [Finding Environments and Workspaces](finding-resources.md) for guidance on locating and reviewing your resources.

## What Customers Must Verify

During the overlap period, verify:

1. The expected Environment or Workspace is visible.
2. Its cloud accounts and identifiers are correct.
3. The operating team, accountable owner, and cost center are correct.
4. Required Access Profiles are visible and provider access works.
5. Cost totals load and the linked Vantage report has the expected scope.
6. Wiz coverage and findings load for the expected resources.
7. Required Kion reports, links, or automation have a replacement.

See the [Launch Day Guide](launch-day.md) for steps to confirm access and entitlements. Report discrepancies through the [Cloud Portal support request](help.md).

## Project, Environment, and Workspace

Kion used **Project** for several kinds of work. The portal separates those
uses:

- An **Environment** represents an operational or deployment context, often
  associated with a technical system, tier, owner, and operating team.
- A **Research Workspace** (or simply **Workspace**) groups research cloud resources, people, and funding context.
- A **Resource** represents a concrete cloud account, subscription, project, cluster, or other fundamental platform resource.

An Environment or Workspace may contain multiple cloud Resources. Existing Kion Projects may therefore appear under a new, normalized name or be split according to resource purpose.

## Cost and Security Are Delegated

Kion included cost and security features, but the new portal intentionally connects specialized tools instead of duplicating them:

- **Vantage** is authoritative for cost data, reporting, filters, and financial analysis.
- **Wiz** is authoritative for security findings, evidence, severities, coverage, compliance, and remediation workflow.

The Backstage portal makes those systems easier to find and connects them to the correct team members.

## Before Kion Is Retired

- Replace Kion bookmarks with portal and scoped vendor-console links.
- Export records or reports that your retention requirements require.
- Test cloud access for everyone who needs it.
- Update runbooks and internal documentation.
- Inventory Kion API/CLI dependencies and request replacement guidance.
- Report missing or incorrect migration records before the transition ends.

The [launch day guide](launch-day.md) provides the shortest path through these checks.
