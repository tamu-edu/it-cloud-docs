import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

const quickTasks = [
  {label: 'Open a cloud console through an Access Profile', to: '/backstage/cloud-access'},
  {label: 'Find my Environments and accounts', to: '/backstage/finding-resources'},
  {label: 'Set a budget alert in Vantage', to: '/backstage/costs'},
  {label: 'Fix a Wiz security finding', to: '/backstage/security'},
  {label: 'Pick a subnet in the AWS shared VPC', to: '/cloud/aws/network'},
  {label: 'Connect an Azure service privately', to: '/cloud/azure/network/services'},
  {label: 'Sign in from the CLI with SSO', to: '/backstage/cloud-access#use-the-command-line'},
  {label: 'Understand the rules of the road', to: '/start/responsibilities'},
  {label: 'Join a Texas A&M GitHub organization', to: '/github'},
];

function HomepageHeader() {
  return (
    <header className="hero hero--primary">
      <div className="container">
        <div className="hero__heading-group">
          <span className="hero__superhead">Texas A&amp;M University &middot; Technology Services</span>
          <Heading as="h1" className="hero__title">
            Cloud Services Documentation
          </Heading>
        </div>
        <p className="hero__subtitle">
          How to get, use, and run AWS, Azure, and Google Cloud at Texas A&amp;M:
          accounts, access, networking, cost, and security, all through the
          TAMU Cloud Portal.
        </p>
        <div className={styles.heroActions}>
          <Link className={`button button--lg ${styles.heroButton}`} to="/start">
            Start here
          </Link>
          <a
            className={`button button--lg ${styles.heroButtonSecondary}`}
            href="https://backstage.it.tamu.edu">
            Open the Cloud Portal
          </a>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.title}
      description="Cloud Services documentation for Texas A&M University: AWS, Azure, and Google Cloud accounts, access, networking, cost, and security through the TAMU Cloud Portal.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />

        <section className={styles.quickTasks}>
          <div className="container">
            <Heading as="h2">I want to&hellip;</Heading>
            <p className={styles.sectionIntro}>
              Direct links to the tasks people come here for most.
            </p>
            <ul className={styles.taskGrid}>
              {quickTasks.map((task) => (
                <li key={task.to}>
                  <Link to={task.to}>{task.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container margin-vert--lg">
          <div className={styles.guidanceGrid}>
            <div>
              <Heading as="h2">What Cloud Services provides</Heading>
              <ul>
                <li>
                  <strong>Accounts inside the university&rsquo;s agreements</strong> with
                  NetID single sign-on, central logging, and security monitoring
                  connected on day one.
                </li>
                <li>
                  <strong>A managed network</strong> in AWS and Azure with firewalls and
                  private connectivity to campus already built.
                </li>
                <li>
                  <strong>At-cost billing</strong> to your department&rsquo;s cost center
                  with no markup, and cost reporting in Vantage.
                </li>
                <li>
                  <strong>People</strong> who will review your architecture, plan your
                  migration, and help when something&rsquo;s wrong.
                </li>
              </ul>
              <Link className="button button--outline button--primary" to="/start/concepts">
                How the platform is organized
              </Link>
            </div>
            <div>
              <Heading as="h2">Talk to us</Heading>
              <p>
                Email <a href="mailto:cloudops@tamu.edu">cloudops@tamu.edu</a>, join
                the <strong>Team - Cloud Platforms</strong> team in Microsoft Teams, or
                book a consultation. An hour before you build beats a week after.
              </p>
              <Link className="button button--primary" to="/backstage/help">
                Getting help
              </Link>
              <p className="margin-top--md">
                Moving from Kion? Start with the{' '}
                <Link to="/backstage/launch-day">transition checklist</Link>. Kion
                retires January 1, 2027.
              </p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
