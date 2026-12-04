import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { TOPIC_SLUGS } from '@/lib/topics';
import { BASE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BASE_URL;
  // Fixed build date to avoid drift between builds
  const lastModified = new Date('2026-10-23');

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    // Homepage
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          bg: `${baseUrl}/bg`,
          en: `${baseUrl}/en`,
          zh: `${baseUrl}/zh`,
          'x-default': `${baseUrl}/bg`,
        },
      },
    });

    // Topic and guide pages
    for (const slug of TOPIC_SLUGS) {
      const languages: Record<string, string> = {
        bg: `${baseUrl}/bg/${slug}`,
        en: `${baseUrl}/en/${slug}`,
        zh: `${baseUrl}/zh/${slug}`,
        'x-default': `${baseUrl}/bg/${slug}`,
      };
      entries.push({
        url: `${baseUrl}/${locale}/${slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: { languages },
      });
    }
  }

  return entries;
}
