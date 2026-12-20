export type Product = {
  id: string;
  name: string;
  logo: string;
  docs: string;
  github: string;
};

// Products have their own section of the site, in English.
const products: Product[] = [
  {
    id: 'judgels',
    name: 'Judgels',
    logo: '/img/aplikasi/judgels.png',
    docs: '/judgels/docs/introduction',
    github: 'https://github.com/ia-toki/judgels',
  },
  {
    id: 'tcframe',
    name: 'TCFrame',
    logo: '/img/aplikasi/tcframe.png',
    docs: '/tcframe/docs',
    github: 'https://github.com/ia-toki/tcframe',
  },
];

export default products;
