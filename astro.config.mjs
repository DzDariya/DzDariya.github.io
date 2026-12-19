import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dzdariya.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  server: {
    allowedHosts: ['.e2b.app'],
  },
  build: {
    format: 'directory',
  },
});
