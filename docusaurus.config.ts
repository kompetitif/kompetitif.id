import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// A separate site, in the dev directory. Locally, it is run by `npm run start:dev`.
const devUrl =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:3002'
    : 'https://dev.kompetitif.id';

const config: Config = {
  title: 'kompetitif.id',
  tagline: 'Komunitas Pemrograman Kompetitif Indonesia',
  favicon: 'img/favicon.svg',

  url: 'https://kompetitif.id',
  baseUrl: '/',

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

  plugins: ['./src/plugins/homepage.ts'],
  clientModules: ['./src/client/scrolled.ts'],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'Semua tulisan',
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
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Kompetitif',
      logo: {
        alt: 'kompetitif.id',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'dropdown',
          to: '/liga',
          label: 'Liga',
          position: 'left',
          items: [
            {
              to: '/liga',
              label: 'Liga Kompetitif Indonesia',
              activeBaseRegex: '^/liga/?$',
            },
            {to: '/liga/musim-2', label: 'Musim #2'},
            {to: '/liga/musim-1', label: 'Musim #1'},
          ],
        },
        {
          type: 'dropdown',
          to: devUrl,
          target: '_self',
          label: 'CP Tools',
          position: 'left',
          items: [
            {
              to: `${devUrl}/judgels`,
              target: '_self',
              label: 'Judgels',
            },
            {
              to: `${devUrl}/tcframe`,
              target: '_self',
              label: 'TCFrame',
            },
          ],
        },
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
            {label: 'Dev', to: devUrl, target: '_self'},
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
