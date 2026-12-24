// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo opan27.github.io dilayani di root, jadi base tetap '/'.
// `site` wajib untuk sitemap, canonical, dan URL gambar Open Graph.
export default defineConfig({
  site: 'https://opan27.github.io',
  base: '/',
  integrations: [sitemap({ filter: (page) => !page.includes('404') })],
});
