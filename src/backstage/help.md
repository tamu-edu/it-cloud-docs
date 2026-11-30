# Help and Troubleshooting

Use the most specific support route for the problem:

| Problem | Start here |
| --- | --- |
| Portal sign-in, catalog information, ownership, missing resource, Access Profile mapping | Cloud Operations ([email](mailto:cloudops@tamu.edu) \| [ticket](https://service.tamu.edu/TDClient/36/Portal/Requests/TicketRequests/NewForm?ID=KN84p4nVmJQ_&RequestorType=ServiceOffering)) |
| Wrong Vantage scope or report access | Cloud Operations ([email](mailto:cloudops@tamu.edu) \| [ticket](https://service.tamu.edu/TDClient/36/Portal/Requests/TicketRequests/NewForm?ID=KN84p4nVmJQ_&RequestorType=ServiceOffering)) |
| Missing Wiz coverage, broken link, or portal Wiz error | Cloud Operations ([email](mailto:cloudops@tamu.edu) \| [ticket](https://service.tamu.edu/TDClient/36/Portal/Requests/TicketRequests/NewForm?ID=KN84p4nVmJQ_&RequestorType=ServiceOffering)) |
| A security finding or its remediation | Cloud Security ([email](mailto:cloudsecurity@tamu.edu)) |
| AWS, Azure, or GCP technical operation after access works | The operating team and provider-specific support process |
| Incident, change, or service request tracking | TeamDynamix |

## Submit a Cloud Portal Request

Use the [Cloud Services TeamDynamix request](https://service.tamu.edu/TDClient/36/Portal/Requests/TicketRequests/NewForm?ID=KN84p4nVmJQ_&RequestorType=ServiceOffering) to report an issue with Backstage. Please provide:

- the portal entity name and URL;
- the old Kion Project name, if relevant;
- the provider and account, subscription, or project ID;
- the Access Profile name, Vantage report, or Wiz link involved;
- what you expected;
- what happened, including the exact displayed error;
- the date and approximate time;
- your Texas A&M NetID and operating team.

You can also email [cloudops@tamu.edu](mailto:cloudops@tamu.edu).

> [!CAUTION]
> Never include a password, MFA code, access key, secret, session token, or private vulnerability evidence in a ticket or email.

## Quick Checks

### The portal will not sign me in

- Use the Texas A&M sign-in and your university account.
- Complete the Microsoft Entra MFA prompt.
- Try a private browser window if another Microsoft account session is active.
- Record the time and any error code before contacting support.

### My project is missing

- Search both Environments and Workspaces.
- Search by the old Kion name and known cloud account ID.
- Check for a normalized or updated display name.
- Clear owner and lifecycle filters.

If it remains missing, provide the old project name and provider account IDs.

### My project is present, but I cannot access a cloud account

- Confirm the Access Profile target and role.
- Verify that the provider console opened the expected account.
- Retry after any displayed activation or identity propagation period.
- Send the profile, target ID, provider error, and attempt time.

### A cost or security card is empty

An empty card can mean no data, incomplete coverage, an integration failure, or an authorization problem. Open the detailed Costs or Wiz tab and capture the displayed state. Do not interpret a failure or missing coverage as zero cost or no findings.

### A linked console reports “access denied”

The portal link can be valid even when the vendor's role or identity mapping is not. Do not ask support to make an entity public. Confirm that the expected Entra group and Access Profile are assigned for the target resource.

## Launch Escalation Information

During the Kion transition, prioritize reports that could block:

- access to an existing cloud account;
- discovery of a migrated project;
- cost scope required for a financial review;
- Wiz coverage required for a security or compliance review;
- Kion-dependent automation with no documented replacement.

Include the business impact and required date in the support request. Cloud Services will distinguish migration defects, integration incidents, access requests, and feature gaps so each can be routed to the correct owner.
