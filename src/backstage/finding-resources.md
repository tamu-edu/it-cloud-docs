# Finding Environments and Workspaces

Use the portal Catalog as the starting point for finding a Kion Project's new
home.

## Choose the Right View

- Select **Environments** for business, institutional, IT, or other operational
 work.
- Select **Workspaces** for research and lab-related work.
- Use **Catalog** when you are unsure of the kind or want to search all
  supported entity types.

## Find a Previous Kion Project

1. Open the appropriate list page.
2. Enter part of the old project name in search.
3. If the project is not found, clear the search and switch between
   **Environments**, **Workspaces**, and **Catalog**.
4. Filter by owner, lifecycle, type, tags, or namespace.
5. If you find a similar resource, open it and check its cloud account IDs,
   owner, description, and operating team.

You can also use the portal-wide search control to search across entity names
and supporting catalog context.

> [!TIP]
> Star resources you use frequently. The Catalog provides a **Starred** view
> so you can keep a short working list.

## Confirm You Found the Right Entity

On an Environment or Workspace page, verify:

- display name and purpose;
- operating team and accountable owner;
- organizational unit and cost center, when present;
- deployment tier and lifecycle for an Environment;
- allocated cloud Resources and their provider IDs;
- the entity's Access Profiles, Costs, and Wiz integrations.

Some Kion Projects were imported with a normalized name. Compare the underlying
provider account, subscription, or project ID when a name is not an exact
match.

## Understand the Catalog Model

| Entity | Use |
| --- | --- |
| Environment | An operational deployment context for institutional work, such as a dev, staging, or production |
| Workspace | A research or project workspace that groups cloud resources and responsibility |
| Resource | A concrete AWS account, Azure subscription, GCP project, cluster, or other resource |
| System | The technical service or platform to which Environments and Resources may relate |
| Group | An operating or organizational team |
| Access Profile | A named set of cloud permissions and its console destination |

The catalog is relational and multi-dimensional. One technical System may have several Environments,
and a Group may own or operate many entities. The catalog will not reproduce the old Kion Project hierarchy.

## If the Entity Is Missing

Check spelling, namespace, owner filters, and the **Workspace** versus
**Environment** pages first. If the resource is still missing:

1. Identify the provider and cloud account ID.
2. Include the old Kion Project name if known.
3. Include the expected operating team or accountable owner.
4. Submit a [Cloud Portal support request](help.md).

> [!IMPORTANT]
> Do not create a new cloud account to replace a resource that is missing or is not yet represented correctly in the catalog.
