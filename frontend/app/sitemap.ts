import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/utils/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_ORIGIN, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_ORIGIN}/events`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_ORIGIN}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_ORIGIN}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_ORIGIN}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_ORIGIN}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}