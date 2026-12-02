---
title: Google Cloud
sidebar_label: Google Cloud
description: What every TAMU GCP project includes, how to sign in to the console and CLI, and current guidance for networking.
---

# Google Cloud at Texas A&M

Every GCP project that Cloud Services provisions is part of the Texas A&M
Google Cloud organization. It arrives with NetID identity, organization
guardrails, central audit logging, Wiz security monitoring, and Vantage cost
reporting connected, and it is billed at cost to your department.

Google Cloud is a strong choice for data analytics and machine learning
(BigQuery, Vertex AI), for Kubernetes-native platforms (GKE), and for work
that integrates with Google Workspace. Its per-second billing and automatic
sustained-use discounts also make it attractive for bursty compute.

## What's in every project

| Capability | What you get | Your part |
| --- | --- | --- |
| **Identity** | The project is in the university's organization. Sign-in is your NetID with Duo through workload identity federation. IAM bindings come from [Access Profiles](../backstage/cloud-access.md). | Don't create service-account keys for people. Use workload identity for GKE and workload identity federation for external CI/CD. |
| **Guardrails** | Organization policy constraints, including restriction to US regions. | Nothing. |
| **Logging** | Cloud Audit Logs (Admin Activity and Data Access) exported centrally. | Send your application logs to Cloud Logging in your project as you see fit. |
| **Security monitoring** | Wiz connected to the project; agentless scanning surfaced on your Environment's page. | Remediate findings. See [Security in Wiz](../backstage/security.md). |
| **Cost** | Charges allocated to your cost center through the university billing account and reported in Vantage. | Set a budget. See [Costs in Vantage](../backstage/costs.md). |
| **Organization and billing roles** | Held by Cloud Services. | Your administrative Access Profile is scoped to your project and is sufficient. |

## Networking: design your own VPC

Unlike AWS and Azure, **GCP projects do not currently come with a TAMU-managed
network.** You create and manage your own VPC, subnets, firewall rules, and
Cloud NAT inside the project, and there is no private connectivity to campus.

That gives you flexibility and a responsibility. Before you deploy anything
that will accept inbound traffic or needs to reach campus systems, talk to
Cloud Services. We'll review the design with you and point you at the same
security principles the managed networks enforce elsewhere:

- No public IPs on compute instances; use a load balancer for ingress and
  Cloud NAT for egress.
- Private Google Access and Private Service Connect for managed services.
- Firewall rules that deny by default and allow specific sources.
- Cloud Armor in front of anything public.
- IAP TCP forwarding instead of SSH open to the internet.

Managed networking and campus connectivity for GCP are on the Cloud Services
roadmap. If your workload needs them today, AWS or Azure are the right choice;
see [Choose a platform](index.md).

## Sign in to the console

1. Open your Environment or Workspace in the
   [TAMU Cloud Portal](https://backstage.it.tamu.edu).
2. In the **Access Profiles** card, choose the profile with the role you need.
3. Select **Open GCP Console**. You land in
   [console.cloud.google.com](https://console.cloud.google.com) with the
   project selected.

## Sign in from the command line

```bash
gcloud auth login
gcloud config set project <project-id>
gcloud auth application-default login   # for SDKs and Terraform
```

`gcloud auth login` opens a browser for NetID and Duo. Use
`--no-launch-browser` on a headless machine. Tokens are cached and refreshed;
nothing long-lived is written to disk.

CI/CD pipelines should use **workload identity federation** — a service account
that trusts your pipeline's OIDC issuer — rather than a downloaded key. Cloud
Services can help with the workload identity pool configuration.

## Regions

Any **United States** region is allowed. `us-central1` (Iowa) and `us-south1`
(Dallas) are the nearest to campus; `us-south1` has the lowest latency and
`us-central1` the broadest service availability. Regions outside the United
States are blocked by organization policy.

## What you should know before you build

- **Project IDs are permanent and globally unique.** The portal generates one
  from your account name. The display name is yours to change.
- **Enable APIs deliberately.** GCP services are off until their API is
  enabled in the project; this is a feature. Enable what you use.
- **Use managed services.** Cloud SQL over self-run databases, Cloud Run over
  fleets of VMs, GCS over persistent disks for anything that isn't a boot disk.
- **Labels are GCP's tags.** `environment`, `application`, and `owner` labels
  make Vantage reports and cleanup easier.
- **Budgets live in Vantage** for consistency across providers, though you may
  also set a native GCP budget in the project.

## Migrating existing GCP projects

If you have a project outside the university's organization — created on a
personal Google account or a departmental card — we can migrate it in. It
keeps its ID and resources and gains SSO, policy, logging, Wiz, and at-cost
billing. Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu).
