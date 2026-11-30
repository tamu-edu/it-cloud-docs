# Accessing Cloud Accounts

In Kion, customers selected a Cloud Access Role from a project. In the TAMU IT Backstage Portal, cloud access is assigned through **Access Profiles**.

An Access Profile represents a named role for a provider and is associated with the Environment, Workspace, or Resource that uses it.

## Open a Cloud Console

1. Open the Environment, Workspace, or cloud Resource.
2. Find the **Access Profiles** card.
3. Select the profile for the provider and permission level you need.
4. Review the profile details:
   - provider and target account;
   - role or permission set;
   - access mode;
   - identity groups;
   - console destination.
5. Select **Open AWS Console**, **Open Azure Portal**, or **Open GCP
   Console**.
6. Complete the provider's Texas A&M/Entra sign-in flow if prompted.

Use the narrowest profile that supports your task.

## Request an Access Profile

At launch, the portal does not provides a feature to request access directly. If you need access that is not already listed for you, find the Environment or Workspace's Operational Team and request that they grant you the necessary access through a new Access Profile.

A request feature is planned for a future release.

> [!IMPORTANT]
> Environment or Workspace accountability or ownership only grants access to the portal and associated management tool. It does not grant access to any resources; access to resources must be made explicit through an Access Profile by a member of the operational team.

## Access Is Provider-Specific

After you open a console:

- **AWS** uses the configured IAM Identity Center role or permission set.
- **Azure** uses the role and subscription or scope shown by the profile.
- **GCP** uses the role, project, and organization identity federation shown by the profile.

The portal may show command-line profile information where it is available. Cloud-provider CLIs must still be used for CLI work; the portal does not issue long-lived API keys or replace the provider's command-line tools, which is a different model than Kion.

## Current Access Modes

An Access Profile identifies whether access is standing or time-bounded. The
access model may differ by provider. Follow the on-screen status and any
activation or expiry information shown on the profile.

Do not share a portal session, use another person's browser session, or create
long-lived cloud credentials to work around an access problem.

## Troubleshooting

### I cannot see an Access Profile

- Confirm you opened the correct Environment, Workspace, or Resource.
- Confirm you are signed in with the expected Texas A&M NetID (regular vs. secondary).
- Ask the operating team to verify the expected identity group.
- Submit the expected profile name, entity, provider, and cloud account ID to
  [support](help.md).

### The console opens, but access is denied

Wait for any activation described by the profile to complete, then retry. If
access is still denied, record:

- the Access Profile name;
- the provider account, subscription, or project;
- the displayed provider error;
- the time of the attempt.

and report it to [support](help.md).
Do not include passwords, MFA codes, session tokens, or access keys in the report.

### I need a role not offered by an existing profile

Open a [Cloud Portal support request](help.md) and describe the task, target resource, required role, and duration. Request the minimum access needed for the work.

### I use Kion CLI access

The Kion CLI and Kion-generated credentials are not planned to be supported at launch. Continue to use Kion, or replace them with the provider's supported CLI tools and a profile tied to your Entra identity. If you cannot find a suitable alternative before an official CLI tool is released, include the current Kion command/feature, the job it performs, and the target account in a support request.
