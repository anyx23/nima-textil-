// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// [DOMAINE] : remplacer par le vrai domaine avant la mise en ligne (utilisé par le sitemap et Open Graph).
export default defineConfig({
  site: 'https://nimatextil.vercel.app',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
