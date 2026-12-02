// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';
import {DOC_SECTIONS} from './src/sections.js';

const baseUrl = process.env.BASE_URL || '/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TAMU Cloud Documentation',
  tagline: 'Cloud Services documentation for Texas A&M University',
  favicon: 'img/favicon.png',
  url: process.env.SITE_URL || 'https://docs.cloud.tamu.edu',
  baseUrl,
  organizationName: 'tamu-edu',
  projectName: 'it-cloud-docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/tamu-edu/it-cloud-docs/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],
  markdown: {
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        explicitSearchResultPath: true,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchResultContextMaxLength: 80,
        hashed: true,
        indexDocs: true,
        indexBlog: false,
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/TAM-LogoBox.svg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: '',
        logo: {
          alt: 'TAMU Cloud Documentation, home',
          src: 'img/TAM-LogoBox.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'start',
            position: 'left',
            label: DOC_SECTIONS.start,
          },
          {
            type: 'docSidebar',
            sidebarId: 'portal',
            position: 'left',
            label: DOC_SECTIONS.portal,
          },
          {
            type: 'dropdown',
            position: 'left',
            label: 'Platforms',
            items: [
              {type: 'docSidebar', sidebarId: 'aws', label: 'Amazon Web Services'},
              {type: 'docSidebar', sidebarId: 'azure', label: 'Microsoft Azure'},
              {type: 'docSidebar', sidebarId: 'gcp', label: 'Google Cloud'},
              {to: '/cloud', label: 'Choose a platform'},
            ],
          },
          {
            type: 'docSidebar',
            sidebarId: 'github',
            position: 'left',
            label: DOC_SECTIONS.github,
          },
          {
            to: '/backstage/help',
            position: 'right',
            label: 'Get Help',
          },
          {
            href: 'https://backstage.it.tamu.edu/',
            position: 'right',
            label: 'Open Cloud Portal',
            className: 'navbar__portal-button',
          },
        ],
      },
      footer: {
        logo: {
          alt: '',
          src: 'img/TAM-LogoBox.svg',
          width: 100,
          height: 100,
        },
        links: [
          {
            title: 'Other Links',
            items: [
              {
                label: 'IT.tamu.edu',
                href: 'https://it.tamu.edu/',
              },
              {
                label: 'TAMU Cloud Portal',
                href: 'https://backstage.it.tamu.edu/',
              },
              {
                label: 'IT Security & Risk Docs',
                href: 'https://docs.security.tamu.edu/',
              },
              {
                label: 'Kion Archive',
                to: '/archive/kion',
              },
              {
                label: 'Edit these docs',
                href: 'https://github.com/tamu-edu/it-cloud-docs',
              },
            ],
          },
        ],
        copyright:
          `<span>&copy; ${new Date().getFullYear()} ` +
          '<a href="https://www.tamu.edu">Texas A&amp;M University</a></span>' +
          '<span><a href="https://it.tamu.edu/site-policies.php">Site Policies</a></span>' +
          '<span><a href="https://itaccessibility.tamu.edu/">Accessibility</a></span>',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'hcl', 'json', 'python', 'yaml'],
      },
    }),
};

export default config;
