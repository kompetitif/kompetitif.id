export type Product = {
  id: string;
  name: string;
  logo: string;
  favicon: string;
  docs: string;
  github: string;
};

const products: Product[] = [
  {
    id: 'judgels',
    name: 'Judgels',
    logo: '/img/judgels.svg',
    favicon: '/img/judgels-favicon.svg',
    docs: '/judgels/docs/introduction',
    github: 'https://github.com/ia-toki/judgels',
  },
  {
    id: 'tcframe',
    name: 'TCFrame',
    logo: '/img/tcframe.svg',
    favicon: '/img/tcframe-favicon.svg',
    docs: '/tcframe/docs',
    github: 'https://github.com/ia-toki/tcframe',
  },
];

export default products;
