import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

export default function Redirect() {
  return (
    <Layout
      title="Redirected documentation"
      description="You have been redirected from a retired documentation site to the current TAMU Cloud Services Documentation.">
      <main className="container margin-vert--xl">
        <div className="max-w-prose">
          <Heading as="h1">This documentation has moved</Heading>

          <p>
            You have been redirected from a retired documentation site
            (most likely{' '}
            <a href="https://support.cloud.tamu.edu">support.cloud.tamu.edu</a>
            ) to the current <strong>TAMU Cloud Services Documentation</strong>.
          </p>

          <p>
            These docs are kept up to date with the latest guidance for
            AWS, Azure, and Google Cloud at Texas A&amp;M. If you were
            following an old link, it may need to be updated.
          </p>

          <Heading as="h2">What you can do</Heading>
          <ul>
            <li>
              Search the current docs with the search box in the header,
              or browse the <Link to="/">homepage</Link>.
            </li>
            <li>
              If you cannot find what you need, email{' '}
              <a href="mailto:cloudops@tamu.edu">cloudops@tamu.edu</a> and
              mention the page you were trying to reach.
            </li>
          </ul>
        </div>
      </main>
    </Layout>
  );
}
