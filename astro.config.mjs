import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const demo = process.env.PORTFOLIO_DEMO === '1';

export default defineConfig({
  site: 'https://zackbeveridge.com',
  output: 'static',
  cacheDir: demo ? './node_modules/.astro-demo' : './node_modules/.astro',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: demo ? [] : [sitemap()],
});
