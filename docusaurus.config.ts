import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {productPlugins} from './products';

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

  plugins: [
    './src/plugins/homepage.ts',
    './src/plugins/translate.ts',
    ...productPlugins,
  ],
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
          customCss: ['./src/css/custom.css', './src/css/tcframe.css'],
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
          to: '/aplikasi',
          label: 'Aplikasi',
          position: 'left',
          items: [
            {
              to: '/aplikasi',
              label: 'Semua aplikasi',
              activeBaseRegex: '^/aplikasi/?$',
            },
            {to: '/judgels', label: 'Judgels'},
            {to: '/tcframe', label: 'TCFrame'},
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
            {label: 'Aplikasi', to: '/aplikasi'},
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
