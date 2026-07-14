import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://foxtrot47.dev',
  output: 'static',
  integrations: [sitemap()],
});
