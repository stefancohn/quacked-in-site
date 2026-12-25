import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context) {
  const posts = await getCollection('blog');
  return rss({
    title: 'Quacked In Study Blog',
    description:
      'Friendly, practical guides for focusing on your studies, putting your phone in its place, and building a study habit that sticks.',
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
    customData: '<language>en-us</language>',
  });
}
