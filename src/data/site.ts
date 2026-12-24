// Path file di public/ harus diawali base (/portofolio). Pakai asset('/images/x.webp').
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (path: string) => `${base}${path}`;

// Metadata, navigasi, About, Contact, dan halaman 404, dari docs/CONTENT.md §0, §1, §3, §10, §11.
export const site = {
  title: 'Muhammad Taufan, IT Operations',
  description:
    'IT operations at a fintech company, going deeper into cloud and DevOps. Projects, experience, and how I work.',
  email: 'opancoganjp1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-taufan-1797a7237',
  github: 'https://github.com/opan27',
  cv: asset('/cv/CV-Muhammad-Taufan-EN.pdf'),
  // Alt gambar Open Graph = alt foto hero (CONTENT §2)
  ogImageAlt: 'Muhammad Taufan, wearing glasses and a black T-shirt',
} as const;

export const nav = {
  logo: 'opanipin',
  links: [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' },
  ],
  cta: { label: 'Contact', id: 'contact' },
} as const;

export const about = {
  title: 'Learn by building, understand by troubleshooting',
  paragraphs: [
    'I started out packing orders in a warehouse, then moved into IT support, fixing hardware, software, and networks. From there I grew into backend development, containers, and infrastructure monitoring.',
    'For me, understanding technology goes beyond writing code. It also means knowing how applications communicate, what infrastructure supports them, and how to trace a problem to its cause.',
  ],
  example: {
    before: 'One example: I got tired of opening a virtual machine just to check or restart a container, so I ',
    link: {
      text: 'set up Portainer',
      href: 'https://www.linkedin.com/posts/muhammad-taufan-1797a7237_waktu-itu-isengg-dan-terfikirkan-setiap-ugcPost-7357621936320860160-48Ab/',
    },
    after: ' and got them all on one dashboard.',
  },
} as const;

export const contact = {
  title: 'Got something that does not add up?',
  text: 'I am open to new IT opportunities, technical projects, and sharing what I know.',
} as const;

export const notFound = {
  title: 'This page does not add up',
  text: 'The address may have changed or been mistyped.',
  button: 'Back to home',
} as const;
