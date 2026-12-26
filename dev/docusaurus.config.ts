import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {productPlugins} from './products';

const config: Config = {
  title: 'Kompetitif Dev',
  tagline: 'Open-source toolkit for running programming contests',
  // The favicon is set in src/theme/Root, because it depends on the product.

  url: 'https://dev.kompetitif.id',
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
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: productPlugins,
  // The base styles are shared with the main site.
  clientModules: ['../src/client/scrolled.ts'],

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          customCss: [
            '../src/css/custom.css',
            './src/css/navbar.css',
            './src/css/tcframe.css',
          ],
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
        {
          type: 'dropdown',
          label: 'Tools',
          position: 'right',
          items: [
            {to: '/judgels', label: 'Judgels'},
            {to: '/tcframe', label: 'TCFrame'},
          ],
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Judgels',
          items: [
            {label: 'Documentation', to: '/judgels/docs/introduction'},
            {label: 'GitHub', href: 'https://github.com/ia-toki/judgels'},
          ],
        },
        {
          title: 'TCFrame',
          items: [
            {label: 'Documentation', to: '/tcframe/docs'},
            {label: 'GitHub', href: 'https://github.com/ia-toki/tcframe'},
          ],
        },
        {
          title: 'Community',
          items: [{label: 'kompetitif.id', href: 'https://kompetitif.id'}],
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
