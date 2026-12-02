---
title: Start Here
sidebar_label: Start Here
description: What Cloud Services provides, who it is for, and the shortest path to a working cloud account at Texas A&M.
---

# Start Here

Cloud Services, part of Technology Services, operates Texas A&M University's
public cloud program. We hold the university's enterprise agreements with
Amazon Web Services, Microsoft Azure, and Google Cloud; we provision and
govern accounts inside those agreements; and we run the **TAMU Cloud Portal**,
where you request resources, see what you own, open cloud consoles, and track
cost and security.

This site is the reference for that program. It is written for the people who
do the work: developers, system administrators, research computing staff,
principal investigators, and the IT professionals in colleges and divisions who
support them.

## What you get from Cloud Services

- **Accounts you don't have to set up yourself.** Every AWS account, Azure
  subscription, and GCP project is created inside the university's
  organization with identity, logging, security monitoring, and billing
  already connected. You start building, not configuring.
- **Single sign-on everywhere.** You use your NetID and Duo. There are no
  separate cloud passwords, no root or global-administrator credentials to
  protect, and no long-lived access keys to rotate.
- **A managed network when you need one.** AWS and Azure accounts come with
  pre-built, firewall-protected networks connected to campus. You choose a
  subnet; we handle the boundary.
- **Cost and security visibility.** Spend flows into Vantage and findings flow
  into Wiz automatically, scoped to your resources, with no agents or
  connectors for you to install.
- **People who do this all day.** Architecture reviews, migration help, and
  troubleshooting are part of the service, not an add-on.

## Who can use it

Full-time faculty and staff can sign in to the portal and request resources.
Students, postdocs, affiliates, and external collaborators can sign in and
work once a faculty or staff member adds them to an Environment or Workspace.
See [Eligibility, billing, and costs](billing.md).

## The five-minute mental model

Everything in the portal hangs off two kinds of containers:

| You are… | Your container is a… | It represents… |
| --- | --- | --- |
| Running an institutional system or service (a website, an application, an integration, infrastructure for a department) | **Environment** | One deployment tier of that system: sandbox, development, test, staging, or production |
| Doing funded or unfunded research | **Research Workspace** | A research initiative led by a principal investigator |

Cloud accounts (an AWS account, an Azure subscription, a GCP project) are
**Resources** that belong to a container. The people who do day-to-day work
are an **Operating Team**. The permissions those people have in the cloud
consoles are defined by **Access Profiles**. A **Cost Center** says who pays.

That is the whole model. [How the platform is organized](concepts.md) explains
each piece in more depth.

## Your first week

1. **Read [Cloud computing at Texas A&M](../cloud/what_is_cloud_computing.md)**
   if public cloud is new to you or your leadership. It is short, and it
   answers the questions people actually ask.
2. **Read the [rules of the road](responsibilities.md).** There are few, but
   they are not optional, and knowing them up front avoids rework.
3. **[Request an account](request-account.md).** You will create an
   Environment or Research Workspace, then request the cloud account inside
   it. Most requests are approved within one business day.
4. **Sign in and open your console** through an
   [Access Profile](../backstage/cloud-access.md).
5. **Pick your platform guide** — [AWS](../cloud/aws.md),
   [Azure](../cloud/azure.md), or [GCP](../cloud/gcp.md) — and read the
   networking section before you deploy anything that needs a network.
6. **Set a budget alert in [Vantage](../backstage/costs.md)** on day one. Cloud
   bills are easy to understand and easy to forget about.

## When you need a person

Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu), join the **Team - Cloud
Platforms** team in Microsoft Teams, or book a consultation. Details, including
office hours, are on the [Getting help](../backstage/help.md) page.

:::info Moving from Kion?
The TAMU Cloud Portal replaced Kion on December 1, 2026. Kion remains
read-only until January 1, 2027. Start with the
[Kion transition checklist](../backstage/launch-day.md).
:::
