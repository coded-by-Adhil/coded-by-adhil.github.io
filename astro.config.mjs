// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkHideFillIn from './src/plugins/remark-hide-fill-in.mjs';

export default defineConfig({
  site: 'https://coded-by-adhil.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // The stylesheet is small; inlining it avoids a render-blocking request.
    inlineStylesheets: 'always',
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkHideFillIn] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
