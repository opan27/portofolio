// Hero dan tabel rekonsiliasi, dari docs/CONTENT.md §2.
// Tabel ini DATA CONTOH, bukan data kantor. Tulisan "Sample data" wajib tetap ada.
import { asset } from './site';

export const hero = {
  name: 'Muhammad Taufan',
  tagline: 'Tech Enthusiast',
  intro:
    'I connect IT operations, infrastructure, and software engineering. I work in IT operations at a fintech company and am going deeper into cloud and DevOps.',
  tableIntro: 'Part of my job is finding out why something does not add up. Try it yourself in this table.',
  buttons: { explore: 'Explore my work', cv: 'Download CV', github: 'GitHub' },
  photo: {
    src: asset('/images/taufan.webp'),
    alt: 'Muhammad Taufan, wearing glasses and a black T-shirt',
  },
} as const;

export interface TrxRow {
  id: string;
  system: number;
  partner: number | null; // null = Missing
  // Baris bermasalah: nilai Partner setelah diperiksa dan penyebabnya
  fix?: { partner: number; cause: string };
}

export const reconciliation = {
  headers: ['Transaction', 'System', 'Partner', 'Status'],
  rows: [
    { id: 'TRX-1041', system: 150000, partner: 150000 },
    { id: 'TRX-1042', system: 75500, partner: 75500 },
    {
      id: 'TRX-1043',
      system: 220000,
      partner: null,
      fix: { partner: 220000, cause: 'TRX-1043 came in after cut-off, so the partner recorded it the next day.' },
    },
    { id: 'TRX-1044', system: 48000, partner: 48000 },
    {
      id: 'TRX-1045',
      system: 310000,
      partner: 301000,
      fix: { partner: 310000, cause: 'TRX-1045 is 9,000 short because the partner had already deducted its fee.' },
    },
  ] as TrxRow[],
  missing: 'Missing',
  matched: 'Matched',
  investigate: 'Investigate',
  total: 'Total',
  offBy: 'Off by ',
  startNote: 'Sample data. 2 transactions do not match yet.',
  oneMore: ' One more to go.',
  allDone: ' Everything matches now.',
  reset: 'Start over',
} as const;

// Format angka dengan pemisah ribuan koma, contoh 803500 -> "803,500".
export const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
