---
title: Security in Wiz
sidebar_label: Security (Wiz)
description: How Wiz monitors every TAMU cloud account, how findings appear in the portal, and how your team is expected to respond.
---

# Security in Wiz

**Wiz** is the university's cloud security platform. It connects to every AWS
account, Azure subscription, and GCP project the portal provisions and scans
them continuously — agentless — for misconfigurations, vulnerabilities,
exposed secrets, over-privileged identities, and compliance gaps. It is the
system of record for cloud security findings at Texas A&M.

The portal shows a summary of Wiz's view of your Environment or Workspace and
links into Wiz with the right scope. Cloud Services and IT Security & Risk see
the same data across the whole university.

## See your security posture

1. Open an Environment, Workspace, or cloud account.
2. Select the **Wiz** tab, or look at the security card on the overview.

You'll see the Wiz **security score**, open **issues** by severity, counts of
**vulnerabilities** and **compliance findings**, and any **coverage warnings**.
Select a finding or **View all in Wiz** to continue.

In Wiz, your container is a **project**. There you can see each finding's
evidence, the affected resource, the attack path if there is one, and
remediation steps; change a finding's status; and request an exception with
justification.

Sign in to Wiz with your NetID if prompted. Your access comes from your Access
Profiles; if you can open a container's console you can see its findings.

## What's expected of your team

Cloud Services monitors. **Your team remediates.** That's the shared
responsibility model; see [Rules of the road](../start/responsibilities.md).

| Severity | Expectation |
| --- | --- |
| **Critical** | Fix or mitigate promptly. Critical findings on internet-exposed resources will prompt a direct contact from Cloud Security. |
| **High** | Fix in your next change window; don't let them age. |
| **Medium / Low** | Work into normal maintenance; batch them. |

Mark a finding **resolved** in Wiz once you've fixed it (Wiz will verify on
the next scan). If you believe a finding is a false positive or an accepted
risk, request an **exception** in Wiz with the justification; IT Security &
Risk reviews exceptions. Don't silently ignore findings.

Common findings and the usual fix:

| Finding | Fix |
| --- | --- |
| Storage bucket / blob container publicly readable | Block public access; serve through a CDN or signed URLs if content must be public |
| VM with a critical OS vulnerability | Patch. Enable automatic updates. Rebuild from a current image for long-lived VMs. |
| Security group / NSG open to `0.0.0.0/0` on an admin port | Remove the rule; use Bastion, Session Manager, or IAP |
| Secret in environment variable, user data, or source | Rotate the secret, then move it to Secrets Manager / Key Vault / Secret Manager |
| Over-privileged role or identity | Scope the role to what the workload actually calls |
| Unencrypted database or disk | Enable encryption; for most services it's a setting, for some it's a snapshot-and-restore |

## Reading an empty or odd view

"No findings" is only good news when coverage is complete.

| What you see | What it means |
| --- | --- |
| No open findings in a section | Wiz found nothing in that category for this scope |
| **Coverage warning** | Some resources aren't being scanned: a new account not yet connected, a resource type Wiz can't see, or a platform integration problem. Email us. |
| Section failed to load | The portal couldn't reach Wiz for that category. Refresh; if it persists, email us. Check Wiz directly in the meantime. |
| No score | Wiz hasn't scanned yet (new accounts take up to a day) or the scope isn't configured. Email us if it persists past a day. |

## Security versus support

- **A finding and how to fix it:** Wiz, and the operating team.
- **An urgent risk, suspected compromise, or exposed credential:** rotate it
  immediately, then email [cloudsecurity@tamu.edu](mailto:cloudsecurity@tamu.edu)
  and follow the university incident process. Don't wait for a scan.
- **Wiz coverage, scope, links, or the portal's display:**
  [cloudops@tamu.edu](mailto:cloudops@tamu.edu).
- **Who owns a resource:** that's a catalog fact, fixed in the portal, not in
  Wiz.

Don't paste secret values, private evidence, or exploit details into a general
email. Name the entity and finding ID; Cloud Security will take it to a
restricted channel if needed.
