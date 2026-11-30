# Launch Day Guide

Use this checklist for your first successful visit to the TAMU IT Backstage Portal.

> [!WARNING]
> Do not create any new resources to work around a missing Backstage entity. [Contact Cloud Services](help.md) so the existing resource can be linked and access can be corrected.

## 1. Sign In

1. Open [backstage.it.tamu.edu](https://backstage.it.tamu.edu).
2. Select the Texas A&M University sign-in option.
3. Sign in with your NetID and complete the Microsoft Entra authentication process.

If you cannot sign in, confirm that you are using your Texas A&M account rather than a personal Microsoft account. If the problem continues, open a [support request](help.md).

## 2. Find Your Project

Select **Environments** for operational or business cloud resources, or select **Workspaces** for research resources. Use search and filters to look by:

- the previous Kion Project name;
- the Environment or Workspace display name;
- owner or operating team;
- lifecycle, type, tags, or namespace.

Open the matching entity and confirm its cloud accounts under the **Resources** list. A Kion Project may have a revised display name or may have been consolidated into another Environment or Workspace.

See [Finding Environments and Workspaces](finding-resources.md) for detailed steps and the differences between these entity types.

## 3. Confirm Access

On the Environment or Workspace page, find the **Access Profiles** card. Open the profile that matches the role you need and use its cloud-console link. Access Profiles show the provider, permission level, and other relevant account information.

If a profile is missing, incorrect, or you are denied access in the provider console, use [Accessing Cloud Accounts](cloud-access.md) before contacting support.

## 4. Confirm Costs

Open the **Costs** tab or look at a cost card for the Environment, Workspace, or cloud account. Check the month-to-date total and other figures against Kion and the native cloud provider report for accuracy.

Ensure that the correct cost center or FAMIS account number is associated with the Environment, Workspace, or cloud account.

> [!NOTE]
> Budgets, cost alerts, or cost actions have not yet been transferred from Kion.

Click on any of the Costs or Vantage links to confirm that you have access to Vantage, the new FinOps cost and analysis tool. See [Costs in Vantage](costs.md).

> [!NOTE]
> Not every Environment or Workspace will contain resources that generate costs, and you may not see any Cost or Vantage features. Please report if you believe there should be cost data but it is missing.

## 5. Confirm Security

Open the **Wiz** tab or look at the security cards for the entity. Review its security score, coverage, top issues, vulnerabilities, and available compliance posture. Click on any Wiz link to confirm that you have access. See [Security in Wiz](security.md).

> [!NOTE]
> Not every Environment or Workspace will contain resources that are supported by Wiz, and you may not see any security features. Please report if you believe there should be security data but it is missing.

## 6. Save the New Entry Points

Replace bookmarks and internal documentation that point to Kion with:

- Portal: [https://backstage.it.tamu.edu](https://backstage.it.tamu.edu)
- This documentation: [https://docs.cloud.tamu.edu](https://docs.cloud.tamu.edu)
- Support: [Submit a Cloud Portal request](https://service.tamu.edu/TDClient/36/Portal/Requests/TicketRequests/NewForm?ID=KN84p4nVmJQ_&RequestorType=ServiceOffering)

For the platform consoles, please continue to use portal links from the appropriate Access Profile rather than accessing the consoles directly. Even it this appears to work today, this may not always be true in the future as our security and access controls improve and evolve.

## 7. Address Automation and Saved Work

Kion dashboards, reports, bookmarks, and other customizations are not planned to be migrated. If you have any of these that you wish to preserve, please export and save them before the cutover, or contact our team for help migrating to Backstage.

At launch, a CLI tool will not yet be available for accessing Backstage or cloud accounts. Either use the Backstage web interface or continue using Kion until a CLI tool becomes available.
