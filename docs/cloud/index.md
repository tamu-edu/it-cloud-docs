---
title: Choose a Platform
sidebar_label: Choose a Platform
description: How AWS, Azure, and GCP differ at Texas A&M, what each comes with, and how to pick.
---

# Choose a Platform

Texas A&M has enterprise agreements with all three major providers, and the
portal can provision accounts in each. They are more alike than different: every
account gets NetID single sign-on, central logging, Wiz security coverage,
Vantage cost reporting, and at-cost billing to your department. The
differences that matter are below.

## At a glance

| | Amazon Web Services | Microsoft Azure | Google Cloud |
| --- | --- | --- | --- |
| **Unit you receive** | AWS account | Azure subscription | GCP project |
| **TAMU-managed network** | Yes — shared VPCs in `us-east-1` and `us-east-2` with public, private, and campus subnets ready to use | Yes — a private spoke VNet in `South Central US` peered to a hub with firewall, Front Door, Bastion, and ExpressRoute | Not yet — you design your own VPC; contact Cloud Services for guidance |
| **Private connectivity to campus** | Direct Connect, via campus subnets | ExpressRoute, via the hub | Not currently provided |
| **Guardrails** | Service Control Policies | Azure Policy | Organization policies |
| **Console sign-in** | IAM Identity Center with NetID | Entra ID with NetID | Workload identity federation with NetID |
| **CLI sign-in** | `aws sso login` | `az login` | `gcloud auth login` |
| **Sandbox pricing** | Standard | Dev/Test rates | Standard |
| **Best fit at TAMU** | General-purpose infrastructure, web applications, data pipelines, the widest service catalog | Anything Microsoft-adjacent: Entra ID integration, M365 data, .NET, SQL Server, Power Platform; strong PaaS and private networking | Data analytics (BigQuery), machine learning, Kubernetes-native work, Google Workspace integration |

## How to decide

**Follow your dependencies.** If the workload authenticates against Entra ID,
reads from SharePoint, or is written in .NET against SQL Server, Azure removes
friction. If it is a container platform that will run on Kubernetes, GKE is the
most mature option. If it is "a web app with a database and some background
jobs," any of the three works and AWS has the broadest set of examples and
hires.

**Follow your team's skills.** The best platform is the one your people can
operate well. Retraining a team for a marginal technical advantage rarely pays
off.

**Follow your network needs.** If the workload must reach campus systems
privately or must be reachable from campus on a private address, choose AWS or
Azure today. GCP is a good fit for workloads that are self-contained or
internet-facing.

**Follow the vendor.** If you are deploying a vendor product that documents one
platform, use that one. Vendors who say "we support all three" usually mean
"we tested on one."

**When it's a toss-up, pick AWS or Azure.** Both have the managed network, the
longest operational history at Texas A&M, and the most local expertise.

Just remember: _you are not locked in._ The providers' catalogs are so similar that nearly anything can be built in either of them.  
For instance, just because your workload needs to access Entra ID does not mean that it can _only_ run in Azure.  
  
An Environment or Workspace can allocate accounts from more than one provider, and many production systems at the university span more than one. When it makes sense to, you could even pick and choose the best services from each provider to build your own service. Trust us; our Cloud Portal runs this way.

## Platform guides

- **[Amazon Web Services](aws.md)** — what's in every account, how to sign in,
  the managed VPC, and migration guidance.
- **[Microsoft Azure](azure.md)** — subscription baseline, the hub-and-spoke
  network, policies, and service-by-service configuration.
- **[Google Cloud](gcp.md)** — project baseline, sign-in, and current guidance.

## Cloud management

Access, cost, and security for all three platforms are managed through the
[TAMU Cloud Portal](../backstage/index.md). You do not need separate
accounts, consoles, or tools to see spend and findings across providers.
