---
title: Research Workspaces
sidebar_label: For Researchers
description: How principal investigators and research computing staff request and run cloud resources through a Research Workspace.
---

# Research Workspaces

Research has different rhythms from institutional IT: funding arrives per
grant, the people doing the work are students and postdocs who turn over, and
the technical support model ranges from "the lab does everything" to "college
IT runs it for us." A **Research Workspace** is the portal container built for
that reality.

## Who this is for

- **Principal investigators** who need cloud compute, storage, or services for
  a funded or unfunded research initiative.
- **Lab managers and research staff** who operate infrastructure on a PI's
  behalf.
- **College and departmental IT teams** who manage or sponsor research
  infrastructure.
- **Research computing staff** advising faculty on where a workload belongs.

If you are running an institutional *service* for researchers — a shared
platform many labs use — that is usually an [Environment](concepts.md)
operated by an IT team, not a Workspace.

## What a Workspace gives you

- One or more AWS accounts, Azure subscriptions, or GCP projects, inside the
  university's agreements, billed at cost to the grant or departmental account
  you choose.
- SSO for everyone on the project with NetID, including students and postdocs,
  with no separate credentials to manage and no root account to protect.
- Cost reporting scoped to the initiative, so a grant report is a Vantage
  export rather than a spreadsheet exercise.
- Security scanning that satisfies the university's requirements without
  anyone in the lab installing or tuning a tool.
- A named IT sponsor if you want one, without giving up control.

## Choose a stewardship model

The one decision that shapes everything else is who operates the Workspace.

| Model | Day-to-day operations | Best for |
| --- | --- | --- |
| **IT-managed** | A college, department, or central IT team operates the cloud accounts. The lab consumes. | Labs that want to focus on science and have an IT partner willing to run infrastructure |
| **Co-managed** | The lab operates, and an **IT sponsor team** is named as a partner with visibility and the ability to step in. | Labs with a capable student or staff administrator who want a safety net for continuity and incidents |
| **Self-managed** | The lab operates with no IT team involved. | Labs with strong technical capacity and a PI comfortable with full responsibility |

You can change models later. Many labs start co-managed while a student
builds the environment and move to IT-managed when the project reaches steady
state and the student graduates. However, department leadership may choose to limit which stewardship models are available to their faculty and staff.

:::tip The graduation problem
The most common research cloud failure is not technical: the one person who
understood the environment graduates, and the PI inherits a running bill and
no documentation. Co-managed and IT-managed models exist to prevent this by encouraging partnership and collaboration with IT.

If you choose self-managed, make sure at least two people are in the Operating
Team and the Access Profiles at all times.
:::

## Request a Workspace

The PI, or a faculty or staff member acting for the PI, submits the request.

1. Sign in at [backstage.it.tamu.edu](https://backstage.it.tamu.edu).
2. Select **Create**, then **Research Workspace**.
3. Fill in the form:

   | Field | Guidance |
   | --- | --- |
   | **Department** | Your academic department. It supplies the prefix for generated names, e.g. `AGEC` for a Workspace named "AGEC Soil Microbiome". |
   | **Initiative name and description** | The research program this Workspace supports. Think "the grant," not "the server." |
   | **Workspace display name and purpose** | What the resources are for. Be specific; reviewers and your future self will read it. |
   | **Principal Investigator** | Always required, even if someone else is filing the request. |
   | **Technical stewardship** | IT-managed, co-managed, or self-managed, as above. |
   | **Operating Team / IT sponsor team** | Depends on the model. The IT team must already exist in the catalog as an IT-capable Group; your college IT office will know. |
   | **Lab or research group name** | Optional display text if no formal Group exists for the lab. |
   | **Cost Center** | The FAMIS account — grant or departmental — that pays. |
   | **Data classification** | The highest classification of research data involved. Human-subjects data with identifiers is Confidential at minimum. Export-controlled research is **not permitted** on the platform. |

4. Accept the **Information Resource Responsibility Agreement**.
5. Select **Create**.

Then request the cloud accounts inside the Workspace and set up access exactly
as for an Environment: see [Get a cloud account](request-account.md), steps 2
through 4.

## Research data considerations

**Human-subjects data.** Identifiable data from human subjects is Confidential.
If it includes protected health information, HIPAA applies and the Workspace
requires review and a signed BAA, which the university holds with all three
providers. Cloud Services and IT Security & Risk will confirm the controls
your protocol needs before approval. De-identified data per your IRB protocol
is typically University Internal.

**Export-controlled and CUI research.** Projects subject to ITAR, EAR, or a
DFARS/NIST 800-171 clause **cannot** use this platform. Contact
[IT Security & Risk](https://docs.security.tamu.edu/) and your college
research office about accredited environments before you start.

**Data sharing and publication.** Public cloud is excellent for publishing
datasets: object storage with a public read policy, requester-pays buckets
for very large data, and provider open-data programs that can host popular
datasets at no cost to you. Ask us; we've done it before.

**Where the data lives.** US regions only. Most research data belongs in the
same region as the compute that processes it; data egress between regions and
out to the internet is a cost that often catches researchers off guard.

## Cost management for grants

- Create a **Vantage budget** per Workspace the day the first account exists,
  with the monthly burn rate your grant can sustain. Put the PI and the lab
  manager on the alert.
- Use Vantage's export for **grant reporting**; the Workspace scope is the
  initiative, so the report is already the right shape.
- For **compute-heavy work** — simulations, training runs, genomics pipelines —
  ask us about spot/preemptible instances (often 60–90% cheaper), savings
  plans for steady workloads, and whether the campus HPRC clusters are a
  better fit for parts of the pipeline.
- **Turn things off.** The single largest avoidable research cloud cost is
  compute left running between experiments.

## Support

Research Workspaces get the same support as every other container, and Cloud
Services is happy to join a lab meeting to provide advice or information before you
request anything. Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) or book
a consultation; see [Getting help](../backstage/help.md).
