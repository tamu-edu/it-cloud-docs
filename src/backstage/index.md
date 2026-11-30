# TAMU IT Backstage Portal

The **TAMU IT Backstage Portal** is the front door for Texas A&M
Enterprise Compute Environment customers. It connects cloud resources,
ownership, support contacts, access, costs, and security information in one
catalog.

The portal is available at [backstage.it.tamu.edu](https://backstage.it.tamu.edu) and uses your Texas A&M NetID through Microsoft Entra ID.

For customers with public cloud accounts, this portal replaces Kion as the place to begin work.

| Task | Where to begin | Feature |
| --- | --- | --- |
| Find a Project | [Backstage](https://backstage.it.tamu.edu) | Find the Environments and Workspaces |
| Open an AWS, Azure, or GCP account | [Backstage](https://backstage.it.tamu.edu) | An Access Profile sends you to the provider console |
| Review spending | [Backstage](https://backstage.it.tamu.edu) | Vantage provides reports and detailed cost analysis |
| Review security and compliance | [Backstage](https://backstage.it.tamu.edu) | Wiz provides findings and remediation information |
| Request support or report a problem | [IT support page](https://www.it.tamu.edu/help/index.html) or [email](mailto:cloudops@tamu.edu) | TeamDynamix tracks the request |

## Start Here

- **Moving from Kion?**
  - Read the [launch day guide](launch-day.md), then use the [Kion to Backstage orientation map](coming-from-kion.md).
- **Looking for a project?**
  - Follow [finding Environments and Workspaces](finding-resources.md).
- **Need cloud-console access?**
  - Use [Access Profiles](cloud-access.md).
- **Checking cost or security?**
  - Continue in [Vantage](costs.md) or [Wiz](security.md).
- **Need help?**
  - See [Help and Troubleshooting](help.md).

## What the Portal Provides

The portal's launch capabilities include:

- A searchable catalog of Environments, Workspaces, cloud accounts, services,
  cost centers, teams, and Access Profiles.
- Clear ownership and operational contacts for catalog resources.
- Cloud-provider console links associated with the Access Profiles you can use.
- Cost summaries and deep links into Vantage.
- Security summaries, compliance information, and deep links into Wiz.
- Guided requests for provisioning new supported resources and granting access profiles.

### Imported Data and Differences

Existing customers and resources have been imported, but because Backstage uses a substantially different organizing model than previous used, some details may have changed or be incorrectly imported. Some notable differences include:  
  
- **Account Consolidations**: Cloud accounts from different providers that are clearly in service to the same university function were combined under a new consolidated Environment or Workspace. Previously, these accounts may have had their own distinct Kion Project.
- **Name and Title Renames**: Environments and Workspaces use a more human-friendly name than their Kion Project predecessors. Most cloud account resources have not been renamed, but can be by request.
- **Operational Teams**: Rather than each Environment or Workspace getting its own set of groups, identical groups across accounts and providers have been consolidated into a core set of reusable groups, called Operational Teams.
  
> [!IMPORTANT]
> If an expected item is not visible or is incorrectly configured, use the [support guide](help.md) to let us know as soon as you notice the issue.

More information can be found in the [Kion to Backstage orientation map](coming-from-kion.md).

## Launch and Kion Retirement

The Backstage portal will launch the week of **December 1, 2026**. Kion will remain available for a limited transition period and is scheduled to retire on **January 1, 2027**.

Please compare your existing Kion Projects and cloud accounts with the imported resources in the Backstage portal to ensure accuracy and completeness, and verify that any Kion features you rely on are available and correctly configured in Backstage. [Let us know](help.md) promptly if you notice any discrepancies.

The previous Kion documentation remains available in the [Kion archive](../archive/kion/kion.md) for reference and is no longer maintained.
