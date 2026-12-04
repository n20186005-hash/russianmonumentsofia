import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import {
  getTopic,
  topicExists,
  topicAlternates,
  TOPIC_SLUGS,
  type TopicLocale,
} from '@/lib/topics';
import { BASE_URL, HTML_LANG, OG_LOCALE } from '@/lib/site';
import { getVisitInfo } from '@/lib/nearby';
import TopicPage from '@/components/TopicPage';

export function generateStaticParams() {
  const params: { locale: string; slug: string[] }[] = [];
  for (const locale of routing.locales) {
    for (const slug of TOPIC_SLUGS) {
      params.push({ locale, slug: slug.split('/') });
    }
  }
  return params;
}

// Unknown topic paths must 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const slugStr = slug.join('/');
  const topic = getTopic(slugStr, locale as TopicLocale);
  if (!topic) return {};

  const photo = getVisitInfo(slugStr, locale as TopicLocale)?.photo;
  const url = `${BASE_URL}/${locale}/${slugStr}`;

  return {
    title: topic.metaTitle,
    description: topic.metaDescription,
    alternates: {
      canonical: url,
      languages: topicAlternates(slugStr),
    },
    openGraph: {
      title: topic.metaTitle,
      description: topic.metaDescription,
      url,
      siteName: 'The Russian Monument in Sofia – Visitor Guide',
      locale: OG_LOCALE[locale] || 'en_US',
      type: 'article',
      images: photo ? [{ url: BASE_URL + photo.path, alt: topic.title }] : slugStr.startsWith('nearby') ? [] : [{ url: `${BASE_URL}/gallery/russian-monument-sofia-1.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: topic.metaTitle,
      description: topic.metaDescription,
    },
    robots: { index: true, follow: true },
  };
}

export default async function TopicRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  const slugStr = slug.join('/');
  setRequestLocale(locale);

  if (!topicExists(slugStr)) {
    notFound();
  }

  const topic = getTopic(slugStr, locale as TopicLocale);
  if (!topic) notFound();

  return <TopicPage slug={slugStr} topic={topic} locale={locale as TopicLocale} />;
}
