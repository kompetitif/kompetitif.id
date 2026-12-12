import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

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
      title: 'kompetitif.id',
      logo: {
        alt: 'kompetitif.id',
        src: 'img/logo.svg',
      },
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
        {
          title: 'Komunitas',
          items: [
            {label: 'GitHub', href: 'https://github.com/kompetitif'},
            {label: 'Ikatan Alumni TOKI', href: 'https://alumni.toki.id/'},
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
