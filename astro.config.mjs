import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL dan BASE_PATH diisi workflow deploy. Di lokal situs ada di "/".
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
});
