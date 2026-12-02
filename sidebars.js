// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  start: [
    'start/index',
    'cloud/what_is_cloud_computing',
    'start/concepts',
    'start/request-account',
    'start/billing',
    'start/responsibilities',
    'start/research-workspaces',
    'cloud/index',
    {
      type: 'link',
      label: 'Getting Help',
      href: '/backstage/help',
    },
  ],

  portal: [
    'backstage/index',
    'backstage/finding-resources',
    'backstage/using-the-portal',
    'backstage/cloud-access',
    'backstage/costs',
    'backstage/security',
    'backstage/help',
    {
      type: 'category',
      label: 'Moving from Kion',
      collapsed: true,
      items: ['backstage/launch-day', 'backstage/coming-from-kion'],
    },
  ],

  aws: [
    'cloud/aws',
    'cloud/aws/account_baseline',
    {
      type: 'category',
      label: 'Network',
      link: {type: 'doc', id: 'cloud/aws/network'},
      items: ['cloud/aws/vpc_policy', 'cloud/aws/migration'],
    },
  ],

  azure: [
    'cloud/azure',
    {
      type: 'category',
      label: 'Network',
      link: {type: 'doc', id: 'cloud/azure/network/network'},
      items: [
        'cloud/azure/network/design',
        'cloud/azure/network/access_methods',
        'cloud/azure/network/creating_subnets',
        'cloud/azure/network/private_endpoints_dns',
        'cloud/azure/network/policies',
        'cloud/azure/network/migration',
      ],
    },
    {
      type: 'category',
      label: 'Service Configuration',
      link: {type: 'doc', id: 'cloud/azure/network/services'},
      items: [
        'cloud/azure/network/services/connect_app_service',
        'cloud/azure/network/services/connect_azure_functions',
        'cloud/azure/network/services/connect_container_app',
        'cloud/azure/network/services/connect_container_instances',
        'cloud/azure/network/services/connect_aks',
        'cloud/azure/network/services/connect_vm',
        'cloud/azure/network/services/use_bastion',
        'cloud/azure/network/services/connect_load_balancer',
        'cloud/azure/network/services/connect_app_gateway',
      ],
    },
  ],

  gcp: ['cloud/gcp'],

  github: [
    'github/index',
    {
      type: 'category',
      label: 'Organizations and Teams',
      items: ['github/organizations', 'github/teams', 'github/guidelines'],
    },
    {
      type: 'category',
      label: 'Features and Education',
      items: ['github/advanced_features', 'github/education'],
    },
    {
      type: 'category',
      label: 'Migration and FAQ',
      items: ['github/migrating', 'github/migration_tool', 'github/faqs'],
    },
  ],

  archive: [
    {
      type: 'category',
      label: 'Kion (Archived)',
      link: {type: 'doc', id: 'archive/kion/kion'},
      items: [
        {
          type: 'category',
          label: 'Getting Started',
          link: {type: 'doc', id: 'archive/kion/features/getting_started'},
          items: [
            'archive/kion/features/access_roles',
            'archive/kion/features/finances',
            'archive/kion/features/cloud_management',
            'archive/kion/features/key_features',
            'archive/kion/features/user_group_management',
            'archive/kion/features/compliance',
            'archive/kion/features/savings_opportunities',
            'archive/kion/features/troubleshooting_and_support',
            'archive/kion/features/cli',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
