import type { MetadataRoute } from 'next';
import { episodes, site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/about',
    '/episodes',
    '/topics',
    '/guests',
    '/blog',
    '/contact',
    '/coming-soon',
  ];
  const episodeRoutes = episodes.map((ep) => `/episodes/${ep.slug}`);
  return [...staticRoutes, ...episodeRoutes].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
