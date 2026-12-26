import path from 'path';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {productDirs} from '../products';

// TCFrame has separate sidebars for its docs and API, which its own website links
// from the navbar. Here, they are combined into one.
const {docsSidebar, apiSidebar} = require(
  path.join(productDirs.tcframe, 'web/sidebars.js'),
).default;

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {type: 'link', label: 'Home', href: '/tcframe'},
    ...docsSidebar,
    {type: 'category', label: 'API', items: apiSidebar},
  ],
};

export default sidebars;
