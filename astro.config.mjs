// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://coded-by-adhil.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
