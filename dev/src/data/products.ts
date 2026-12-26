export type Product = {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  favicon: string;
};

const products: Product[] = [
  {
    id: 'tcframe',
    name: 'TCFrame',
    tagline: 'Test case generation framework',
    logo: '/img/tcframe.svg',
    favicon: '/img/tcframe-favicon.svg',
  },
  {
    id: 'judgels',
    name: 'Judgels',
    tagline: 'Programming contest platform',
    logo: '/img/judgels.svg',
    favicon: '/img/judgels-favicon.svg',
  },
];

export default products;
