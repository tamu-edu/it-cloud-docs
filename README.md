# Cloud Documentation (Public)

This repository builds and publishes the public cloud documentation at
[docs.cloud.tamu.edu](https://docs.cloud.tamu.edu).

The site uses [Docusaurus](https://docusaurus.io/) with Texas A&M branding and
GitHub Actions deployment to GitHub Pages.

## Local development

Node.js 24 and npm are required. Install the lockfile-pinned dependencies and
start the development server:

```bash
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Search indexing only runs
during a production build, so test search with:

```bash
npm run build
npm run serve
```

The VS Code development container installs the same Node version and runs
`npm ci` automatically.

## Editing content

Documentation source lives in `docs/`. Images should be stored near the page
that uses them and referenced with a relative path.

Navigation is defined in `sidebars.js`. Add a page to the appropriate sidebar
when creating new content so it is discoverable in the site navigation.

Supported Markdown features include:

- Docusaurus admonitions (`:::note`, `:::tip`, `:::info`, `:::warning`, and
  `:::danger`)
- Mermaid diagrams in fenced `mermaid` code blocks
- fenced and copyable code samples
- tables, collapsible `<details>` sections, and local images

## Workflow

1. Create a branch from `main`.
2. Add or update files in `docs/`.
3. Update `sidebars.js` if the navigation changes.
4. Run `npm run build`.
5. Open a pull request for review.

Pull requests deploy a versioned preview. Merges to `main` build and publish the
site to the `gh-pages` branch.
