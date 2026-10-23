// Topic/guide registry for the expanded cultural-history guide.
// Slugs are identical across all three languages (bg/en/zh).

import { topicsBg } from '@/data/topics.bg';
import { topicsEn } from '@/data/topics.en';
import { topicsZh } from '@/data/topics.zh';
import type { Locale } from '@/i18n/routing';
import { BASE_URL } from '@/lib/site';

export type TopicLocale = 'bg' | 'en' | 'zh';

export interface TopicSection {
  id: string;
  heading: string;
  body: string;
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface TopicContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: string[];
  // Optional structured-data hints (kept minimal; most topics use WebPage + Breadcrumb + FAQ only)
  entityType?: string[];
  lat?: number;
  lng?: number;
  address?: string;
}

const REGISTRY: Record<TopicLocale, Record<string, TopicContent>> = {
  bg: topicsBg,
  en: topicsEn,
  zh: topicsZh,
};

// All topic slugs (path after locale), e.g. 'history', 'nearby/tsar-liberator-monument'.
export const TOPIC_SLUGS: string[] = Object.keys(topicsBg);

export function getTopic(slug: string, locale: TopicLocale): TopicContent | undefined {
  return REGISTRY[locale]?.[slug];
}

export function topicExists(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(topicsBg, slug);
}

export function topicTitle(slug: string, locale: TopicLocale): string | undefined {
  return REGISTRY[locale]?.[slug]?.title;
}

// hreflang alternates for a topic URL (x-default points to the Bulgarian version).
export function topicAlternates(slug: string): Record<string, string> {
  const out: Record<string, string> = {
    bg: `${BASE_URL}/${'bg'}/${slug}`,
    en: `${BASE_URL}/${'en'}/${slug}`,
    zh: `${BASE_URL}/${'zh'}/${slug}`,
  };
  out['x-default'] = `${BASE_URL}/bg/${slug}`;
  return out;
}
