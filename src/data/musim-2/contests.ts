import type {Contest} from '@site/src/components/ContestTimeline';

// In chronological order. Dates are those of the mirrors on TLX.
const contests: Contest[] = [
  {
    name: 'IMPACT 6.0 Final',
    date: '9 Juli 2026',
    fullName: 'Informatics, Mathematics, and Physics Annual Competition',
    organizer: 'Institut Teknologi Bandung (ITB)',
    parts: [
      {label: 'Onsite'},
      {label: 'Mirror', slug: 'impact-2026-final-mirror'},
    ],
    status: 'scored',
  },
  {
    name: 'COMPFEST 18',
    date: '23 Agustus – 27 September 2026',
    fullName: 'Computer Festival',
    organizer: 'Universitas Indonesia (UI)',
    parts: [
      {label: 'Penyisihan JCPC'},
      {label: 'Penyisihan SCPC'},
      {
        label: 'Penyisihan SCPC Mirror',
        slug: 'compfest-18-scpc-penyisihan-mirror',
      },
      {label: 'Final JCPC'},
      {label: 'Final SCPC'},
      {label: 'Final SCPC Mirror', slug: 'compfest-18-scpc-final-mirror'},
    ],
    status: 'scored',
  },
  {
    name: 'BNPCHS 2026 Final',
    date: '6 September 2026',
    fullName: 'Bina Nusantara Programming Contest for High School',
    organizer: 'BINUS University',
    parts: [
      {label: 'Onsite'},
      {label: 'Mirror', slug: 'bnpchs-2026-final-mirror'},
    ],
    status: 'scored',
  },
  {
    name: 'OSN 2026 Bidang Informatika',
    date: '16–17 September 2026',
    fullName: 'Olimpiade Sains Nasional Bidang Informatika',
    organizer: 'Puspresnas, bekerja sama dengan TOKI',
    parts: [
      {label: 'Hari 1'},
      {label: 'Hari 2'},
      {label: 'Open Day 1', slug: 'osn-open-2026-day-1'},
      {label: 'Open Day 2', slug: 'osn-open-2026-day-2'},
    ],
    status: 'scored',
  },
  {
    name: 'INC 2026',
    date: '25 Oktober 2026',
    fullName: 'ICPC Asia Jakarta – Indonesia National Contest',
    organizer: 'BINUS University',
    parts: [{label: 'INC'}, {label: 'Mirror', slug: 'inc-2026-mirror'}],
    status: 'scored',
  },
  {
    name: 'TROC 44',
    date: '9 November 2026',
    fullName: 'TLX Regular Open Contest',
    organizer: 'Ikatan Alumni TOKI',
    parts: [{label: 'TROC', slug: 'troc-44'}],
    status: 'scored',
  },
  {
    name: 'ICPC Jakarta 2026',
    date: '29 November 2026',
    fullName: 'ICPC Asia Jakarta Regional Contest',
    organizer: 'BINUS University',
    parts: [
      {label: 'ICPC'},
      {label: 'Mirror', slug: 'icpc-jakarta-2026-mirror'},
    ],
    status: 'scored',
  },
];

export default contests;
