// NutriScan dan Dompi, dari docs/CONTENT.md §7.
import { asset } from './site';

export interface Screen {
  src: string;
  alt: string;
}

export const projectsTitle = 'Projects';

export const nutriscan = {
  name: 'NutriScan',
  paragraphs: [
    "My final-year project. Take a photo of a meal and the Android app recognizes the food, then shows its nutrition from Indonesia's official food composition table.",
    'I built it alone: the model, the API, the database, the admin panel, and the mobile app.',
  ],
  stats: [
    { label: 'mAP@50 on test set', value: '91.2%' },
    { label: 'Food classes', value: '11' },
    { label: 'SUS usability', value: '77.75' },
  ],
  stack: 'Flutter, YOLO11, Flask, Express.js, MySQL, React, Docker',
  links: [
    { text: 'View code', href: 'https://github.com/opan27/nutriscan-project-ta' },
    {
      text: 'How I built it',
      href: 'https://www.linkedin.com/posts/muhammad-taufan-1797a7237_yolo11-computervision-deeplearning-ugcPost-7531632858210140160-UZa3/',
    },
  ],
  screensLabel: 'NutriScan screens',
  screens: [
    { src: asset('/images/nutriscan-home.webp'), alt: 'NutriScan home screen with daily calories and quick menu' },
    {
      src: asset('/images/nutriscan-hasil.webp'),
      alt: 'NutriScan scan result: one apple and two oranges detected, with nutrition values',
    },
    { src: asset('/images/nutriscan-log.webp'), alt: 'NutriScan form for logging a meal by portion in grams' },
  ] as Screen[],
  containers: {
    title: 'Runs as separate containers with Docker Compose',
    items: [
      { name: 'Backend', detail: 'Express.js REST API', bg: 'var(--ink)', fg: 'var(--white)' },
      { name: 'AI service', detail: 'Flask and YOLO11', bg: 'var(--blue)', fg: 'var(--white)' },
      { name: 'Database', detail: 'MySQL 8.0', bg: 'var(--yellow)', fg: 'var(--ink)' },
      { name: 'Admin panel', detail: 'React on Nginx', bg: 'var(--white)', fg: 'var(--ink)' },
    ],
  },
  article: {
    heading: 'Research article from this project',
    title:
      'Deteksi Makanan Indonesia dan Estimasi Nutrisi Berbasis TKPI 2017 Menggunakan YOLO11 pada Aplikasi Mobile Android',
    journal: 'Journal Scientific and Applied Informatics (JSAI)',
    // Status tetap Accepted sampai Taufan bilang sudah terbit.
    status: 'Accepted',
    note: 'Publication expected in January 2027',
  },
  video: {
    src: asset('/media/nutriscan-demo.mp4'),
    poster: asset('/media/nutriscan-demo-poster.jpg'),
    label: 'NutriScan demo: a photo of rice and fried tofu, both foods detected, then their nutrition values',
  },
  story: {
    title: 'When young coconut looked like papaya',
    text: 'Early in training, the model mistook young coconut for papaya. Both are round and often served cut in half. I cleaned up the dataset and set a minimum confidence of 60%, so when the model is unsure, the app says it does not recognize the food instead of showing the wrong nutrition.',
  },
} as const;

export const dompi = {
  name: 'Dompi',
  paragraphs: [
    'A personal finance app that works fully offline. No account, no server. The data stays on the phone, locked with a PIN or fingerprint.',
    'It reads a shopping receipt on the device, splits the items by category, and flags it when the total does not match.',
  ],
  stack: 'Flutter, Riverpod, Drift (SQLite), ML Kit',
  links: [
    { text: 'View code', href: 'https://github.com/opan27/dompetku' },
    { text: 'Download for Android', href: 'https://github.com/opan27/dompetku/releases/latest' },
  ],
  mascotLabel: 'Dompi, the app mascot, waving',
  screensLabel: 'Dompi screens',
  screens: [
    { src: asset('/images/dompi-beranda.webp'), alt: 'Dompi home screen with balance, budget, and recent transactions' },
    { src: asset('/images/dompi-struk.webp'), alt: 'Dompi receipt review screen listing scanned items' },
    { src: asset('/images/dompi-statistik.webp'), alt: 'Dompi statistics screen with monthly spending' },
  ] as Screen[],
} as const;
