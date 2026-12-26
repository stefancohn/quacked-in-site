import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://quackedin.surge.sh',
  integrations: [mdx(), sitemap()],
  build: { format: 'directory' },
  markdown: {
    smartypants: false,
    shikiConfig: { theme: 'github-light', wrap: true },
  },
});
