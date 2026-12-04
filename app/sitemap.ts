import type { MetadataRoute } from 'next';
import { caseStudies } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.mazhwetu.com';
  const now = new Date();
  return [
    { url: base, lastModified: now },
    { url: `${base}/about`, lastModified: now },
    { url: `${base}/projects`, lastModified: now },
    ...caseStudies.filter((c) => !c.sample).map((c) => ({ url: `${base}/projects/${c.slug}`, lastModified: now })),
  ];
}
