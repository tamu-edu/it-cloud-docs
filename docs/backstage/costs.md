---
title: Costs in Vantage
sidebar_label: Costs (Vantage)
description: How cloud spend is reported in the portal and in Vantage, how to set budgets and alerts, and how to read a bill.
---

# Costs in Vantage

**Vantage** is the university's cloud cost platform. It ingests billing data
from AWS, Azure, and GCP, allocates it to the Environments and Workspaces in
the portal, and gives you reports, budgets, alerts, and savings
recommendations in one place regardless of provider. The portal shows you a
summary and links into Vantage with the right scope already selected.

## See your costs

1. Open an Environment, Workspace, or cloud account.
2. Select the **Costs** tab, or look at the cost card on the overview.

You'll see month-to-date spend, the same period last month, the projected
month-end total, the budget state if a budget exists, and a breakdown by
cloud service. Select any figure or **Open in Vantage** to continue.

In Vantage, your Environment or Workspace is a **folder** containing one
**cost report** per cloud account. From there you can:

- filter and group by service, region, resource, or tag;
- view daily and monthly trends across any period;
- compare periods and spot anomalies;
- export to CSV for a grant report or budget review;
- see **savings opportunities**: idle resources, right-sizing, and commitment
  recommendations.

Sign in to Vantage with your NetID (`netid@tamu.edu`) if prompted. Your access
in Vantage comes from your Access Profiles; if you can open a container's
console you can see its costs.

## Set a budget — like, right now

Budgets and alerts are **not** created for you, and none were migrated from
Kion. Create one for every Environment and Workspace you're responsible for:

1. Open the container's **Costs** tab and select **Open in Vantage**.
2. In Vantage, create a **Budget** on the folder for your container.
3. Set the monthly amount you expect and alert thresholds — 80% and 100% are
   sensible defaults.
4. Add the Accountable Owner and at least one engineer as recipients.

That is the single most effective thing you can do about cloud cost. The [Vantage budgets documentation](https://docs.vantage.sh/budgets) has the details.

## Understand your bill

Charges reach your department as a line on the monthly **Technology Services
invoice**, allocated to the Cost Center recorded on each Environment or
Workspace, at the provider's cost with no markup. Vantage is the detail behind
that line. See [Eligibility, billing, and costs](../start/billing.md) for how
billing works and the common causes of surprises.

A few things to know when reconciling:

- **Timing.** Providers usually produce cost data once per day, and some service costs can take 1-3 days to appear in this dataset. Providers finalize a month's charges several days into the next month and may change past charges.
- **Credits and discounts** negotiated at the enterprise level are applied before allocation and may not be visible to you. The Vantage figures reflect what you'll actually be charged.
- **Shared costs**, such as the managed network, may not be charged to you.
- **Provider console totals differ from Vantage** because they may show list price before discounts, or a different time zone or period. Vantage is the figure that will match your invoice.

## Cost ownership

Costs follow the **Cost Center** on the Environment or Workspace. Moving a
cloud account to a different container, or changing a container's Cost
Center, changes who pays. See [How Billing Works](/start/billing#how-billing-works).

## Troubleshooting

**No cost data for an account.** New accounts may take a few days to appear
in Vantage after the first billable usage. A newly provisioned account can
generate charges from platform-enabled services such as logging, security, and
configuration monitoring even before you deploy a workload. If an account
shows no cost, first confirm its exact Vantage scope and reporting period. If
it has been active for several days and still shows nothing despite expected
usage, email us with the account ID.

**The figure looks like it's for the wrong account.** Don't rely on it; send
us the entity URL and the Vantage report URL. A scope error matters more than
a numerical variance.

**Vantage says access denied.** Your Access Profile may not include Vantage,
or you may be signed in to Vantage with a different account. Sign out of
Vantage, open it again from the portal, and use `netid@tamu.edu`. If it
persists, email us with the container name.
