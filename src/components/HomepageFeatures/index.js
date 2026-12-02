import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import clsx from 'clsx';
import styles from './styles.module.css';

const features = [
  {
    eyebrow: 'New to cloud',
    title: 'Cloud at Texas A&M',
    link: '/cloud/what_is_cloud_computing',
    description:
      'What public cloud actually is, why the university is cloud-first, what it costs, and when it is and isn\u2019t the right choice. Written for decision-makers.',
  },
  {
    eyebrow: 'Get started',
    title: 'Get a Cloud Account',
    link: '/start/request-account',
    description:
      'Create an Environment or Research Workspace, request an AWS, Azure, or GCP account inside it, and grant your team access. Approved within one business day.',
  },
  {
    eyebrow: 'Researchers',
    title: 'Research Workspaces',
    link: '/start/research-workspaces',
    description:
      'The PI\u2019s guide: stewardship models, grant billing, human-subjects and export-control rules, and keeping costs predictable across a project\u2019s life.',
  },
  {
    eyebrow: 'Platform guide',
    title: 'Amazon Web Services',
    link: '/cloud/aws',
    description:
      'What\u2019s in every account, SSO for console and CLI, the shared VPC with campus connectivity, guardrails, and migration into the organization.',
  },
  {
    eyebrow: 'Platform guide',
    title: 'Microsoft Azure',
    link: '/cloud/azure',
    description:
      'Subscription baseline, the hub-and-spoke private network, Front Door and Firewall, policies, and service-by-service configuration with Terraform.',
  },
  {
    eyebrow: 'Platform guide',
    title: 'Google Cloud',
    link: '/cloud/gcp',
    description:
      'Project baseline, SSO for console and gcloud, and current networking guidance for a platform without a managed network yet.',
  },
];

function Feature({eyebrow, title, link, description}) {
  return (
    <div className={clsx('col col--4', styles.cardCol)}>
      <div className={styles.linkedCard}>
        <div className={styles.cardEyebrow}>{eyebrow}</div>
        <Heading as="h2">
          <Link to={link}>{title}</Link>
        </Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {features.map((feature) => (
            <Feature key={feature.link} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
