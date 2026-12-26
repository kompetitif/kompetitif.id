import type {ReactNode} from 'react';
import {DocsSidebarProvider} from '@docusaurus/plugin-content-docs/client';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import DocRootLayout from '@theme/DocRoot/Layout';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import products from '@site/src/data/products';
import type {ProductSidebars} from '@site/src/plugins/productSidebars';
import styles from './styles.module.css';

type Props = {
  id: string;
  description: string;
  children: ReactNode;
};

// The home page of a product, with the same sidebar as its docs.
export default function ProductHome({id, description, children}: Props) {
  const {name, logo} = products.find((product) => product.id === id)!;
  const sidebars = usePluginData('product-sidebars') as ProductSidebars;
  return (
    <HtmlClassNameProvider className="mdx-page">
      <Layout title={name} description={description}>
        <DocsSidebarProvider name="docsSidebar" items={sidebars[id]}>
          <DocRootLayout>
            <article className={styles.article}>
              <img className={styles.logo} src={useBaseUrl(logo)} alt="" />
              <MDXContent>{children}</MDXContent>
            </article>
          </DocRootLayout>
        </DocsSidebarProvider>
      </Layout>
    </HtmlClassNameProvider>
  );
}
