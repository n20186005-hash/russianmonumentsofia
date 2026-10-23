// Central SEO constants + JSON-LD builders for russianmonumentsofia.com
// Canonical domain is the www variant (see middleware redirect rules).

export const BASE_URL = 'https://www.russianmonumentsofia.com';
export const MAPS_URL = 'https://maps.app.goo.gl/ttYioBqpBgQfTTFy8';
export const HERO_IMAGE = `${BASE_URL}/gallery/russian-monument-sofia-1.jpg`;

export const ATTRACTION = {
  name: 'The Russian Monument in Sofia',
  shortName: 'Russian Monument',
  squareName: 'Russian Monument Square',
  localName: 'Руски паметник',
  city: 'Sofia',
  province: 'Sofia',
  country: 'Bulgaria',
  countryCode: 'BG',
  postalCode: '1606',
  streetAddress: 'blvd. "Makedonia" 51',
  latitude: 42.6922532,
  longitude: 23.3104319,
};

export const HTML_LANG: Record<string, string> = {
  bg: 'bg-BG',
  en: 'en-US',
  zh: 'zh-CN',
};

export const OG_LOCALE: Record<string, string> = {
  bg: 'bg_BG',
  en: 'en_US',
  zh: 'zh_CN',
};

export const KEYWORDS = [
  'Russian Monument Sofia',
  'Russian Monument Square',
  'Руски паметник',
  'Sofia monuments',
  'Sofia travel guide',
  'Ploshtad Ruski Pametnik',
];

export function buildOrganizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: `${ATTRACTION.name} – Independent Visitor Guide`,
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/icons/icon.svg`,
  };
}

export function buildWebsiteLd(messages: any, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: messages?.meta?.title,
    description: messages?.meta?.description,
    publisher: { '@id': `${BASE_URL}/#organization` },
    inLanguage: HTML_LANG[locale] || locale,
  };
}

export function buildWebPageLd(
  locale: string,
  url: string,
  title: string,
  description: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}/#webpage`,
    url,
    name: title,
    description,
    datePublished: '2026-08-31',
    dateModified: '2026-10-23',
    inLanguage: HTML_LANG[locale] || locale,
    isPartOf: { '@id': `${BASE_URL}/#website` },
    primaryImageOfPage: { '@type': 'ImageObject', url: HERO_IMAGE },
  };
}

function buildAttractionLd() {
  const htmlLang = HTML_LANG.bg;
  return {
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'LandmarksOrHistoricalBuildings'],
    '@id': `${BASE_URL}/#attraction`,
    name: ATTRACTION.name,
    alternateName: [
      ATTRACTION.shortName,
      ATTRACTION.squareName,
      ATTRACTION.localName,
    ],
    description:
      'Historic monument in Sofia, Bulgaria, commemorating the Russo-Turkish War (1877-1878).',
    url: `${BASE_URL}/`,
    image: [HERO_IMAGE],
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ATTRACTION.streetAddress,
      addressLocality: ATTRACTION.city,
      addressRegion: ATTRACTION.province,
      postalCode: ATTRACTION.postalCode,
      addressCountry: ATTRACTION.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.latitude,
      longitude: ATTRACTION.longitude,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    hasMap: MAPS_URL,
    sameAs: [MAPS_URL, 'https://www.sofia.bg/', 'http://visitsofia.bg/'],
    inLanguage: htmlLang,
  };
}

function buildBreadcrumbLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: ATTRACTION.name,
        item: `${BASE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: ATTRACTION.city,
        item: `${BASE_URL}/bg/#map`,
      },
      { '@type': 'ListItem', position: 3, name: ATTRACTION.country },
    ],
  };
}

function buildFaqLd(messages: any) {
  const faqItems: Array<{ question: string; answer: string }> =
    messages?.faq?.items || [];
  if (faqItems.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// Full graph for the homepage (webpage + attraction + breadcrumb + faq).
export function buildHomeLd(messages: any, locale: string) {
  const url = `${BASE_URL}/${locale}`;
  const graph: any[] = [
    buildWebPageLd(locale, url, messages?.meta?.title, messages?.meta?.description),
    buildAttractionLd(),
    buildBreadcrumbLd(),
  ];
  const faq = buildFaqLd(messages);
  if (faq) graph.push(faq);
  return { '@context': 'https://schema.org', '@graph': graph };
}

// Graph for a topic/guide page (webpage + breadcrumb + faq).
export function buildTopicLd(
  topic: { title: string; metaDescription: string },
  locale: string,
  slug: string,
  faqItems: Array<{ question: string; answer: string }>
) {
  const url = `${BASE_URL}/${locale}/${slug}`;
  const graph: any[] = [
    buildWebPageLd(locale, url, topic.title, topic.metaDescription),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: ATTRACTION.name,
          item: `${BASE_URL}/${locale}`,
        },
        { '@type': 'ListItem', position: 2, name: topic.title, item: url },
      ],
    },
  ];
  if (faqItems.length > 0) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
