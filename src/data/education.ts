// Pendidikan dan kegiatan mengajar, dari docs/CONTENT.md §9.
import { asset } from './site';

export const education = {
  title: 'Education',
  schools: [
    {
      name: 'Universitas Dian Nusantara',
      program: 'Bachelor of Informatics Engineering',
      period: '2023 to 2027 (expected)',
      text: 'I study while working. NutriScan is my final-year project.',
    },
    {
      name: 'SMK Jakarta Pusat 1',
      program: 'Software Engineering, vocational high school',
      period: '2018 to 2021',
      text: 'I took the software track before starting work in 2021.',
    },
  ],
  teaching: {
    title: 'Back at my old school to teach DevOps',
    meta: 'SMK Jakarta Pusat 1, 23 May 2025',
    text: 'For a university community service course, two teammates and I introduced the students to DevOps, a role that is rarely taught at vocational schools. I drew on what I had taught myself and what I had run into at work.',
    link: {
      text: 'View the post',
      href: 'https://www.linkedin.com/posts/muhammad-taufan-1797a7237_devops-softwareengineering-pengabdianmasyarakat-ugcPost-7357607048831778816-zSEY/',
    },
    // Foto sudah dipotong, tanpa muka siswa.
    photo: {
      src: asset('/images/mengajar-devops.webp'),
      alt: 'Muhammad Taufan presenting in a classroom, next to a slide about virtual machines',
    },
  },
} as const;
