import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://valeriankozmetik.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !['/kvkk/', '/cerez-politikasi/'].some((path) => new URL(page).pathname === path) })],
});
