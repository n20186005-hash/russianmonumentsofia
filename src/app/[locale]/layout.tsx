import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import {
  BASE_URL,
  HERO_IMAGE,
  HTML_LANG,
  KEYWORDS,
  OG_LOCALE,
  buildOrganizationLd,
  buildWebsiteLd,
} from '@/lib/site';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const ATTRACTION = {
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await getMessages({ locale })) as any;
  const url = `${BASE_URL}/${locale}`;

  return {
    metadataBase: new URL(BASE_URL),
    title: messages.meta.title,
    description: messages.meta.description,
    keywords: KEYWORDS,
    alternates: {
      canonical: url,
      languages: {
        bg: `${BASE_URL}/bg`,
        en: `${BASE_URL}/en`,
        zh: `${BASE_URL}/zh`,
        'x-default': `${BASE_URL}/bg`,
      },
    },
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      url,
      siteName: ATTRACTION.name,
      locale: OG_LOCALE[locale] || 'en_US',
      type: 'website',
      images: [
        {
          url: HERO_IMAGE,
          width: 1200,
          height: 630,
          alt: `${ATTRACTION.name} - Main view in ${ATTRACTION.city}, ${ATTRACTION.country}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: messages.meta.title,
      description: messages.meta.description,
      images: [HERO_IMAGE],
    },
    icons: {
      icon: '/icons/icon.svg',
      apple: [{ url: '/gallery/russian-monument-sofia-1.jpg', sizes: 'any', type: 'image/jpeg' }],
    },
    manifest: '/manifest.webmanifest',
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = (await getMessages()) as any;
  const htmlLang = HTML_LANG[locale] || locale;

  // Global structured data (present on every page; page-specific graph appended by each page).
  const organizationLd = buildOrganizationLd();
  const websiteLd = buildWebsiteLd(messages, locale);

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#234830" />
        <link rel="apple-touch-icon" href="/gallery/russian-monument-sofia-1.jpg" />

        {/* GA4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-HXM22WWPKP" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-HXM22WWPKP');`,
          }}
        />

        {/* Theme init */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />

        {/* Global JSON-LD (Organization + WebSite) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />

        {/* PWA service worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(e){console.warn('Service worker registration failed:',e);});});}`,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
