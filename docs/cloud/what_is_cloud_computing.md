---
title: Cloud Computing at Texas A&M
sidebar_label: Cloud at Texas A&M
description: A plain-language explanation of what public cloud is, why the university uses it, what it costs, and when it is and isn't the right choice.
---

# Cloud Computing at Texas A&M

If you have heard "the cloud" described as magic, as a security nightmare, or
as something only startups do, this page is for you. It is written for faculty,
department heads, and IT staff who need to make a decision and want the
plain version.

## What the cloud actually is

Public cloud is **someone else's data center, rented by the hour, with a very
large catalog of ready-made building blocks on top.**

That's it. Amazon, Microsoft, and Google each operate dozens of enormous,
physically secured, redundantly powered facilities. Instead of buying a
server, waiting for it to arrive, racking it, and maintaining it for five
years, you ask for one through a web page or a line of code and have it in
about a minute. When you're done, you give it back and stop paying.

The "building blocks" are what make it more than rented servers. You can rent
a database that is patched, backed up, and replicated for you. A file store
that holds a petabyte with eleven nines of durability. A function that runs
your code when a file arrives and costs nothing when it doesn't. A GPU for an
afternoon. The providers have turned the hard, repetitive parts of
infrastructure into services with a price tag, and that catalog is the real
product.

## Why the university uses it

Texas A&M is a **cloud-first** institution: when a new service is built or an
old one is renewed, public cloud is evaluated as the first option. Not the only
option — plenty of workloads belong on campus or in a research cluster — but
the first one considered. The reasons are practical:

**Speed.** A department can go from "we need a server" to "it's running" in an
afternoon instead of a procurement cycle. Research groups can scale an
analysis to a hundred machines for a day and back to zero.

**Paying for what you use.** On-premises capacity is bought for peak load and
sits idle the rest of the time. Cloud capacity is metered, so a system that is
busy at registration and quiet in July costs what it uses, not what it might
need.

**Resilience that used to be expensive.** Running in multiple data centers,
automatic failover, and off-site backups were once projects. In the cloud they
are checkboxes.

**Not maintaining the undifferentiated parts.** Nobody at Texas A&M needs to be
world-class at power distribution or storage firmware. Letting the provider do
that frees people to work on things that matter to the university.

**Security that is mostly already done.** Cloud providers employ more security
engineers than most universities employ people. The physical and
infrastructure layers are audited against every framework you have heard of.
Your job is to configure what you build correctly, and Cloud Services has
tooling — Wiz — that tells you when you haven't.

## Is it secure?

The honest answer: **the cloud is as secure as you configure it, and it is
easier to configure correctly than a server in a closet.**

The provider secures the facilities, the hardware, and the services. Cloud
Services secures the university's boundary: identity, the network edge,
logging, and monitoring, applied to every account automatically. What remains
for you is the same thing that was always yours — the configuration of your
application and your data — and you now have automated scanning telling you
when you've gotten it wrong.

The well-publicized cloud breaches have almost all been misconfiguration: a
storage bucket set to public, a credential checked into source code. The
guardrails in the TAMU environment close the most common of those by default.
See [Rules of the road](../start/responsibilities.md) for exactly where the
line is.

## Is it expensive?

It can be. So can a server room. The difference is that cloud costs are
**visible, itemized, and adjustable within minutes**, which is the opposite of
most campus infrastructure.

A fair comparison includes everything: the server, the storage, the network
gear, the UPS, the rack, the electricity, the cooling, the support contract,
the staff time, and the fact that you bought for five years of growth on day
one. When the comparison is honest, a steady-state workload is often somewhat
cheaper on premises and a bursty or growing workload is dramatically cheaper
in the cloud. Most university workloads are the second kind.

Three things make cloud costs go wrong:

1. **Leaving things on.** Idle resources cost the same as busy ones. The fix is
   habit and automation: schedules, budgets, alerts.
2. **Treating the cloud like a data center.** Renting a huge server 24×7 and
   running one application on it recreates the worst of both worlds. Use
   managed services, scale to zero, and size for actual load.
3. **Not looking.** The bill arrives monthly, and it reflects decisions made
   weeks earlier. Five minutes in [Vantage](../backstage/costs.md) each month
   prevents nearly every surprise.

Cloud Services bills your department at the provider's cost with no markup,
and the university's enterprise agreements already include negotiated
discounts. See [Eligibility, billing, and costs](../start/billing.md).

## When the cloud is the right answer

Reach for public cloud when the workload is:

- **New.** No sunk cost in hardware, and you can design for the cloud from the
  start.
- **Variable.** Busy at semester start, idle in summer; big for a grant, gone
  when it ends.
- **Internet-facing.** Websites, APIs, and student-facing applications benefit
  from global edge networks and built-in DDoS protection.
- **Data-heavy in a way that benefits from managed services.** Analytics,
  machine learning, large-scale storage, and anything that would otherwise
  need a specialized team.
- **Collaborative across institutions.** Sharing data and compute with
  partners who are not on the campus network.

## When it probably isn't

- **Tightly coupled to campus systems with heavy, constant traffic.** Latency
  and egress costs add up. Consider extending the data to the cloud rather
  than calling back to campus for every request.
- **Export-controlled or CUI research.** The platform is not accredited for
  it; see [rules of the road](../start/responsibilities.md).
- **Large, steady, long-running HPC jobs.** The campus HPRC clusters are often
  a better fit and are already paid for. Cloud shines for burst capacity and
  specialty hardware; talk to both teams.
- **"Lift and shift" of a legacy system with no changes.** It works, but you
  pay data-center prices for cloud flexibility you aren't using. Plan to
  modernize at least the operational pieces — backups, scaling, deployment —
  on the way in.

## Public, private, hybrid

You will hear three terms:

- **Public cloud** — AWS, Azure, GCP. Shared facilities, dedicated accounts,
  metered pricing. This is what Cloud Services provides.
- **Private cloud** — cloud-style self-service on hardware the university owns.
- **Hybrid** — a workload split between the two, usually during a migration or
  because one component must stay on campus.

Most Texas A&M workloads are public cloud with a private connection back to
campus for the pieces that need it; the managed network in AWS and Azure
provides that connection.

## Next steps

- [How the platform is organized](../start/concepts.md) — the five concepts
  you need to use the portal.
- [Get a cloud account](../start/request-account.md) — usually approved
  within one business day.
- [Choose a platform](index.md) — AWS, Azure, or GCP, and how to decide.
- Still unsure? Book a consultation; see [Getting help](../backstage/help.md).
  Architecture conversations before you start are the best use of our time
  and yours.
