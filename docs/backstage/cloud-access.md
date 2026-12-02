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

1. **A scope** — an Environment or Research Workspace. Today the profile
   covers every cloud account allocated to it, including accounts added later.
2. **A role preset** — one of a small, fixed set of roles. Each preset maps to
   the equivalent permission in each provider and to read access in Vantage and Wiz.
   The request form shows the current list.
3. **One or more Groups** — the Entra ID–backed teams whose members get the
   role.

If you are in a Group named on a profile, you can open every console the
profile covers. If you aren't, you can see that the profile exists but not use
it. Membership is managed in the Group's Entra ID group, so adding someone to
the team is all it takes.

:::note More granular profiles are coming
Whole-container scope and fixed presets are what's available today. Profiles
scoped to specific accounts, and roles beyond the presets, are coming soon.
If the current options would grant more than someone should have, see
[when the presets or scope don't fit](#when-the-presets-or-scope-dont-fit)
rather than over-granting.
:::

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
| **Azure** | `portal.azure.com`, signed in, on the subscription summary page | Check the directory switcher if you have other tenants. |
| **GCP** | `console.cloud.google.com` with the project selected | |

:::warning  
We suggest _**against**_ bookmarking the provider's sign-in page or the cloud account landing page. Some URLs expire, and just-in-time (JIT) access will require initiating access in the Cloud Portal first. Instead, bookmark your Environment's page, or a specific Access Profile, and use the provided links.  
:::

## Use the command line

Every provider's CLI supports NetID SSO natively. No access keys, no secrets files.

| Provider | Command | Guide |
| --- | --- | --- |
| AWS | `aws configure sso` once, then `aws sso login --profile <name>` | [AWS → Sign in from the command line](../cloud/aws.md#sign-in-from-the-command-line) |
| Azure | `az login` | [Azure → Sign in from the command line](../cloud/azure.md#sign-in-from-the-command-line) |
| GCP | `gcloud auth login` | [GCP → Sign in from the command line](../cloud/gcp.md#sign-in-from-the-command-line) |

Terraform, Ansible, SDKs, and most tools use the same cached sign-in automatically.

**For pipelines and automation**, never use a person's credentials. Each
provider supports OIDC workload identity federation from GitHub Actions and
other CI systems, so a pipeline can assume a role with no stored secret. Ask
Cloud Services if you need help with the trust configuration.

## Request an Access Profile

The Accountable Owner or a member of the owning Operating Team can add new Access Profiles.

1. Open the Environment or Workspace.
2. Select **Create**, then **Access Profile**.
3. Fill in:
   - **Purpose** — one sentence on who needs this and why.
   - **Container** — the Environment or Workspace.
   - **Access to** — cloud accounts, Vantage, Wiz, or any combination.
   - **Role preset** — administrative or read-only.
   - **Groups** — the teams that should have it.
4. Submit. See [How Changes Work](/backstage#how-changes-work).

Typical pattern for a team: one administrative profile for the core engineers and admins, one read-only profile for managers, auditors, and anyone who needs to look, and then many least-privileged profiles for others with specific job functions.

Add Groups to existing profiles with the right roles and scope, rather than creating near-duplicates.

**Removing a profile** is a template too: follow the delete icon next to an Access Profile to begin the process.

### When the presets or scope don't fit

Two situations aren't covered by the request form yet:

- **You need a role the presets don't offer** — something narrower than
  administrative, or a specialized role for one job function.
- **You need access to some of a container's accounts, not all of them.**

Both are known gaps, and some existing assignments already fall into them.
More granular profiles, including completely custom ones, are coming soon. In the meantime, email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu) with who needs access, to which
accounts, and what they need to do; Cloud Services will create the assignment.  
  
:::warning  
Don't grant an administrative profile across a whole container just because it's the closest available option.  
:::

## Troubleshooting

### I don't see any Access Profiles, or I can't open the console

You can see the container but not use its profiles. Almost always: you aren't
in one of the Groups the profile names.

- Check your own user page in the portal for your group memberships.
- Ask the Operating Team to add you to a group.
- If you think you *are* in the group, make sure you signed in with the right NetID (often,primary versus a secondary or admin account).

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

Until JIT access arrives, ask the Operating Team to add you to an administrative Group for the duration, then remove you. Keep the task in a ticket or chat so there's a record.

### I used the Kion CLI

`aws sso login` replaces it for AWS; see the AWS guide above. There is no single cross-provider CLI; each provider's native tool is the supported path.
