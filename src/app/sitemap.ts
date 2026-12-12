import type { MetadataRoute } from 'next';
import { trails } from '../../data/trails';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-aoqh.vercel.app';

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/explore`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Only HTML pages are listed. API routes (including /api/health, added
  // later) are intentionally excluded, and robots.ts already disallows /api/.
  const trailPages: MetadataRoute.Sitemap = trails.map((trail) => ({
    url: `${siteUrl}/trails/${trail.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...trailPages];
}
