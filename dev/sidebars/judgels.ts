import path from 'path';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {productDirs} from '../products';

const {docsSidebar} = require(
  path.join(productDirs.judgels, 'web/sidebars.js'),
);

const sidebars: SidebarsConfig = {
  docsSidebar: [{type: 'link', label: 'Home', href: '/judgels'}, ...docsSidebar],
};

export default sidebars;
