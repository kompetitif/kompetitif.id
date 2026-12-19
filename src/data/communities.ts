export type Community = {
  name: string;
  // Shown on a second line.
  university?: string;
  // Path under static/.
  logo: string;
  url?: string;
};

const communities: Community[] = [
  {
    name: 'Ikatan Alumni TOKI',
    logo: '/img/communities/ia-toki.png',
    url: 'https://alumni.toki.id',
  },
  {
    name: 'Jollybee',
    university: 'BINUS University',
    logo: '/img/communities/jollybee.png',
    url: 'https://jollybee-binus.com',
  },
  {
    name: 'Fun Programming Club',
    university: 'Universitas Indonesia',
    logo: '/img/communities/fpc-ui.png',
  },
];

export default communities;
