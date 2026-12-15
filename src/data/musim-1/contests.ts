import type {Contest} from '@site/src/components/ContestTimeline';

// In chronological order. Dates are those of the mirrors on TLX.
const contests: Contest[] = [
  {
    name: 'BNPC-HS 2025',
    date: '21 September – 19 Oktober 2025',
    fullName: 'Bina Nusantara Programming Contest for High School',
    organizer: 'BINUS University',
    parts: [
      {label: 'Penyisihan'},
      {label: 'Penyisihan Mirror', slug: 'bnpchs-2025-penyisihan-mirror'},
      {label: 'Final'},
      {label: 'Final Mirror', slug: 'bnpchs-2025-final-mirror'},
    ],
  },
  {
    name: 'OSN 2025 Bidang Informatika',
    date: '8–9 Oktober 2025',
    fullName: 'Olimpiade Sains Nasional Bidang Informatika',
    organizer: 'Puspresnas, bekerja sama dengan TOKI',
    parts: [
      {label: 'Hari 1'},
      {label: 'Hari 2'},
      {label: 'Open Day 1', slug: 'osn-open-2025-day-1'},
      {label: 'Open Day 2', slug: 'osn-open-2025-day-2'},
    ],
  },
  {
    name: 'TROC 42',
    date: '13 Oktober 2025',
    fullName: 'TLX Regular Open Contest',
    organizer: 'Ikatan Alumni TOKI',
    parts: [{label: 'Divisi 1', slug: 'troc-42'}],
  },
  {
    name: 'INC 2025',
    date: '26 Oktober 2025',
    fullName: 'ICPC Asia Jakarta – Indonesia National Contest',
    organizer: 'BINUS University',
    parts: [{label: 'INC'}, {label: 'Mirror', slug: 'inc-2025-mirror'}],
  },
  {
    name: 'ICPC Jakarta 2025',
    date: '23 November 2025',
    fullName: 'ICPC Asia Jakarta Regional Contest',
    organizer: 'BINUS University',
    parts: [
      {label: 'ICPC'},
      {label: 'Mirror', slug: 'icpc-jakarta-2025-mirror'},
    ],
  },
];

export default contests;
