---
title: Rules of the Road
sidebar_label: Rules of the Road
description: The shared-responsibility boundary between Cloud Services and your team, the data you may and may not store, and the handful of non-negotiable requirements.
---

# Rules of the Road

Public cloud is a shared-responsibility model three ways: the provider secures
the hardware and the services, Cloud Services secures the university's
organization and network boundary, and **you** secure what you build inside
your account. This page draws those lines clearly so you know what is handled
for you and what is yours.

## What Cloud Services is responsible for

- The university's enterprise agreements, master accounts, and billing.
- Identity federation: SSO with NetID and Duo on every platform; no local
  users, no root or global-administrator logins.
- Organization-level guardrails: AWS Service Control Policies, Azure Policy
  assignments, GCP organization policies.
- The **managed network** in AWS and Azure — the shared VPCs, hub VNet,
  firewalls, Front Door, Direct Connect / ExpressRoute to campus, and the
  policies that keep traffic inside the boundary.
- Platform-wide logging and audit (CloudTrail, Azure Activity Log, GCP audit
  logs) retained centrally.
- Security monitoring and vulnerability scanning through **Wiz**, connected
  to every account automatically.
- Cost reporting through **Vantage** and allocation to your cost center.
- Account lifecycle: creation, ownership changes, and closure.

## What your team is responsible for

- **Everything you deploy.** Operating systems, containers, application code,
  databases, and the configuration of every managed service you turn on.
- **Patching and hardening** of your compute, following the
  [TAMU Security Controls Catalog](https://docs.security.tamu.edu/) and
  Technology Services endpoint standards.
- **Least-privilege access** within your account: which Groups are in which
  Access Profiles, and the IAM roles your own workloads assume.
- **Data handling:** classification, encryption, backup, and retention.
- **Network configuration inside your allocation:** your subnets, security
  groups / NSGs, route tables, and private endpoints, within the managed
  design.
- **Cost:** budgets, right-sizing, and turning things off.
- **Fixing what Wiz finds.** Cloud Services monitors; your team remediates.
- **Availability and recovery** of your workloads. Multi-AZ, backups, and
  disaster recovery are design decisions you make.

## Data classification

Every Environment and Workspace declares the highest classification of data
it will hold. The classification determines review and controls.

| Classification | Examples | Allowed? | What it means for you |
| --- | --- | --- | --- |
| **Public** | Published research data, public websites, open course materials | Yes | Standard controls |
| **University Internal** | Operational data not meant for the public, internal applications | Yes | Standard controls; the sandbox ceiling |
| **Confidential** | FERPA-protected student records, HIPAA-protected health information, personnel records, most PII | Yes, with review | Cloud Services and IT Security & Risk review the request and may require specific controls (encryption, logging, network isolation, BAA where applicable) before approval |
| **Critical** | Data whose loss or exposure would cause severe institutional harm | Yes, with review | As above, with the most scrutiny |
| **Controlled** | Export-controlled data (ITAR, EAR), CUI, data under a DFARS or NIST 800-171 obligation | **No** | The public cloud program is not accredited for controlled data. Contact [IT Security & Risk](https://docs.security.tamu.edu/) about accredited alternatives. |

Classify honestly and classify up: if a database holds one column of FERPA
data, the Environment is Confidential. Mis-classifying to avoid review is a
policy violation and, more practically, leaves you without the controls you
needed when something goes wrong.

The authority for definitions is the
[Texas A&M data classification standard](https://docs.security.tamu.edu/) in
the Security Controls Catalog.

:::warning Sandboxes may hold only Public and University Internal data
Never put real student, patient, or personnel data in a sandbox, not even a
sample. Use synthetic data.
:::

## The non-negotiables

There are deliberately few hard rules. These are them.

1. **Sign in through the portal.** Console access comes from an Access Profile
   and NetID SSO with Duo. Do not create IAM users, Azure local accounts, or
   GCP service-account keys for people. Workload identities (roles, managed
   identities, workload identity federation) are the right tool for machines.
2. **No root, no Owner, no Org Admin.** The AWS root user, Azure subscription
   Owner at the tenant level, and GCP organization roles are held by Cloud
   Services. Your administrative Access Profile is scoped to your accounts and
   is sufficient for everything you should be doing.
3. **Stay inside the managed network in AWS and Azure.** You may not create
   VPCs, public subnets, public IPs on NICs, NAT gateways, or your own
   gateways; policy will deny it. The managed network has a path for every
   legitimate need, including public internet exposure. See
   [AWS network](../cloud/aws/network.md) and
   [Azure network](../cloud/azure/network/network.md).
4. **US regions only.** See [regions](billing.md#regions).
5. **No controlled data.** See the classification table above.
6. **Leave the platform's resources alone.** Logging, Wiz, and SSO
   integrations in your account are managed by Cloud Services. Deleting or
   modifying them breaks your security coverage and will be flagged.
7. **Every account has a living Accountable Owner and Cost Center.** When
   people leave or funding changes, update the Environment. Orphaned accounts
   are suspended.

Everything else — tagging conventions, architecture patterns, which services
to use — is guidance, not mandate. We'll tell you what works well; you decide.

## Endpoint and workload security

Virtual machines in the cloud are endpoints and are subject to the same
Technology Services standards as any other server: supported operating
systems, patching cadence, logging, and endpoint protection where required.
The authoritative requirements are in the
[Security Controls Catalog](https://docs.security.tamu.edu/) and the
[Endpoint Security](https://docs.security.tamu.edu/docs/endpoint-security/home)
documentation. Wiz covers vulnerability scanning for cloud workloads without
an agent, so you will see findings for unpatched VMs and containers on your
Environment's security page.

## When something goes wrong

- **A security finding:** fix it, then mark it resolved in Wiz. If you believe
  it's a false positive, say so in Wiz with justification.
- **A suspected compromise or exposed credential:** rotate the credential
  immediately, then email [cloudsecurity@tamu.edu](mailto:cloudsecurity@tamu.edu)
  and follow the university's incident reporting process. Do not wait for a
  finding.
- **An unexpected bill:** it's almost always something left running. Find it in
  Vantage, stop it, and set a budget alert. Cloud Services cannot refund
  provider charges, but we can help you find the cause and, for genuine
  provider errors, pursue a credit.

## Formal agreement

When you create an Environment or Workspace, you accept the **Information
Resource Responsibility Agreement**. It restates this page in the form the
university requires and records your acknowledgment on the container. Read it;
it is short.
