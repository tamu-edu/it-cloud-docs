---
title: Finding Your Resources
sidebar_label: Finding Your Resources
description: How to locate your Environments, Workspaces, and cloud accounts in the portal catalog, and how to confirm you've found the right one.
---

# Finding Your Resources

The portal is a catalog, and the catalog is searchable, filterable, and
relational. Once you know which page to start on, finding anything takes a
few seconds.

## Pick the right starting page

| Start at | When |
| --- | --- |
| **Environments** | You're looking for institutional or IT work: an application, a service, departmental infrastructure |
| **Workspaces** | You're looking for research work under a PI |
| **Catalog** | You're not sure, or you want to search everything — accounts, teams, cost centers, systems — at once |
| **Starred** | You've starred the things you use daily (do this; it's the fastest path) |

Every list page has a search box, an **Owned by me** toggle, and filters for
kind, type, lifecycle, owner, tags, and namespace. **Owned by me** shows
containers whose Operating Team or owner Group you belong to, which for most
people is exactly the right list.

The search box in the top bar searches across every entity type.

## Search tips

- **Search by what you know.** Display names, generated names
  (`clen-eit-goodman-internal-001`), AWS account IDs, Azure subscription IDs,
  and GCP project IDs are all indexed.
- **Search by team.** Filter by owner to see everything a Group operates.
- **Search by person.** A user's page lists every Group they are in, and
  each Group's page lists everything it operates and every Access Profile it
  has.
- **Browse the relationships.** From an Environment, its **Resources** list is
  every cloud account it allocates. From a cloud account, **Allocated to**
  takes you back to the Environment. From a System, you see every Environment
  that is a tier of it.

## Confirm you have the right entity

Display names can be similar. Before you act on an Environment or account,
check the page for:

- the **generated name** and, for accounts, the **provider ID** (AWS account
  number, Azure subscription GUID, GCP project ID);
- the **Operating Team** and **Accountable Owner**;
- the **Cost Center**;
- the **deployment tier** (Environments) or **PI** (Workspaces);
- the list of allocated **Resources**.

The provider ID is the one thing that can't be ambiguous.

## If something is missing

1. Clear filters, especially **Owned by me**, and search the **Catalog** page
   by provider ID.
2. Check whether it's in the other container type: research work lives under
   **Workspaces**, not **Environments**.
3. If you expected to own something and don't see it, you may not be in the
   Operating Team's Entra group. Check your own user page for your Group
   memberships.
4. Still missing? Email [cloudops@tamu.edu](mailto:cloudops@tamu.edu) with the
   provider account ID and what you expected to see. Don't create a new account
   to work around it; a missing catalog entry is a fix on our side.

:::info Coming from Kion?
Environments and Workspaces may have different names than the Kion Projects
they replaced, and several Projects may have been consolidated into one.
Search by cloud account ID; it didn't change. See the
[Kion to portal map](coming-from-kion.md).
:::
