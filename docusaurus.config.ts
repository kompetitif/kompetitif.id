import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const PRODUCTION_URL = 'https://kompetitif.id';

// Set SITE_URL to build for another host (e.g. staging).
// Such builds ask search engines not to index them.
const siteUrl = process.env.SITE_URL || PRODUCTION_URL;

const config: Config = {
  title: 'kompetitif.id',
  tagline: 'Komunitas Pemrograman Kompetitif Indonesia',

  url: siteUrl,
  baseUrl: '/',
  noIndex: siteUrl !== PRODUCTION_URL,

  future: {
    v4: true,
    faster: true,
  },

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      {
        // Product docs are added in phase 3, one plugin instance per product.
        docs: false,
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'Semua tulisan',
          // RSS is served at /blog/rss.xml.
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Light mode only.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'kompetitif.id',
      items: [
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/liga', label: 'Liga', position: 'left'},
        {to: '/kontes', label: 'Kontes', position: 'left'},
        {to: '/tentang-kami', label: 'Tentang Kami', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'kompetitif.id',
          items: [
            {label: 'Blog', to: '/blog'},
            {label: 'Liga Kompetitif Indonesia', to: '/liga'},
            {label: 'Kontes', to: '/kontes'},
            {label: 'Tentang Kami', to: '/tentang-kami'},
          ],
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'cpp', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
