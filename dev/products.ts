import path from 'path';
import type {PluginConfig} from '@docusaurus/types';
import type {Options} from '@docusaurus/plugin-content-docs';

// The docs of each product live in its own repository, which CI checks out into
// products/ at the root of the repository. Set the variables to read them from another checkout.
export const productDirs = {
  judgels: path.resolve(
    __dirname,
    process.env.JUDGELS_DIR ?? '../products/judgels',
  ),
  tcframe: path.resolve(
    __dirname,
    process.env.TCFRAME_DIR ?? '../products/tcframe',
  ),
};

function productDocs(id: keyof typeof productDirs): PluginConfig {
  return [
    '@docusaurus/plugin-content-docs',
    {
      id,
      path: path.join(productDirs[id], 'web/docs'),
      routeBasePath: `${id}/docs`,
      sidebarPath: path.join(__dirname, `sidebars/${id}.ts`),
      editUrl: ({docPath}) =>
        `https://github.com/ia-toki/${id}/edit/master/web/docs/${docPath}`,
    } satisfies Options,
  ];
}

export const productPlugins: PluginConfig[] = [
  productDocs('judgels'),
  productDocs('tcframe'),
  './src/plugins/productSidebars.ts',
];
