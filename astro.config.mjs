// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo `portofolio` dilayani di https://opan27.github.io/portofolio/, jadi semua path memakai base ini.
// `site` wajib untuk sitemap, canonical, dan URL gambar Open Graph.
export default defineConfig({
  site: 'https://opan27.github.io',
  base: '/portofolio',
  integrations: [
    sitemap({
      // Dengan base, Astro memberi halaman utama dua kali (/portofolio dan /portofolio/).
      // Simpan yang berakhiran / (sama dengan canonical) dan buang halaman 404.
      filter: (page) => page.endsWith('/') && !page.includes('404'),
    }),
  ],
});
