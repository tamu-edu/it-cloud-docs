# Security in Wiz

Wiz is the tool and system of record for cloud security findings, vulnerabilities, coverage, compliance, evidence, and remediation. The TAMU IT Backstage Portal summarizes that posture in the context of the catalog entity and links to the correct Wiz scope.

## Review Security from the Portal

1. Open an Environment, Workspace, or supported Cloud Resource.
2. Review the security summary on the entity page, or select the **Wiz** tab.
3. Review:
   - Wiz Security Score;
   - compliance posture, when a framework is configured;
   - top open security issues;
   - vulnerabilities;
   - compliance findings;
   - coverage warnings.
4. Select a finding or **View all in Wiz** to continue in Wiz.

The portal shows a concise operational summary. Filtering findings, reviewing evidence, changing status, suppressing findings, and remediation happen in Wiz.

## Understand an Empty or Unavailable View

| Portal state | Meaning |
| --- | --- |
| No open findings in a displayed section | Wiz returned no open findings for that category and scope |
| Coverage warning | Some catalog resources are not covered in Wiz, a resource is not linked as expected, or required connector coverage is missing |
| Section error or unavailable result | The portal could not load one or more Wiz categories; this is not a clean result |
| No score or compliance value | Wiz did not return a value for the scope or the entity is not covered as expected |

> [!WARNING]
> "No open findings" does not mean "not vulnerable" when coverage is incomplete or a section failed to load. Resolve coverage and integration errors first.
> Always check Wiz directly for the most accurate and complete security information.

## Investigate in Wiz

Use links from the entity's portal page so Wiz opens the correct project or finding. In Wiz, use the finding evidence, affected resource, severity, status, and remediation guidance to plan action.

Wiz may expose findings that do not all belong to the team viewing a rollup. Use the affected Environment, Workspace, account, and ownership context to route remediation to the operating team.

## Security Versus Support

- Use Wiz for finding evidence, remediation status, and security-system workflow.
- Use the operating team's normal incident or security process for urgent risk.
- Use [Cloud Portal support](help.md) when the catalog scope, Wiz coverage, sign-in, links, or portal display is wrong.

Do not paste secret values, private evidence, or sensitive vulnerability details into a general support request. Describe the affected entity and finding identifier, then use the appropriate restricted channel if sensitive details are needed.

## Troubleshooting

### Wiz does not load

Refresh once and confirm the other portal cards load. If the error remains, include the entity URL, time, and exact error with a support request.

### I can see an entity but not its Wiz data

The catalog, provider integration, and Wiz permissions are separate. The entity can be correct while Wiz coverage, project scope, or your authorization is missing. Report the expected cloud account ID and entity name.

### Findings look correct, but the owner is wrong

Wiz stores and reports security evidence, while the portal supplies ownership and service context. Report the catalog ownership problem through portal support; do not change a finding merely to correct the owner.
