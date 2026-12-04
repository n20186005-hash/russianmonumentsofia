import { getVisitInfo, nearbyLabels } from '@/lib/nearby';
import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getTopic, type TopicContent, type TopicLocale } from '@/lib/topics';
import { buildTopicLd, BASE_URL } from '@/lib/site';

interface TopicPageProps {
  slug: string;
  topic: TopicContent;
  locale: TopicLocale;
}

function GuideSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="space-y-4">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>{title}</h2>
      <div className="space-y-3 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div>
    </section>
  );
}

export default function TopicPage({ slug, topic, locale }: TopicPageProps) {
  const visit = getVisitInfo(slug, locale);
  const labels = nearbyLabels[locale];
  const directionsLabel = { bg: 'Маршрут до', en: 'Directions to', zh: '导航到' }[locale];
  const guideLabels = {
    bg: { discover: 'Открийте мястото', tips: 'Съвети за посещение', hours: 'Работно време', tickets: 'Билети и цени', type: 'Вид', city: 'Град', station: 'Метростанция', charm: 'История, архитектура и преживяване', conduct: 'Съвети на място', photos: 'Места за снимки', lodging: 'Къде да отседнете', reviews: 'Посетителски отзиви', directions: 'Адрес и карта', cityName: 'София, България', nextQuestion: 'Какво мога да посетя след това?', stayQuestion: 'Къде да отседна за този маршрут?', visitQuestion: 'Кога и как се влиза?' },
    en: { discover: 'Discover the site', tips: 'Visiting tips', hours: 'Opening hours', tickets: 'Tickets and prices', type: 'Type', city: 'City', station: 'Metro station', charm: 'History, architecture and experience', conduct: 'On-site tips', photos: 'Photo spots', lodging: 'Where to stay', reviews: 'Visitor reviews', directions: 'Address and map', cityName: 'Sofia, Bulgaria', nextQuestion: 'Where can I walk after this stop?', stayQuestion: 'Where should I stay for this route?', visitQuestion: 'When can I visit and how do I get in?' },
    zh: { discover: '探索景点', tips: '游览建议', hours: '开放时间', tickets: '门票价格', type: '景点类型', city: '所在城市', station: '地铁站', charm: '历史、建筑与核心体验', conduct: '游览须知', photos: '拍照机位', lodging: '住宿建议', reviews: '游客评价', directions: '交通指南', cityName: '保加利亚索菲亚', nextQuestion: '从这里步行还能接着去哪里？', stayQuestion: '想按这条路线游览，住在哪里方便？', visitQuestion: '什么时候能参观，需要怎么买票？' },
  }[locale];
  const tip = topic.sections.find(section => section.id === 'visit');
  const highlights = topic.sections.find(section => section.id === 'highlights');
  const photo = topic.sections.find(section => section.id === 'photos');
  const faq = visit ? [
    ...topic.faq,
    { question: guideLabels.nextQuestion, answer: visit.walk?.steps[1] ?? visit.transit },
    { question: guideLabels.stayQuestion, answer: visit.lodging },
    ...(!highlights ? [{ question: guideLabels.visitQuestion, answer: visit.access }] : []),
  ] : topic.faq;
  const ld = buildTopicLd(topic, locale, slug, faq);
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
              {visit ? `${visit.type} · ${guideLabels.cityName}` : topic.intro}
            </p>
            {visit && (
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2" style={{ color: 'var(--text-secondary)' }}>
                <a className="underline" href="#opening-hours">{visit.hours}</a>
                <a className="underline" href={visit.map}>{labels.reviews}</a>
                <a className="underline" href={visit.directions}>{directionsLabel} {topic.title}</a>
              </div>
            )}
          </div>
        </section>

        {visit?.about && (
          <section className="section-padding" aria-labelledby="about-heading" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 id="about-heading" className="font-display text-2xl sm:text-3xl font-semibold mb-4">{visit.about.heading}</h2>
              <div className="space-y-3 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>{visit.about.stewardship}</p>
                {visit.about.history && <p>{visit.about.history}</p>}
              </div>
            </div>
          </section>
        )}

        {visit && (
          <div className="section-padding" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
              <GuideSection title={guideLabels.discover}><p>{topic.intro}</p></GuideSection>
              <GuideSection id={tip?.id} title={tip?.heading ?? guideLabels.tips}><p>{tip?.body ?? visit.advice}</p></GuideSection>
              {highlights && <GuideSection id={highlights.id} title={highlights.heading}><p>{highlights.body}</p></GuideSection>}
              <GuideSection title={labels.info}>
                <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  <div><dt className="font-semibold">{guideLabels.city}</dt><dd>{guideLabels.cityName}</dd></div>
                  <div><dt className="font-semibold">{guideLabels.type}</dt><dd>{visit.type}</dd></div>
                  <div><dt className="font-semibold">{labels.address}</dt><dd lang="bg">{visit.address}</dd></div>
                  <div><dt className="font-semibold">{guideLabels.station}</dt><dd>{visit.station}</dd></div>
                  {visit.management && <div><dt className="font-semibold">{labels.management}</dt><dd>{visit.management}</dd></div>}
                </dl>
              </GuideSection>
              <GuideSection id="opening-hours" title={guideLabels.hours}>
                <p>{visit.hours}</p>
                <a className="underline" href={visit.listing}>{labels.listing}</a>
              </GuideSection>
              <GuideSection title={guideLabels.tickets}><p>{visit.admission}</p></GuideSection>
              <GuideSection title={labels.transport}><p>{visit.transit}</p></GuideSection>
              <GuideSection title={guideLabels.charm}>
                {topic.sections.filter(section => !['visit', 'photos', 'highlights'].includes(section.id)).map(section => (
                  <article key={section.id} id={section.id}>
                    <h3 className="font-display text-xl font-semibold mb-2">{section.heading}</h3>
                    <p>{section.body}</p>
                  </article>
                ))}
              </GuideSection>
              {visit.walk && (
                <GuideSection title={visit.walk.heading}>
                  <ol className="list-decimal pl-6 space-y-2">{visit.walk.steps.map(step => <li key={step}>{step}</li>)}</ol>
                </GuideSection>
              )}
              <GuideSection title={guideLabels.conduct}><p>{visit.conduct}</p>{tip && tip.body !== visit.advice && <p>{visit.advice}</p>}</GuideSection>
              <GuideSection id={photo?.id} title={photo?.heading ?? guideLabels.photos}>
                <p>{photo?.body ?? visit.photoTip}</p>
                {visit.photo && (
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={visit.photo.path} alt={topic.title} loading="lazy" className="rounded-xl w-auto max-w-full max-h-[32rem]" />
                    <figcaption className="mt-2 text-sm"><a className="underline" href={visit.photo.source}>{labels.photo}</a></figcaption>
                  </figure>
                )}
              </GuideSection>
              <GuideSection title={guideLabels.lodging}><p>{visit.lodging}</p></GuideSection>
              <GuideSection title={guideLabels.reviews}>
                <a className="underline" href={visit.map}>{labels.reviews}</a>
              </GuideSection>
              <GuideSection title={guideLabels.directions}>
                <address className="not-italic" lang="bg">{visit.address}</address>
                <div className="flex flex-wrap gap-x-5 gap-y-2" style={{ color: 'var(--accent)' }}>
                  <a className="underline" href={visit.directions}>{directionsLabel} {topic.title}</a>
                  <a className="underline" href={visit.map}>{locale === 'bg' ? 'Вижте на картата' : locale === 'en' ? 'View on map' : '在地图上查看'}</a>
                </div>
              </GuideSection>
            </div>
          </div>
        )}

        {/* Sections */}
        {!visit && topic.sections.length > 0 && <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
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
        {faq.length > 0 && (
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
                {faq.map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-xl border"
                    style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--accent)' }}
                  >
                    <h3
                      className="font-display text-xl font-semibold mb-3 flex items-start gap-3"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <span className="text-[var(--accent)] font-bold">{locale === 'bg' ? 'Въпрос' : locale === 'zh' ? '问' : 'Q'}</span>
                      {item.question}
                    </h3>
                    <div
                      className="text-lg leading-relaxed flex items-start gap-3"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span className="text-[var(--accent)] font-bold">{locale === 'bg' ? 'Отговор' : locale === 'zh' ? '答' : 'A'}</span>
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
