# VPC Policy

A Service Control Policy (SCP) applied to every account in the Texas A&M AWS
Organization prevents the creation of VPCs, subnets, route tables, internet
gateways, NAT gateways, VPN connections, and related networking resources. The
[TAMU-managed VPC](network.md) is the network boundary for the organization,
and this policy is what keeps it that way.

## Why

Texas state law and university policy require that university networks sit
behind a managed, monitored boundary. In AWS, that boundary is the shared VPC:
its firewall, its route tables, and its Direct Connect to campus are operated
and audited by Cloud Services. A VPC created inside an account would bypass all
of it. Rather than audit for that after the fact, the organization makes it
impossible.

## What you will see

Most work is unaffected: EC2, RDS, Lambda, ECS, EKS, and everything else that
takes a subnet parameter works normally against the shared subnets. If you do
hit the policy — most often from a vendor's CloudFormation template or a
Terraform module that creates its own VPC — the error reads:

```
User: ... is not authorized to perform: ec2:CreateVpc ... with an explicit deny
in a service control policy
```

## What to do

- **Point the template at the existing network.** Most templates and modules
  accept an existing VPC ID and subnet IDs as parameters. Use the IDs from the
  [subnet reference](network.md#using-subnets), or look them up by tag with
  the [Terraform snippet](network.md#using-subnet-with-terraform).
- **Ask for help adapting a vendor solution.** If a partner's architecture
  genuinely requires managing its own network — some appliances and
  marketplace products do — email [cloudops@tamu.edu](mailto:cloudops@tamu.edu)
  with the template. We will either adapt it with you or arrange a reviewed
  exception with IT Security & Risk.
- **Need something the shared VPC doesn't have?** Additional subnets, a
  different CIDR, VPC endpoints for a specific service, or peering to another
  account are all requests we can fulfil inside the managed design.
