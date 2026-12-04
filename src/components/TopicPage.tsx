import { getVisitInfo, nearbyLabels } from '@/lib/nearby';
import Header from './Header';
import Footer from './Footer';
import { getTopic, type TopicContent, type TopicLocale } from '@/lib/topics';
import { buildTopicLd, BASE_URL } from '@/lib/site';

interface TopicPageProps {
  slug: string;
  topic: TopicContent;
  locale: TopicLocale;
}

export default function TopicPage({ slug, topic, locale }: TopicPageProps) {
  const visit = getVisitInfo(slug, locale);
  const labels = nearbyLabels[locale];
  const directionsLabel = { bg: 'Маршрут до', en: 'Directions to', zh: '导航到' }[locale];
  const ld = buildTopicLd(topic, locale, slug, topic.faq);
  const homeUrl = `${BASE_URL}/${locale}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <Header />
      <main>
        {/* Breadcrumb + hero */}
        <section
          className="section-padding pt-28 pb-10"
          style={{ background: 'var(--bg-secondary)' }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <nav
              className="text-sm mb-6"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Breadcrumb"
            >
              <a href={homeUrl} className="hover:underline" style={{ color: 'var(--accent)' }}>
                {locale === 'bg' ? 'Начало' : locale === 'en' ? 'Home' : '首页'}
              </a>
              <span className="mx-2">›</span>
              {visit && <><a className="hover:underline" href={`/${locale}/nearby`}>{labels.directory}</a><span className="mx-2">›</span></>}
              <span>{topic.title}</span>
            </nav>
            <h1
              className="font-display text-4xl sm:text-5xl font-semibold leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {topic.title}
            </h1>
            <p
              className="mt-5 text-lg leading-relaxed max-w-3xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {topic.intro}
            </p>
          </div>
        </section>

        {visit?.about && (
          <section className="section-padding" aria-labelledby="about-heading" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 id="about-heading" className="font-display text-2xl sm:text-3xl font-semibold mb-4">{visit.about.heading}</h2>
              <div className="space-y-3 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>{visit.about.stewardship}</p>
                <p>{visit.about.history}</p>
              </div>
            </div>
          </section>
        )}

        {visit && (
          <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">{labels.info}</h2>
              <dl className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                <div><dt className="font-semibold">{labels.address}</dt><dd lang="bg">{visit.address}</dd></div>
                {!visit.about && visit.management && <div><dt className="font-semibold">{labels.management}</dt><dd>{visit.management}</dd></div>}
                <div><dt className="font-semibold">{labels.access}</dt><dd>{visit.access}</dd></div>
                <div><dt className="font-semibold">{labels.transport}</dt><dd>{visit.transit}</dd></div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2" style={{ color: 'var(--accent)' }}>
                <a className="underline" href={visit.directions}>{directionsLabel} {topic.title}</a>
                <a className="underline" href={visit.map}>{locale === 'bg' ? 'Вижте на картата' : locale === 'en' ? 'View on map' : '在地图上查看'}</a>
                <a className="underline" href={visit.map}>{labels.reviews}</a>
                <a className="underline" href={visit.listing}>{labels.listing}</a>
              </div>
              {visit.walk && (
                <div className="mt-8">
                  <h2 className="font-display text-2xl font-semibold mb-3">{visit.walk.heading}</h2>
                  <ol className="list-decimal pl-6 space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {visit.walk.steps.map(step => <li key={step}>{step}</li>)}
                  </ol>
                </div>
              )}
              {visit.photo && (
                <figure className="mt-7">
                  {/* Local documentary photo with no cropping. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={visit.photo.path} alt={topic.title} loading="lazy" className="rounded-xl w-auto max-w-full max-h-[32rem]" />
                  <figcaption className="mt-2 text-sm"><a className="underline" href={visit.photo.source}>{labels.photo}</a></figcaption>
                </figure>
              )}
            </div>
          </section>
        )}

        {/* Sections */}
        {topic.sections.length > 0 && <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
            {topic.sections.map((section) => (
              <article key={section.id} id={section.id}>
                <h2
                  className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {section.heading}
                </h2>
                <div
                  className="text-lg leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <p>{section.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>}

        {/* FAQ */}
        {topic.faq.length > 0 && (
          <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold mb-6 text-center"
                style={{ color: 'var(--text-primary)' }}
              >
                {locale === 'bg' ? 'Често задавани въпроси' : locale === 'en' ? 'Frequently Asked Questions' : '常见问题'}
              </h2>
              <div className="w-12 h-0.5 mb-12 mx-auto" style={{ background: 'var(--accent)' }} />
              <div className="space-y-6">
                {topic.faq.map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-xl border"
                    style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  >
                    <h3
                      className="font-display text-xl font-semibold mb-3 flex items-start gap-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <span className="text-[var(--accent)] font-bold">Q:</span>
                      {item.question}
                    </h3>
                    <div
                      className="text-lg leading-relaxed flex items-start gap-3"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span className="text-[var(--accent)] font-bold">A:</span>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related topics (internal cross-linking) */}
        {topic.related.length > 0 && (
          <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-8"
                style={{ color: 'var(--text-primary)' }}
              >
                {locale === 'bg'
                  ? 'Свързани теми'
                  : locale === 'en'
                    ? 'Related topics'
                    : '相关主题'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {topic.related
                  .filter((r) => getTopic(r, locale))
                  .map((r) => {
                    const rel = getTopic(r, locale)!;
                    return (
                      <a
                        key={r}
                        href={`/${locale}/${r}`}
                        className="block p-5 rounded-xl border transition-colors hover:border-[var(--accent)]"
                        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                      >
                        <span
                          className="font-display text-lg font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {rel.title}
                        </span>
                      </a>
                    );
                  })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
