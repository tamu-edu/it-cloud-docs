---
title: Eligibility, Billing, and Costs
sidebar_label: Eligibility & Billing
description: Who can use TAMU cloud services, how cloud spend is billed to your department, and how to keep costs predictable.
---

# Eligibility, Billing, and Costs

## Who is eligible

| Role | Can sign in to the portal | Can request Environments, Workspaces, and accounts | Can be granted cloud access |
| --- | --- | --- | --- |
| Full-time faculty and staff | Yes | Yes | Yes |
| Students, student workers, graduate assistants | Once added to an Environment or Workspace | No | Yes |
| Postdocs, visiting scholars, affiliates | Once added to an Environment or Workspace | No | Yes |
| External collaborators with a sponsored NetID | Once added to an Environment or Workspace | No | Yes |

"Added to" means placed in a Group that is the container's Operating Team or
is named in one of its Access Profiles. That Group membership is what makes the
portal visible to them. A faculty or staff member must create the container and
grant the access.

There is no application process and no departmental allocation to negotiate.
If you are faculty or staff with a cost center, you can have an account today.

## How billing works

Cloud Services passes provider charges through **at cost**. There is no markup,
platform fee, or minimum.

1. AWS, Azure, and Google bill the university's enterprise agreements monthly
   for actual consumption.
2. Cloud Services allocates each account's charges to the **Cost Center**
   (FAMIS account) recorded on its Environment or Workspace.
3. The charges appear as a line on your department's monthly **Technology
   Services invoice**, in the same billing cycle as your other IT services.

Because charges follow the Cost Center on the container, moving an account to
a different Environment or changing the Environment's Cost Center changes who
pays — from the start of the next billing period. Email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu) to change a Cost Center; it is a
reviewed change.

### Enterprise agreement benefits

Because you are inside the university's agreements rather than on a personal
credit card:

- **Discounted rates and credits** negotiated at the enterprise level apply to
  your usage automatically where they exist.
- **Tax-exempt billing** is already handled.
- **No credit card, no vendor registration, no purchase order** per account.
- **Volume pricing and reserved-capacity programs** are managed centrally. If
  your workload has steady baseline usage, ask us about commitments.

### Sandboxes are not free

A sandbox Environment is a normal account on a normal cost center. The sandbox
tier changes the rules (restricted data, one-person team, Azure Dev/Test
pricing) but not who pays. The free-tier and trial credits that providers
advertise to the public generally **do not** apply to accounts inside an
enterprise organization. Budget for your sandbox like any other account; a
few dollars a month is typical for experimentation, but an idle GPU instance
can cost hundreds.

## Keeping costs predictable

Cloud pricing is transparent, metered, and almost entirely under your control.
The teams that get surprised are the ones that never look.

**Do this on day one**

- Open the **Costs** tab on your Environment and follow it into
  [Vantage](../backstage/costs.md).
- Create a **budget** with an alert threshold at the monthly amount you
  expect. Budgets were not migrated from Kion and are not pre-created.
- Put the Accountable Owner and at least one engineer on the alert.

**Do this every month**

- Look at the Vantage report for each Environment. Five minutes is enough.
- Compare the current month against last month. Growth you didn't plan is the
  earliest signal of a mistake: a forgotten test instance, logs with no
  retention policy, an autoscaler with a high ceiling.

**The usual causes of a surprising bill**

| Cause | Prevention |
| --- | --- |
| Compute left running after a test | Schedule shutdowns; use the smallest size that works; in sandboxes, stop instances when you leave for the day |
| Unattached storage: volumes, snapshots, public IPs | Review the Vantage breakdown by service monthly; delete what nothing uses |
| Data egress to the internet | Keep data and compute in the same region; serve large downloads from CDN or object storage |
| Logging and monitoring with no retention policy | Set retention on every log group, bucket, and workspace |
| Managed databases sized for peak | Right-size after the first month of metrics; use serverless tiers for bursty loads |
| Development databases and clusters running 24×7 | Most dev workloads can stop nights and weekends; that is a 65% reduction |

Vantage shows **savings opportunities** — idle resources, right-sizing
candidates, commitment recommendations — for every account. Review them
quarterly.

## Regions

All TAMU cloud resources run in **United States regions**. Specific guidance:

- **AWS:** `us-east-1` (N. Virginia) and `us-east-2` (Ohio) have the
  TAMU-managed network. Other US regions are allowed but have no managed VPC.
- **Azure:** `South Central US` (Texas) has the TAMU-managed network and is
  the default. Other US regions are allowed; contact Cloud Services before
  deploying there if you need network connectivity.
- **GCP:** Any US region.

Deploying outside the US is not permitted without a documented exception from
Cloud Services and IT Security & Risk.
