// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE and BASE are set by the deploy workflow (.github/workflows/deploy.yml).
// - Before a custom domain: SITE=https://<owner>.github.io  BASE=/<repo-name>
// - With a custom domain:   SITE=https://<domain>           BASE=/
// Locally they default to the root, so `npm run dev` just works.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
