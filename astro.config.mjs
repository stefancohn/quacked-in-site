import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const SITE_UPDATED = '2026-12-26';
const PAGE_PRIORITIES = {
  '/': 1.0,
  '/features/': 0.9,
  '/blog/': 0.9,
  '/download/': 0.8,
  '/support/': 0.7,
  '/press/': 0.5,
  '/contact/': 0.4,
  '/privacy/': 0.2,
  '/terms/': 0.2,
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://quackedin.pages.dev',
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const isArticle = pathname.startsWith('/blog/') && pathname !== '/blog/';
        return {
          ...item,
          lastmod: new Date(isArticle ? '2026-12-25' : SITE_UPDATED),
          changefreq: pathname === '/download/' || pathname === '/blog/' ? 'weekly' : 'monthly',
          priority: PAGE_PRIORITIES[pathname] ?? (isArticle ? 0.8 : 0.5),
        };
      },
    }),
  ],
  build: { format: 'directory' },
  markdown: {
    smartypants: false,
    shikiConfig: { theme: 'github-light', wrap: true },
  },
});
