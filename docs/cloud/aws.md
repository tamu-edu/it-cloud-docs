---
title: Amazon Web Services
sidebar_label: Overview
description: What every TAMU AWS account includes, how to sign in to the console and CLI, and where to go next.
---

# Amazon Web Services at Texas A&M

Every AWS account that Cloud Services provisions is a member of the Texas A&M
AWS Organization. It arrives connected to your identity, your network, your
cost center, and the university's security tooling. This page describes what
you receive, how you get in, and the rules that come with it.

## What's in every account

| Capability | What you get | Your part |
| --- | --- | --- |
| **Identity** | IAM Identity Center configured for NetID single sign-on with Duo. Permission sets are assigned through [Access Profiles](../backstage/cloud-access.md). | Don't create IAM users. Use roles for workloads. |
| **Network** | The TAMU-managed VPCs in `us-east-1` and `us-east-2` are shared into your account, with public, private, and (on request) campus subnets in three Availability Zones, protected by a managed firewall with Direct Connect to campus. | Pick a subnet. See [AWS network](aws/network.md). |
| **Guardrails** | Service Control Policies that block VPC creation, leaving US regions, disabling logging, and other actions reserved for the platform. | Nothing. See [account baseline](aws/account_baseline.md) for the list. |
| **Logging** | CloudTrail, AWS Config, and GuardDuty enabled and delivered to a central security account. | Add your own application and VPC Flow Logs as needed; don't modify the platform's. |
| **Security monitoring** | Wiz connected to the account; agentless scanning of every workload, surfaced on your Environment's page. | Remediate findings. See [Security in Wiz](../backstage/security.md). |
| **Cost** | Costs allocated to your cost center and reported in Vantage, scoped to the account and its Environment. | Set a budget. See [Costs in Vantage](../backstage/costs.md). |
| **Root account** | Held by Cloud Services. MFA-protected, unused except for recovery. | Nothing. If a vendor tells you that you need the root user, tell us. |

## Sign in to the console

1. Open your Environment or Workspace in the
   [TAMU Cloud Portal](https://backstage.it.tamu.edu).
2. In the **Access Profiles** card, choose the profile with the role you need.
3. Select **Open AWS Console**. You land in the AWS access portal for the
   university; choose the account and permission set.

You can also bookmark the AWS access portal URL shown on the Access Profile.
Sign in there with your NetID and Duo and you will see every account and role
you have been granted.

Console sessions are time-limited and renewed by signing in again through the
portal. There are no AWS passwords to remember and no MFA devices to register
with AWS; Duo through NetID is your MFA.

## Sign in from the command line

The AWS CLI (v2) and every SDK support IAM Identity Center natively. Configure
once:

```bash
aws configure sso
# SSO session name:  tamu
# SSO start URL:     (copy from your Access Profile in the portal)
# SSO region:        us-east-1
# Then choose the account and role, and name the profile, e.g. "myapp-dev"
```

Then, whenever you need credentials:

```bash
aws sso login --profile myapp-dev
aws s3 ls --profile myapp-dev
```

Set `AWS_PROFILE=myapp-dev` to make it the default for a shell. Credentials
are short-lived and refreshed by the CLI; nothing long-lived is written to
disk. Terraform, the CDK, and the SDKs all pick up the same profile.

:::tip Kion CLI replacement
If you used the Kion CLI to fetch credentials, `aws sso login` replaces it.
The workflow is similar and the credentials are the same standard STS
credentials your tools already understand.
:::

Infrastructure-as-code and CI/CD pipelines should **not** use a person's SSO
credentials. Use an IAM role assumed through OIDC federation — GitHub Actions,
Azure DevOps, and GitLab all support this — so the pipeline has no stored
secret. Cloud Services can help you set up the trust policy.

## Regions

The TAMU-managed network exists in **`us-east-1`** (N. Virginia) and
**`us-east-2`** (Ohio). Build there unless you have a reason not to. Other US
regions are allowed by policy but have no shared VPC, so anything that needs a
network has to go through an exception. Regions outside the United States are
blocked.

In `us-east-1`, use Availability Zones `use1-az1`, `use1-az2`, and `use1-az4`;
the managed subnets are not present in the others. See the subnet reference in
[AWS network](aws/network.md).

## What you should know before you build

- **You will not create a VPC.** The one you need is already there; policy will
  deny the attempt. See [VPC policy](aws/vpc_policy.md). If a vendor's
  CloudFormation template insists on creating networking, we'll help you
  adapt it.
- **Public subnets are genuinely public,** behind the managed firewall. Put load
  balancers and NAT there, not instances with public IPs.
- **Campus subnets are opt-in.** They route privately to campus over Direct
  Connect. Request them only if you need them; see
  [private connectivity](aws/network.md#private-connectivity-to-tamu).
- **Tag for your own sanity.** There's no mandatory scheme, but `Environment`,
  `Application`, and `Owner` tags will make Vantage reports and your own
  cleanup far easier. Vantage can group costs by any tag.
- **Use managed services.** RDS over self-run databases, ECS/Fargate or Lambda
  over fleets of EC2, S3 over EBS for anything that isn't a boot volume. The
  managed version is almost always cheaper once you count the operations.

## Migrating existing AWS workloads

If you have an existing AWS account outside the Texas A&M Organization — on a
departmental card, or in an older program — we can bring it in. The account
keeps its ID and resources; it gains SSO, guardrails, logging, Wiz, and
at-cost billing. Workloads with their own VPCs need a network migration plan;
see [network migration](aws/migration.md). Email
[cloudops@tamu.edu](mailto:cloudops@tamu.edu) to start.

## In this section

- [Account baseline](aws/account_baseline.md) — the guardrails and platform
  resources in every account.
- [Network](aws/network.md) — the shared VPC, subnet reference, and Terraform
  snippets.
- [VPC policy](aws/vpc_policy.md) — what the networking SCP blocks and why.
- [Network migration](aws/migration.md) — moving EC2, RDS, and Redshift into
  the managed VPC.
