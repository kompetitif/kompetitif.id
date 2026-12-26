import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {productPlugins} from './products';

const config: Config = {
  title: 'Kompetitif Toolkit',
  tagline: 'Open-source tools for running programming contests',
  // The favicon is set in src/theme/Root, because it depends on the product.

  url: 'https://toolkit.kompetitif.id',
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

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        theme: {
          // The base styles are shared with the main site.
          customCss: [
            '../src/css/custom.css',
            './src/css/footer.css',
            './src/css/navbar.css',
            './src/css/tcframe.css',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // A 1200 x 630 screenshot of the homepage hero.
    image: 'img/preview.png',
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
            {to: '/tcframe', label: 'TCFrame'},
            {to: '/judgels', label: 'Judgels'},
          ],
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Tools',
          items: [
            {label: 'TCFrame', to: '/tcframe'},
            {label: 'Judgels', to: '/judgels'},
          ],
        },
      ],
      copyright: 'Brought to you by <a class="footer__link-item" href="https://kompetitif.id">kompetitif.id</a>',
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'cpp', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
