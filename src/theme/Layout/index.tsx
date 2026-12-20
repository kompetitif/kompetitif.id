import {useMemo} from 'react';
import type {ComponentProps, ReactNode} from 'react';
// Not a public API, but the navbar, footer, and page titles all read from it.
import {Context} from '@docusaurus/core/lib/client/docusaurusContext';
import Head from '@docusaurus/Head';
import type {DocusaurusContext} from '@docusaurus/types';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {ThemeConfig} from '@docusaurus/theme-common';
import Layout from '@theme-original/Layout';
import {startRendering} from '@site/src/client/Translate';
import products, {type Product} from '@site/src/data/products';
import useProduct from '@site/src/hooks/useProduct';

function productContext(
  context: DocusaurusContext,
  product: Product,
): DocusaurusContext {
  const {id, name, logo, docs, github} = product;
  const {siteConfig, i18n} = context;
  const themeConfig = siteConfig.themeConfig as ThemeConfig;
  return {
    ...context,
    // Without translations, the interface text is in English.
    codeTranslations: {},
    i18n: {
      ...i18n,
      currentLocale: 'en',
      localeConfigs: {
        ...i18n.localeConfigs,
        en: {
          ...i18n.localeConfigs[i18n.currentLocale],
          label: 'English',
          htmlLang: 'en',
        },
      },
    },
    siteConfig: {
      ...siteConfig,
      title: name,
      themeConfig: {
        ...themeConfig,
        navbar: {
          ...themeConfig.navbar,
          title: name,
          logo: {alt: '', src: logo, href: `/${id}`},
          items: [{href: github, label: 'GitHub', position: 'right'}],
        },
        footer: {
          ...themeConfig.footer,
          links: [
            {
              title: name,
              items: [
                {label: 'Documentation', to: docs},
                {label: 'GitHub', href: github},
              ],
            },
            {
              title: 'More from kompetitif.id',
              items: products
                .filter((other) => other !== product)
                .map((other) => ({label: other.name, to: `/${other.id}`})),
            },
          ],
        },
      },
    },
  };
}

// Gives the pages of a product their own navbar, footer, and title.
export default function LayoutWrapper(
  props: ComponentProps<typeof Layout>,
): ReactNode {
  startRendering();
  const context = useDocusaurusContext();
  const product = useProduct();
  const value = useMemo(
    () => (product ? productContext(context, product) : context),
    [context, product],
  );
  return (
    <Context.Provider value={value}>
      {product && (
        <Head>
          <html lang="en" />
        </Head>
      )}
      <Layout {...props} />
    </Context.Provider>
  );
}
