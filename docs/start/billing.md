---
title: Eligibility, Billing, and Costs
sidebar_label: Eligibility & Billing
description: Who can use TAMU cloud services, how cloud spend is billed to your department, and how to keep costs predictable.
---

# Eligibility, Billing, and Costs

## Who is eligible

| Role | Can sign in to the portal | Can request Environments, Workspaces, and accounts | Can be granted cloud access |
| --- | --- | --- | --- |
| Full-time faculty and staff [^1] | Yes | Yes | Yes |
| Students, student workers, graduate assistants | Once added to an Environment or Workspace | No | Yes |
| Postdocs, visiting scholars, affiliates | Once added to an Environment or Workspace | No | Yes |
| External collaborators with a sponsored NetID | Once added to an Environment or Workspace | No | Yes |

"Added to" means placed in a Group that is the container's Operating Team or
is named in one of its Access Profiles. That Group membership is what makes the
portal visible to them. A faculty or staff member must create the container and
grant the access.

There is no application process and no departmental allocation to negotiate.
If you are faculty or staff _with authorization_ to use a cost center, you can have an account today (or tomorrow).

[^1]: <p class="margin-bottom--none">Full-time faculty and staff is defined as an account holder having a [`tamuEduPersonScopedAffiliation`](https://docs.security.tamu.edu/docs/identity-security/attribute-services/attribute/tamuedupersonschema#role-based-scoped-affiliations-tamuedupersonscopedaffiliation) role with:</p>
    - `positionType` of faculty or staff,
    - `employmentStatus` of active, and 
    - `domain` of College Station, Galveston, Qatar, Health, School of Law, Agrilife Extension Service, Agrilife Research, TEES, or TEEX.

## How billing works

Cloud Services passes provider charges through **at cost**. There is currently no markup, platform fee, or minimum.

1. AWS, Azure, and Google bill the university's enterprise agreements monthly for actual consumption.
2. Cloud Services allocates each account's charges to the **Cost Center** (FAMIS account) recorded on its Environment or Workspace.
3. The charges appear as a line on your department's monthly **Technology Services invoice**, alongside your other IT services, and in the billing cycle following the provider's.

Because charges follow the Cost Center on the container, moving an account to
a different Environment or changing the Environment's Cost Center changes who
pays — usually from the start of the current billing period. The Accountable Owner or member of the Operational Team can change the Cost Center; however, we would prefer you email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) to change this so we can verify it will have the effect you expect.

### Enterprise agreement benefits

Because you are inside the university's agreements rather than on a personal
credit card:

- **Discounted rates and credits** negotiated at the enterprise level apply to
  your usage automatically where they exist.
- **Tax exemptions** are already handled.
- **No credit card, no vendor registration, no purchase order** per account.
- **Volume pricing and reserved-capacity programs** are managed centrally. If
  your workload has steady baseline usage, ask us about purchasing commitments for up to 70% savings over pay-as-you-go rates.

### Sandboxes are not free

A sandbox Environment is a normal account on a normal cost center. The sandbox
tier changes the rules (restricted data, one-person team, Azure Dev/Test
pricing) but not who pays. Cloud Services does not currently fund sandboxes or hand out
credits. Budget for your sandbox like any other account. A few dollars a month
is typical for experimentation, but baseline logging, security, and
configuration-monitoring usage can produce charges even while no application
workload is running, and an idle GPU instance can cost hundreds.

### Provider free tiers

AWS, Azure, and Google each give every customer a standing monthly allowance
on many of their services: serverless function invocations, static web
hosting, small NoSQL databases, message queues, CDN transfer, and more. Those
allowances apply to university accounts on the provider's terms.

**Using them is acceptable and welcomed, in production as much as in a
sandbox.** Many of these are real, production-grade services, and a
low-traffic application, a scheduled job, or an internal tool designed around
them can run for very little — sometimes for nothing at all. Building to fit
inside a free allowance is good engineering, not a loophole, and Cloud
Services is glad to help you design for it.

A few things to keep in mind:

- **Allowances are per service and have limits.** Check the provider's current
  free-tier page for the services you use, and know what the rate is once you
  pass the allowance. Set a budget alert anyway; it costs nothing and catches
  the day your usage outgrows the free amount.
- **Some may be shared.** Some allowances are counted once across an entire
  organization, not once per account, so your account may see less than the
  published amount.
- **New-customer offers don't carry over.** Trial credits and "12 months free"
  promotions are tied to new standalone sign-ups and generally aren't
  available inside the university's agreements.

## Keeping costs predictable

Cloud pricing is transparent, metered, and almost entirely under your control.
The teams that get surprised are the ones that never look.

**Do this on day one**

- Open the **Costs** tab on your Environment or Workspace and follow it into
  [Vantage](../backstage/costs.md).
- Create a **budget** with an alert threshold at the monthly amount you
  expect. Any existing budgets were not migrated from Kion and are not pre-created.
- Put the Accountable Owner and at least one engineer on the alert.

**Do this every month**

- Look at and explore the Vantage cost report for each Environment. Five minutes is enough.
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
| Managed databases sized for peak | Right-size after the first month of metrics; use serverless tiers or caching for bursty loads |
| Development databases and clusters running 24×7 | Most dev, and sometimes staging/test workloads, can stop nights and weekends; that is a 65% reduction |

Vantage shows **savings opportunities** — idle resources, right-sizing
candidates, commitment recommendations — for every account. Review them
quarterly.

## Regions

All TAMU cloud resources run in **United States regions**. Specific guidance:

- **AWS:** `us-east-1` (N. Virginia) and `us-east-2` (Ohio) have the
  TAMU-managed network. Other US regions are not allowed.
- **Azure:** `South Central US` (Texas) has the TAMU-managed network and is
  the preferred region. Other US regions maybe be allowed for services without networking; contact Cloud Services before
  deploying elsewhere if you need network connectivity.
- **GCP:** `us-south1` (Texas) is the preferred region. There's currently no TAMU-managed network in any GCP region, but it will be deployed to `us-south1` first. Go ahead and meet us there?

Deploying outside the US is not permitted without a documented exception from Cloud Services and IT Security & Risk.
