---
title: Accessing Cloud Accounts
sidebar_label: Accessing Cloud Accounts
description: How Access Profiles grant console and CLI access to AWS, Azure, and GCP, how to request one, and what to do when access doesn't work.
---

# Accessing Cloud Accounts

All cloud-console and CLI access at Texas A&M flows through **Access
Profiles**. There are no IAM users, no Azure local accounts, no downloaded
service-account keys for people, and no root or Owner credentials in anyone's
hands. You sign in with your NetID and Duo, and an Access Profile decides what
you can do once you're in.

## How an Access Profile works

An Access Profile has three parts:

1. **A container** — an Environment or Research Workspace. The profile covers
   every cloud account allocated to it, now and in the future.
2. **A role preset** — one of a small, fixed set of roles. Each preset maps to
   the equivalent permission in each provider (an IAM Identity Center
   permission set in AWS, an RBAC role in Azure, an IAM role in GCP) and to
   read access in Vantage and Wiz. The request form shows the current list.
3. **One or more Groups** — the Entra ID–backed teams whose members get the
   role.

If you are in a Group named on a profile, you can open every console the
profile covers. If you aren't, you can see that the profile exists but not use
it. Membership is managed in the Group's Entra ID group, so adding someone to
the team is all it takes.

:::note Standing access today, just-in-time soon
Today all access is **standing**: being in the Group is being able to sign in.
Cloud Services is moving administrative access to **just-in-time (JIT)** over
the coming months: you'll activate an elevated role for a bounded period when
you need it, with the same Groups and the same profiles. The portal will tell
you when a profile you use has changed modes. Nothing you need to do now.
:::

## Open a console

1. Open the Environment, Workspace, or cloud account in the portal.
2. Find the **Access Profiles** card.
3. Pick the profile with the role you need. Prefer the narrowest one that does
   the job; use read-only for looking and administrative only for changing.
4. Select **Open AWS Console**, **Open Azure Portal**, or **Open GCP Console**.
5. If prompted, complete the NetID sign-in and Duo.

What happens next is provider-specific:

| Provider | Where you land | Notes |
| --- | --- | --- |
| **AWS** | The AWS access portal, listing your accounts and permission sets | Pick the account and role. Sessions are time-limited; sign in again when prompted. |
| **Azure** | portal.azure.com, signed in, with the subscription visible | Check the directory switcher if you have other tenants. |
| **GCP** | console.cloud.google.com with the project selected | |

Bookmark the provider's sign-in page if you like — the AWS access portal URL
is on your profile, and Azure and GCP are their normal URLs — but keep the
portal as your map of *what* you have access to.

## Use the command line

Every provider's CLI supports NetID SSO natively. No access keys, no secrets
files.

| Provider | Command | Guide |
| --- | --- | --- |
| AWS | `aws configure sso` once, then `aws sso login --profile <name>` | [AWS → Sign in from the command line](../cloud/aws.md#sign-in-from-the-command-line) |
| Azure | `az login` | [Azure → Sign in from the command line](../cloud/azure.md#sign-in-from-the-command-line) |
| GCP | `gcloud auth login` | [GCP → Sign in from the command line](../cloud/gcp.md#sign-in-from-the-command-line) |

Terraform, the SDKs, and most tools use the same cached sign-in automatically.

**For pipelines and automation**, don't use a person's credentials. Each
provider supports OIDC workload identity federation from GitHub Actions and
other CI systems, so a pipeline can assume a role with no stored secret. Ask
Cloud Services if you need help with the trust configuration.

## Request an Access Profile

Anyone who is full-time faculty or staff can request a profile; in practice
the Operating Team does.

1. Open the Environment or Workspace.
2. Select **Create**, then **Access Profile**.
3. Fill in:
   - **Purpose** — one sentence on who needs this and why.
   - **Container** — the Environment or Workspace.
   - **Access to** — cloud accounts, Vantage, Wiz, or any combination.
   - **Role preset** — administrative or read-only.
   - **Groups** — the teams that should have it.
4. Submit. The request is reviewed within one business day. When it merges,
   the profile appears on the container and members can open consoles.

Typical pattern for a team: one administrative profile for the engineers who
build and operate, one read-only profile for managers, auditors, and anyone
who needs to look. Add Groups to existing profiles rather than creating
near-duplicates.

**Need a role the presets don't offer?** Email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu) with the task. Custom roles,
permission sets, and Azure role definitions are not self-service.

**Removing a profile** is a template too: **Create** → **Remove Access
Profile**.

## Troubleshooting

### I don't see any Access Profiles, or I can't open the console

You can see the container but not use its profiles. Almost always: you aren't
in one of the Groups the profile names.

- Check your own user page in the portal for your Group memberships.
- Ask the Operating Team to add you to the Entra ID group behind their team.
  Membership changes take effect within about an hour.
- If you think you *are* in the group, make sure you signed in with the right
  NetID (primary versus a secondary or admin account).

### The console opens but says access denied

- **AWS:** make sure you selected the right account and permission set in the
  access portal; profiles can cover several accounts.
- **Azure:** check the directory switcher; you may be in another tenant. Then
  confirm the subscription is listed under **Subscriptions**.
- **GCP:** confirm the project selector shows the right project.
- If you were just added to a Group, wait an hour and retry; identity
  propagation to the providers is not instant.
- Still denied? Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) with the
  profile name, the account/subscription/project ID, the exact error, and the
  time. Never include passwords, MFA codes, session tokens, or keys.

### I need temporary elevated access for one task

Until JIT access arrives, ask the Operating Team to add you to the
administrative Group for the duration, then remove you. Keep the task in a
ticket or chat so there's a record.

### I used the Kion CLI

`aws sso login` replaces it for AWS; see the AWS guide above. There is no
single cross-provider CLI; each provider's native tool is the supported path.
