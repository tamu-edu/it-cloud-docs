---
title: Get a Cloud Account
sidebar_label: Get a Cloud Account
description: Step-by-step guide to requesting an Environment or Research Workspace and the AWS, Azure, or GCP account inside it.
---

# Get a Cloud Account

Everything is requested in the [TAMU Cloud Portal](https://backstage.it.tamu.edu).
There is no ticket to file and no form outside the portal. The process has two
steps — create a container, then request the account inside it — because the
container is what carries ownership, funding, and access.

:::note Before you start
- You must be full-time faculty or staff to submit requests.
- You need a **cost center** (FAMIS account) that will pay for the account.
  Once an account is provisioned, it can incur usage charges even if you have
  not deployed an application. Provider-native and university-configured
  logging, security, and configuration-monitoring services can generate
  billable usage in the account itself. Cloud Services doesn't provide free
  accounts or credits; only the providers' own
  [free-tier allowances](billing.md#provider-free-tiers) apply.
- You should have read the [rules of the road](responsibilities.md),
  particularly the data classification limits.
- If you are a PI or supporting research, read
  [Research Workspaces](research-workspaces.md) first; the container type is
  different.
:::

## Step 1 — Create an Environment

Skip this step if the Environment already exists. Open it in the portal and go
to [Step 2](#step-2--request-the-cloud-account).

1. Sign in at [backstage.it.tamu.edu](https://backstage.it.tamu.edu) with your
   NetID.
2. Select **Create** in the sidebar, then **Create an Environment**.
3. Fill in the form. The fields that matter most:

   | Field | Guidance |
   | --- | --- |
   | **Display name** | Human-readable, e.g. "Student Portal — Production". You can change it later. |
   | **Deployment tier** | Pick honestly. Production gets the most scrutiny; sandbox is restricted to Public and University Internal data. Do not run production workloads in a "development" Environment to avoid review. |
   | **Operating Team** | The Group whose members will do the work. If your team isn't in the catalog yet, create it first with **Create a Group**. |
   | **Accountable Owner** | The person who answers for this Environment's cost and compliance. For non-sandbox tiers this is typically a manager or director, not the engineer filing the request. |
   | **Cost Center** | Search by FAMIS account number or name. If yours isn't listed, email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) with the account number and we'll register it. |
   | **Data classification** | The *highest* classification you will store or process. Confidential or Critical triggers an additional review; see [rules of the road](responsibilities.md). |

4. Read and accept the **Information Resource Responsibility Agreement**. Your
   acceptance is recorded on the Environment.
5. Select **Create**. 

The Environment appears in the catalog as soon as the request is merged, and a
default Access Profile is created alongside it that gives the Operating Team
read access to Vantage and Wiz. It has no cloud accounts yet. See [How Changes Work](/backstage#how-changes-work) for more information about this process.

## Step 2 — Request the cloud account

1. Open your Environment or Workspace in the portal.
2. Select **Create**, then the template for the provider you want:
   **Request an AWS Account**, **Request an Azure Subscription**, or
   **Request a GCP Project**.
3. Select the Environment or Workspace the account belongs to.
4. Give it a **display name** and a one-paragraph **purpose**. The purpose is
   read by the reviewer and shown to anyone browsing the catalog, so be
   specific: "Hosts the Canvas–Banner grade sync service and its PostgreSQL
   database" is useful; "Dev account" is not. We're an educational institution, after all, so don't be surprised if we start grading you on these in the future.
5. Select **Create**.

Cloud Services reviews the request, normally within one business day. When it
is merged, the platform creates the account inside the university's
organization and connects it to SSO, logging, Vantage, and Wiz. The account's
page in the portal shows a healthy status when it is ready — usually within minutes of merge.  
See [How Changes Work](/backstage#how-changes-work) for more information about this process.

:::tip One container, many accounts
You can request several accounts in the same container, including from
different providers. Access Profiles and cost reporting cover all of them
automatically.
:::

## Step 3 — Grant access

Creating an Environment does not grant cloud-console access, even to the Accountable Owner or the Operating Team. Access is always explicit.

1. Open the Environment or Workspace.
2. Select **Edit** on the Access Profile automatically created for the Operating team, or select **Add Access** to grant additional access.
3. Choose the container, the **role preset**, and the **Groups** that should
   have it. Grant the narrowest role that does the job; most teams use one
   administrative profile for the core people and multiple lesser-privileged profiles
   for everyone else.
4. Submit. Once merged, members of those Groups see the profile on the
   container's page and can open the console from it.

See [Accessing cloud accounts](../backstage/cloud-access.md) for how profiles
work day to day.

## Step 4 — Protect your budget

Open the **Costs** tab on your new account and follow the link into Vantage.
Create a budget with an alert at the amount you expect to spend each month.
Budgets are not created for you at this time. See [Costs in Vantage](../backstage/costs.md).

## What happens if a request is declined

Reviewers rarely decline, but they will if a request is missing a cost center,
names a data classification the tier can't support, or describes a workload
that needs a conversation first (large GPU fleets, controlled data, public
internet exposure of unusual protocols). The reviewer will reach out to explain why and what to change. Resubmit from the same template.

## What you cannot request yourself (yet)

- **Roles beyond the presets, or access to only some of a container's
  accounts.** Access Profiles currently use fixed role presets and cover every
  account in the container. More granular assignments are coming soon; until
  then, email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) with the use case
  rather than over-granting.
- **Split funding allocations.** Today, the entire Environment or Workspace is funded by a single FAMIS account. Tomorrow, we hope to allow splitting by cloud account, tags, resource groups, or other arbitrary criteria. Until then, email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) to discuss any specific requirements.
- **Network changes** in AWS or Azure beyond your own subnets: firewall
  openings, Front Door origins, campus subnet sharing, spoke-to-spoke rules.
  Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu); these are quick but
  reviewed.
- **Account deletion.** Email us. Accounts have deletion protection and a
  closure process.
