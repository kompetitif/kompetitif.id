import type {Plugin} from '@docusaurus/types';
import type {LoadedContent, PropSidebar} from '@docusaurus/plugin-content-docs';
import {toSidebarsProp} from '@docusaurus/plugin-content-docs/lib/props.js';
import products from '../data/products';

export type ProductSidebars = Record<string, PropSidebar>;

// Exposes the docs sidebar of each product to its home page.
export default function productSidebarsPlugin(): Plugin {
  return {
    name: 'product-sidebars',
    allContentLoaded({allContent, actions}) {
      const docs = allContent['docusaurus-plugin-content-docs'];
      const data: ProductSidebars = Object.fromEntries(
        products.map(({id}) => {
          const {loadedVersions} = docs[id] as LoadedContent;
          return [id, toSidebarsProp(loadedVersions[0]).docsSidebar];
        }),
      );
      actions.setGlobalData(data);
    },
  };
}
