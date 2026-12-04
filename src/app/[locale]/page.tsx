import { setRequestLocale, getMessages } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BasicInfo from '@/components/BasicInfo';
import MapEmbed from '@/components/MapEmbed';
import TransportSection from '@/components/TransportSection';
import Intro from '@/components/Intro';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import InfoSection from '@/components/InfoSection';
import DistrictSection from '@/components/DistrictSection';
import StoriesSection from '@/components/StoriesSection';
import RouteSection from '@/components/RouteSection';
import NearbyMonumentsSection from '@/components/NearbyMonumentsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import Footer from '@/components/Footer';
import { getTopic, type TopicLocale } from '@/lib/topics';
import { buildHomeLd } from '@/lib/site';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await getMessages()) as any;
  const nearbyHighlights = ['banya-bashi-mosque', 'sofia-city-garden', 'kvadrat-500'].map(slug => {
    const path = `nearby/${slug}`;
    const topic = getTopic(path, locale as TopicLocale);
    return { href: `/${locale}/${path}`, title: topic?.title ?? slug };
  });
  const homeLd = buildHomeLd(messages, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }}
      />
      <Header />
      <main>
        <Hero />
        <BasicInfo />
        <MapEmbed />
        <TransportSection />
        <Intro />
        <HoursSection />
        <TicketsSection />
        <FacilitiesSection />
        <InfoSection />
        <DistrictSection />
        <StoriesSection />
        <RouteSection />
        <NearbyMonumentsSection highlights={nearbyHighlights} />
        <Gallery />
        <Reviews />
        <FAQSection />
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}
