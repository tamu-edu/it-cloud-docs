---
title: Microsoft Azure
sidebar_label: Overview
description: What every TAMU Azure subscription includes, how to sign in to the portal and CLI, and where to go next.
---

# Microsoft Azure at Texas A&M

Every Azure subscription that Cloud Services provisions lives in the Texas A&M
Entra ID tenant and under the university's management group hierarchy. It
arrives with identity, a private network, policy guardrails, cost reporting,
and security monitoring connected. This page covers what you receive, how you
get in, and the rules that come with it.

Azure is the natural home for anything that touches the Microsoft estate —
Entra ID groups and app registrations, Microsoft 365 data, SQL Server, .NET,
Power Platform — and its private-networking model (Private Link, Private DNS,
managed PaaS behind private endpoints) is the most complete of the three
providers for institutional applications.

## What's in every subscription

| Capability | What you get | Your part |
| --- | --- | --- |
| **Identity** | The subscription is in the university tenant. Sign-in is your NetID with Duo. Role assignments come from [Access Profiles](../backstage/cloud-access.md). | Don't create local accounts or long-lived service principal secrets for people. Use managed identities for workloads. |
| **Network** | A **spoke virtual network** in `South Central US` with a `/27` address space, peered to the TAMU hub with Azure Firewall, Front Door, shared Bastion, Private DNS, and ExpressRoute to campus. | Design your subnets. See [Azure network](azure/network/network.md). |
| **Guardrails** | Azure Policy assignments that deny public subnets, public IPs, NAT gateways, and gateways, and automatically attach the hub route to every subnet. | Nothing. See [Policies](azure/network/policies.md). |
| **Logging** | The subscription Activity Log is exported centrally. | Enable Diagnostic Settings on your own resources to a Log Analytics workspace you create; the platform doesn't collect your application logs. |
| **Security monitoring** | Wiz connected to the subscription; agentless scanning of every resource, surfaced on your Environment's page. Microsoft Defender for Cloud is **not** enabled by default; Wiz fills that role. | Remediate findings. See [Security in Wiz](../backstage/security.md). |
| **Cost** | Costs allocated to your cost center and reported in Vantage. **Sandbox** Environments receive Azure Dev/Test pricing. | Set a budget. See [Costs in Vantage](../backstage/costs.md). |
| **Tenant and management group roles** | Held by Cloud Services. | Your administrative Access Profile is scoped to your subscription and is sufficient. |

## Sign in to the Azure portal

1. Open your Environment or Workspace in the
   [TAMU Cloud Portal](https://backstage.it.tamu.edu).
2. In the **Access Profiles** card, choose the profile with the role you need.
3. Select **Open Azure Portal**. You land in
   [portal.azure.com](https://portal.azure.com) already signed in with your
   NetID, with the subscription visible.

Because the subscription is in the university tenant, you can also go
directly to [portal.azure.com](https://portal.azure.com) and sign in with
`netid@tamu.edu`. If you have access to subscriptions in other tenants
(personal, another institution), check the directory switcher in the top-right
if you don't see what you expect.

## Sign in from the command line

```bash
az login
az account list --output table
az account set --subscription "<subscription name or id>"
```

`az login` opens a browser for NetID and Duo. Use `az login --use-device-code`
on a machine without a browser. Tokens are cached and refreshed by the CLI;
nothing long-lived is written to disk. Terraform, Bicep, PowerShell (`Connect-AzAccount`),
and the SDKs all use the same cached sign-in.

CI/CD pipelines should **not** use a person's credentials or a client secret.
Use **workload identity federation**: a managed identity or app registration
that trusts your pipeline's OIDC issuer (GitHub Actions, Azure DevOps). No
secret is stored anywhere. Cloud Services can help with the federated
credential configuration.

## Regions

The TAMU-managed network is in **`South Central US`** (Texas), which is also
the lowest-latency region for campus. Build there unless you have a reason not
to. Other US regions are allowed by policy, but your spoke network exists only
in South Central US; a workload in another region that needs VNet
connectivity requires a conversation with Cloud Services first. Regions
outside the United States are not permitted.

## What you should know before you build

- **Your spoke network is private.** Nothing in it is reachable from the
  internet by default, and you cannot create public IPs. Internet-facing web
  applications go behind the shared **Azure Front Door**; other protocols go
  through **Azure Firewall** DNAT. Both are requests to Cloud Services, usually
  turned around in a day. See [Access methods](azure/network/access_methods.md).
- **Your default address space is a `/27`** — 32 addresses, 27 usable after
  Azure's reservations. That is enough for most applications using PaaS with
  private endpoints; it is not enough for a large VM fleet or AKS. Ask for
  more when you request the subscription if you know you'll need it. See
  [Creating subnets](azure/network/creating_subnets.md).
- **PaaS services must be private.** App Service, Functions, Storage, SQL,
  Key Vault, and the rest connect to your VNet through Private Endpoints with
  public access disabled. Private DNS is handled for you. The
  [service configuration](azure/network/services.md) pages give you the exact
  settings and Terraform for each.
- **Use the shared Bastion** for RDP and SSH to VMs. It's already peered and
  requires no setup. See [Azure Bastion](azure/network/services/use_bastion.md).
- **Tag for your own sanity.** There is no mandatory scheme, but `Environment`,
  `Application`, and `Owner` tags make Vantage reports and your own cleanup
  easier. Vantage can group costs by any tag.

## Migrating existing Azure workloads

If you have an existing subscription outside the university's management
groups — in the tenant but unmanaged, or in another tenant — we can bring it
in. Subscriptions already in the tenant can be moved under management with no
downtime; the network migration to the managed hub-and-spoke is the real work.
See [Azure network migration](azure/network/migration.md) and email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu) to plan it.

## In this section

- [Network](azure/network/network.md) — how the managed network works and the
  requirements that come with it.
- [Network design](azure/network/design.md) — the hub-and-spoke architecture
  in detail.
- [Access methods](azure/network/access_methods.md) — reaching private
  resources from campus, the internet, CI/CD, and Bastion.
- [Creating subnets](azure/network/creating_subnets.md) — planning your
  address space.
- [Private endpoints and DNS](azure/network/private_endpoints_dns.md)
- [Policies](azure/network/policies.md) — what's enforced and how to read a
  denial.
- [Network migration](azure/network/migration.md)
- [Service configuration](azure/network/services.md) — App Service, Functions,
  AKS, Container Apps, VMs, Load Balancer, Application Gateway, Bastion, and
  more, each with rules, patterns, and Terraform.
