---
title: How the Platform Is Organized
sidebar_label: How It's Organized
description: Environments, Research Workspaces, Resources, Operating Teams, Access Profiles, and Cost Centers, and how they relate.
---

# How the Platform Is Organized

The TAMU Cloud Portal is a catalog. Every cloud account, team, and permission
is an entry in it, and the entries are connected. Once you understand six
entity types, every page in the portal reads the same way.

```mermaid
flowchart LR
    CC[Cost Center] --- ENV
    OT[Operating Team] -->|operates| ENV
    AO[Accountable Owner] -->|accountable for| ENV
    subgraph Container
      ENV[Environment<br/>or Research Workspace]
    end
    ENV -->|allocates| R1[AWS Account]
    ENV -->|allocates| R2[Azure Subscription]
    ENV -->|allocates| R3[GCP Project]
    AP[Access Profile] -->|grants a role on<br/>allocated accounts to| OT
    AP -.->|also grants| V[Vantage]
    AP -.->|also grants| W[Wiz]
```

## Environment

An **Environment** is one deployment tier of an institutional IT system. If
your team runs an application, you typically have a *development*
Environment, maybe a *test* or *staging* Environment, and a *production*
Environment. Each one is its own catalog entry with its own cloud accounts,
its own cost reporting, and its own security posture.

Every Environment records:

| Field | What it means |
| --- | --- |
| **Deployment tier** | `sandbox`, `development`, `test`, `staging`, or `production`. Drives security expectations and, for sandbox, pricing. |
| **Operating Team** | The Group whose members do day-to-day work. Required for every tier except sandbox. |
| **Accountable Owner** | One person who answers for the Environment: its cost, its data, and its compliance. Usually a manager or director. |
| **Cost Center** | The FAMIS account that pays for everything allocated to this Environment. |
| **Data classification** | The highest classification of data the Environment may hold: Public, University Internal, Confidential, or Critical. See [rules of the road](responsibilities.md). |
| **System** | Optionally, the institutional IT system this Environment is a tier of. |

### Sandbox is a special tier

A **sandbox** Environment is for one person's learning and experimentation.
It may hold only Public or University Internal data, it belongs to the shared
`cloud-sandbox` system, and Azure sandboxes get Dev/Test pricing. A sandbox
doesn't need an Operating Team; the portal creates a private one-person team
for you. A sandbox is still a real account on a real cost center — nothing is
free beyond the providers' own
[free-tier allowances](billing.md#provider-free-tiers) — so
[set a budget alert](../backstage/costs.md) the day you get it.

## Research Workspace

A **Research Workspace** (usually just *Workspace*) is the research
counterpart to an Environment. It groups the cloud resources, people, and
funding for a single research initiative under a **Principal Investigator**.

Research work is organized differently from institutional IT: the PI is the
accountable party, the people doing the work may be a lab rather than an IT
team, and the technical support model varies. Workspaces capture that with a
**stewardship model**:

| Model | Who operates it | When to choose it |
| --- | --- | --- |
| **IT-managed** | A college or division IT team | The lab wants IT to run the infrastructure |
| **Co-managed** | The lab, with an **IT sponsor team** on call | The lab is hands-on but wants a safety net |
| **Self-managed** | The lab | The lab has the skills and wants full control |

Workspaces don't have deployment tiers. See
[Research Workspaces](research-workspaces.md) for the PI's guide.

:::tip Environment or Workspace?
Ask who is accountable. If a university *office* or *IT system* owns the work,
it is an Environment. If a *principal investigator* owns the work, it is a
Workspace. When research infrastructure is run by central or college IT as a
service to many labs, that is usually an Environment.
:::

## Resource

A **Resource** is a concrete thing in a cloud provider: an AWS account, an
Azure subscription, a GCP project. Every Resource is *allocated to* exactly
one Environment or Workspace, and that is how it inherits an owner, a cost
center, and access.

One container can hold many Resources, including Resources from different
providers. A production Environment might allocate an AWS account for compute
and an Azure subscription for a Microsoft-dependent integration. You request
each Resource separately, inside the container, through a portal template.

Resource names are generated and permanent. They follow the pattern
`<college>-<unit>-<purpose>-<nnn>`, for example `clen-eit-goodman-internal-001`.
The **display name** is yours to change.

## Operating Team

An **Operating Team** is a Group in the catalog whose members do the
operational work for one or more containers. Teams are backed by Microsoft
Entra ID groups, so membership is managed in one place and flows to every
provider.

Design teams around *who does the work*, not around individual accounts. A
single team — "Engineering IT Systems," say — can operate ten Environments.
When someone joins or leaves the team, their access to all ten follows
automatically.

Teams can be flagged as **IT teams**, which makes them eligible to operate or
sponsor Research Workspaces and lets the portal route support tickets to the
right TeamDynamix queue.

## Access Profile

An **Access Profile** grants a role to one or more Groups on the cloud accounts
allocated to a container. It is the only way anyone gets into a cloud console.

Three properties matter. Two of them are deliberately simple today and will
become more granular:

- **Role.** Today a profile uses a **role preset**: one of a small set of
  fixed roles — administrative or read-only access to the cloud accounts —
  plus read access to Vantage and Wiz. The options shown in the portal's
  request form are the current authoritative list.
- **Scope.** Today a profile applies to *every* Resource allocated to its
  container. Add an Azure subscription to an Environment and the Environment's
  existing profiles cover it.
- **Access mode.** All access is **standing** today: if you are in the Group,
  you have the role. Cloud Services is moving to **just-in-time** access,
  where you activate elevated roles for a bounded period, in the coming
  months. Nothing changes for you until your profile is migrated and the
  portal tells you.

:::note Presets and whole-container scope are a starting point
Fixed presets and whole-container scope don't fit every team. Some existing
role assignments are narrower or more specialized than any preset, and a
profile often shouldn't reach every account in a container — a contractor who
needs one subscription, or a role that makes sense in development but not in
the account holding production data.

More granular assignments — profiles scoped to specific Resources, and roles
beyond the presets — are coming soon. Until then, if a preset or
whole-container scope would grant more than someone should have, don't
over-grant to make it fit: email [cloudops@tamu.edu](mailto:cloudops@tamu.edu)
with what the person or team needs to do, and we'll arrange the assignment.
:::

Being a container's Accountable Owner or being on its Operating Team does
**not** by itself grant cloud access. Access is always explicit. See
[Accessing cloud accounts](../backstage/cloud-access.md).

## Cost Center

A **Cost Center** is a FAMIS account registered in the catalog. Every
Environment and Workspace points to one, and every dollar of cloud spend in
that container is charged to it on the monthly Technology Services invoice.
See [Eligibility, billing, and costs](billing.md).

## How a request becomes reality

Every portal template produces a reviewed change, not an instant click:

1. You submit the form.
2. The portal opens a pull request against the platform's configuration
   repository containing exactly what you asked for.
3. Cloud Services reviews and merges it — within one business day today;
   automatically for most requests in the future.
4. The platform reconciles the merged configuration: the account is created,
   SSO and logging are connected, Vantage and Wiz are enabled, and the
   catalog updates.

You can watch the pull request from the portal task page, and the catalog
entry appears before the underlying cloud resource is fully ready. The
resource is ready when its page shows a healthy status.
