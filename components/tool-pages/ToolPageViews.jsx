import Link from 'next/link';
import '@/app/styles/pages.css';
import '@/app/styles/locale.css';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';
import InstallLink, { AlsoOnEdge } from '@/components/InstallLink';
import JsonLd from '@/components/JsonLd';
import KeyFacts from '@/components/KeyFacts';
import Screenshot from '@/components/Screenshot';
import StoreRating from '@/components/StoreRating';
import UserReviews from '@/components/UserReviews';
import VideoEmbed from '@/components/VideoEmbed';
import { TrackEvent } from '@/components/Analytics';
import { richText } from '@/components/RichText';
import { articlePath, getArticle, getLocalArticles } from '@/lib/blog';
import { faqPageSchema } from '@/lib/faq';
import { LOCALES, getLocale } from '@/lib/i18n';
import { SOFTWARE_REF, WEBSITE_ID, softwareSchema } from '@/lib/seo';
import { EXTENSION, absoluteUrl } from '@/lib/site';
import { fill, getFrame, intlTag, toolLocales, toolPath } from '@/lib/tool-pages';

// Renderers for the three tool pages. English and every translation use the
// same markup; only the strings (content/tool-pages/<lang>/*.json) differ.
// Localized pages link to English guides (marked as English) and skip the
// English-only reviews and video blocks.

export const PAGE_UPDATED = '2026-12-25';

const R = ({ text, k }) => <>{richText(text, k)}</>;

function frameFor(lang) {
  const l = lang === 'en' ? null : getLocale(lang);
  const frame = getFrame(lang);
  return {
    l,
    tag: intlTag(lang),
    home: l ? { name: undefined, path: `/${l.slug}` } : { name: 'Home', path: '/' },
    srLabel: frame.opensStore,
    ctaEyebrow: l ? l.ui.trust[0] : undefined,
    ctaNote: l ? l.ui.trust.slice(1).join(' · ') : undefined
  };
}

function updatedLine(common, tag) {
  const date = new Date(`${PAGE_UPDATED}T12:00:00Z`).toLocaleDateString(tag, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  return <p className="page-updated">{fill(common.updated, { date: '\u0000' }).split('\u0000').flatMap((part, i, all) => (i < all.length - 1 ? [part, <time key={i} dateTime={PAGE_UPDATED}>{date}</time>] : [part]))}</p>;
}

/** Links to the same page in every available language. */
function LanguageSwitch({ page, lang, label }) {
  const locales = toolLocales();
  if (!locales.length) return null;
  return (
    <nav className="locale-switch tool-locale-switch" aria-label={label}>
      <Link href={toolPath(page, 'en')} hrefLang="en" lang="en" aria-current={lang === 'en' ? 'page' : undefined} data-nav="language" data-nav-item="English">English</Link>
      {locales.map((x) => (
        <Link key={x.slug} href={toolPath(page, x.slug)} hrefLang={x.hreflang} lang={x.hreflang} aria-current={x.slug === lang ? 'page' : undefined} data-nav="language" data-nav-item={x.name}>{x.name}</Link>
      ))}
    </nav>
  );
}

/** Three cards about the features added in extension 7.4 (t.more in each page's content). */
function MoreSection({ data, headingId, looks }) {
  if (!data) return null;
  return (
    <section className="container lp-section" aria-labelledby={headingId}>
      <div className="section-head" data-reveal="">
        <div className="eyebrow">{data.eyebrow}</div>
        <h2 id={headingId}>{data.title}</h2>
        {data.intro ? <p>{data.intro}</p> : null}
      </div>
      <div className="lp-cards" data-stagger="60">
        {data.cards.map((card, i) => {
          const look = looks[i] || ['sparkle', ''];
          return <div className="card" key={card.title}><span className={`icon-tile ${look[1]}`.trim()}><Icon name={look[0]} /></span><h3>{card.title}</h3><p><R text={card.text} k={`${headingId}-${i}`} /></p></div>;
        })}
      </div>
    </section>
  );
}

// Translated guides (all of them) first, then this page's English ones.
function LocalGuides({ lang, slugs, common }) {
  const local = getLocalArticles(lang);
  const english = slugs.filter((slug) => !local.some((a) => a.slug === slug)).map(getArticle).filter(Boolean);
  return (
    <>
      {local.length ? (
        <ul className="tool-guides" role="list">
          {local.map((a) => <li key={a.slug}><Link href={articlePath(a.slug, lang)}>{a.title}</Link></li>)}
        </ul>
      ) : null}
      {local.length && english.length ? <p className="lp-note tool-guides-label">{common.moreInEnglish}</p> : null}
      <ul className="tool-guides" role="list">
        {english.map((a) => <li key={a.slug}><Link href={`/blog/${a.slug}`} hrefLang="en" lang="en">{a.title}</Link></li>)}
      </ul>
      {local.length ? null : <p className="lp-note">{common.guidesInEnglish}</p>}
    </>
  );
}

function Guides({ slugs, lang, common, location, eyebrow, title, headingId, note }) {
  const articles = slugs.map(getArticle).filter(Boolean);
  return (
    <section className="container lp-section" aria-labelledby={headingId}>
      <div className="section-head" data-reveal=""><div className="eyebrow">{eyebrow}</div><h2 id={headingId}>{title}</h2></div>
      {lang === 'en' ? (
        <div className="article-grid">{articles.map((a) => <ArticleCard key={a.slug} article={a} location={location} />)}</div>
      ) : (
        <LocalGuides lang={lang} slugs={slugs} common={common} />
      )}
      {note ? <p className="lp-note"><R text={note} k={`${headingId}-note`} /></p> : null}
    </section>
  );
}

function pageSchemas({ lang, page, t, faqId, extra = [] }) {
  const url = absoluteUrl(toolPath(page, lang));
  const l = lang === 'en' ? null : getLocale(lang);
  const base = lang === 'en'
    ? [softwareSchema]
    : [{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: t.meta.title, inLanguage: l.hreflang, isPartOf: { '@id': WEBSITE_ID }, about: SOFTWARE_REF }];
  const faq = faqPageSchema(t.faq.items, url);
  if (l) faq.inLanguage = l.hreflang;
  return [...base, ...extra, { ...faq, '@id': `${url}#${faqId}` }];
}

// ---------------------------------------------------------------------------
// /mass-unfollow-twitter
// ---------------------------------------------------------------------------
export function MassUnfollowView({ lang, page, t, common }) {
  const f = frameFor(lang);
  const url = absoluteUrl(toolPath(page, lang));
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: t.steps.howToName,
    description: t.steps.howToDescription,
    ...(f.l ? { inLanguage: f.l.hreflang } : {}),
    totalTime: 'PT10M',
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
    tool: t.steps.howToTools.map((name) => ({ '@type': 'HowToTool', name })),
    step: t.steps.items.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text, url: `${url}#step-${i + 1}` })),
    about: SOFTWARE_REF
  };
  const number = new Intl.NumberFormat(f.tag);
  const presetName = (name) => common.presetNames[name] || name;

  return (
    <>
      <JsonLd data={pageSchemas({ lang, page, t, faqId: 'faq', extra: [howTo] })} />
      <TrackEvent name="feature_page_view" params={{ feature_name: 'mass_unfollow' }} withPath />

      <section className="container lp-hero">
        <div className="page-hero">
          <Breadcrumbs home={{ name: common.home, path: f.home.path }} items={[{ name: t.breadcrumb, path: toolPath(page, lang) }]} />
          <LanguageSwitch page={page} lang={lang} label={f.l ? f.l.ui.languages : 'Languages'} />
          <div className="eyebrow" style={{ marginTop: 28 }}>{t.eyebrow}</div>
          <h1>{t.h1[0]}<span className="gradient-text">{t.h1[1]}</span></h1>
          <p className="lead">{t.lead}</p>
          <div className="cta-row"><InstallLink location="mass_hero" size="lg" srLabel={f.srLabel}>{common.install}</InstallLink></div>
          <AlsoOnEdge location="mass_hero" />
          <StoreRating location="mass_hero" className="lp-rating" template={lang === 'en' ? undefined : common.rating} lang={f.tag} />
          <ul className="lp-points" role="list">
            {t.points.map((point) => <li key={point}><Icon name="check" />{point}</li>)}
          </ul>
          {updatedLine(common, f.tag)}
        </div>
        <Screenshot shot="run" preload alt={t.heroShot.alt} caption={t.heroShot.caption} sizes="(max-width: 960px) 360px, 420px" className="lp-shot" />
      </section>

      <section className="container lp-section key-facts-section" aria-labelledby="key-facts">
        <KeyFacts t={common.keyFacts} lang={f.tag} />
      </section>

      <section className="container lp-section" aria-labelledby="what">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.what.eyebrow}</div>
            <h2 id="what">{t.what.title}</h2>
            <div className="prose">{t.what.paragraphs.map((p, i) => <p key={i}><R text={p} k={`what-${i}`} /></p>)}</div>
          </div>
          <Screenshot shot="following" alt={t.what.shot.alt} caption={t.what.shot.caption} sizes="(max-width: 960px) 100vw, 580px" />
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="steps">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.steps.eyebrow}</div>
          <h2 id="steps">{t.steps.title}</h2>
          <p>{t.steps.intro}</p>
        </div>
        <ol className="lp-steps lp-steps-wide" role="list">
          {t.steps.items.map((s, i) => (
            <li key={s.name} id={`step-${i + 1}`}><div><b>{s.name}</b><span>{s.text}</span></div></li>
          ))}
        </ol>
        <p className="lp-note"><R text={t.steps.note} k="steps-note" /></p>
        {lang === 'en' ? <VideoEmbed location="mass_steps" intro="Watch a full scan and a paced bulk unfollow run (3:57)." /> : null}
      </section>

      <section className="container lp-section" aria-labelledby="filters">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.filters.eyebrow}</div>
          <h2 id="filters">{t.filters.title}</h2>
          <p>{t.filters.intro}</p>
        </div>
        <div className="lp-cards" data-stagger="60">
          {t.filters.items.map((item, i) => {
            const look = [['userMinus', 'red'], ['moonZ', 'amber'], ['users', ''], ['badgeOff', 'violet'], ['file', ''], ['filter', '']][i] || ['filter', ''];
            return <div className="card" key={item.title}><span className={`icon-tile ${look[1]}`.trim()}><Icon name={look[0]} /></span><h3>{item.title}</h3><p>{item.text}</p></div>;
          })}
        </div>
      </section>

      <MoreSection data={t.more} headingId="more-options" looks={[['compass', 'amber'], ['eyeOff', ''], ['book', 'green']]} />

      <section className="container lp-section" aria-labelledby="pace">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.pace.eyebrow}</div>
            <h2 id="pace">{t.pace.title}</h2>
            <div className="prose"><ul>{t.pace.bullets.map((b, i) => <li key={i}><R text={b} k={`pace-${i}`} /></li>)}</ul></div>
          </div>
          <div className="table-wrap" role="group" tabIndex={0} aria-label={t.pace.table.caption} data-reveal="">
            <table>
              <caption className="visually-hidden">{t.pace.table.caption}</caption>
              <thead><tr><th scope="col">{t.pace.table.preset}</th><th scope="col">{t.pace.table.between}</th><th scope="col">{t.pace.table.break}</th><th scope="col">{t.pace.table.daily}</th></tr></thead>
              <tbody>
                {EXTENSION.presets.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">{presetName(p.name)}{p.daily === EXTENSION.defaultDailyLimit ? ` ${t.pace.table.default}` : ''}</th>
                    <td>{p.delay}</td>
                    <td>{fill(t.pace.table.every, { rest: p.rest, n: number.format(p.restEvery) })}</td>
                    <td>{number.format(p.daily)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="callout warn" data-reveal="" style={{ marginTop: 'var(--space-8)' }}>
          <Icon name="alert" />
          <p><R text={t.pace.note} k="pace-note" /></p>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="compare">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.compare.eyebrow}</div>
          <h2 id="compare">{t.compare.title}</h2>
          <p>{t.compare.intro}</p>
        </div>
        <div className="table-wrap" role="group" tabIndex={0} aria-label={t.compare.caption} data-reveal="">
          <table>
            <caption className="visually-hidden">{t.compare.caption}</caption>
            <thead><tr>{t.compare.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{t.compare.rows.map(([task, manual, tool]) => <tr key={task}><th scope="row">{task}</th><td>{manual}</td><td>{tool}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="lp-note"><R text={t.compare.note} k="compare-note" /></p>
      </section>

      <section className="container lp-section" aria-labelledby="protect">
        <div className="lp-split">
          <Screenshot shot="settingsKeep" alt={t.protect.shot.alt} caption={t.protect.shot.caption} sizes="(max-width: 960px) 100vw, 580px" />
          <div data-reveal="">
            <div className="eyebrow">{t.protect.eyebrow}</div>
            <h2 id="protect">{t.protect.title}</h2>
            <div className="prose">{t.protect.paragraphs.map((p, i) => <p key={i}><R text={p} k={`protect-${i}`} /></p>)}</div>
          </div>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="privacy">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.privacy.eyebrow}</div>
          <h2 id="privacy">{t.privacy.title}</h2>
        </div>
        <div className="prose lp-prose"><p><R text={t.privacy.text} k="privacy" /></p></div>
      </section>

      {lang === 'en' ? (
        <div className="container lp-section">
          <UserReviews location="mass_reviews" headingId="mass-reviews-title" />
        </div>
      ) : null}

      <section className="container lp-section" aria-labelledby="mass-faq">
        <div className="section-head" data-reveal=""><div className="eyebrow">{t.faq.eyebrow}</div><h2 id="mass-faq">{t.faq.title}</h2></div>
        <FaqAccordion items={t.faq.items} idPrefix="mass-faq" />
      </section>

      {/* The English page links to the step-by-step guide once, in the steps note. */}
      <Guides slugs={[lang === 'en' ? 'x-twitter-unfollow-limit-per-day' : 'how-to-mass-unfollow-accounts-on-x', 'how-to-unfollow-on-twitter', 'how-to-whitelist-accounts-before-unfollowing-on-x']} lang={lang} common={common} location="mass_guides" eyebrow={t.guides.eyebrow} title={t.guides.title} headingId="mass-guides" note={t.guides.note} />

      <CtaBand location="mass_cta" title={t.cta.title} text={t.cta.text} secondary={{ label: t.cta.secondary, href: '/features' }} ctaLabel={common.install} srLabel={f.srLabel} eyebrow={f.ctaEyebrow} note={f.ctaNote} />
    </>
  );
}

// ---------------------------------------------------------------------------
// /twitter-non-followers-checker
// ---------------------------------------------------------------------------
export function CheckerView({ lang, page, t, common }) {
  const f = frameFor(lang);
  return (
    <>
      <JsonLd data={pageSchemas({ lang, page, t, faqId: 'faq' })} />
      <TrackEvent name="feature_page_view" params={{ feature_name: 'non_followers_checker' }} withPath />

      <section className="container lp-hero">
        <div className="page-hero">
          <Breadcrumbs home={{ name: common.home, path: f.home.path }} items={lang === 'en' ? [{ name: t.breadcrumbs[0], path: '/features' }, { name: t.breadcrumbs[1], path: toolPath(page, lang) }] : [{ name: t.breadcrumbs[1], path: toolPath(page, lang) }]} />
          <LanguageSwitch page={page} lang={lang} label={f.l ? f.l.ui.languages : 'Languages'} />
          <div className="eyebrow" style={{ marginTop: 28 }}>{t.eyebrow}</div>
          <h1>{t.h1[0]}<span className="gradient-text">{t.h1[1]}</span></h1>
          <p className="lead">{t.lead}</p>
          <div className="cta-row"><InstallLink location="checker_hero" size="lg" srLabel={f.srLabel}>{common.install}</InstallLink></div>
          <ul className="lp-points" role="list">
            {t.points.map((point) => <li key={point}><Icon name="check" />{point}</li>)}
          </ul>
          {updatedLine(common, f.tag)}
        </div>
        <Screenshot shot="popup" preload alt={t.heroShot.alt} caption={t.heroShot.caption} sizes="(max-width: 960px) 360px, 420px" className="lp-shot" />
      </section>

      <section className="container lp-section key-facts-section" aria-labelledby="key-facts">
        <KeyFacts t={common.keyFacts} lang={f.tag} />
      </section>

      <section className="container lp-section" aria-labelledby="how-checker">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.how.eyebrow}</div>
            <h2 id="how-checker">{t.how.title}</h2>
            <div className="prose">{t.how.paragraphs.map((p, i) => <p key={i}><R text={p} k={`how-${i}`} /></p>)}</div>
          </div>
          <ol className="lp-steps" role="list" data-stagger="70">
            {t.how.steps.map((s) => <li key={s.b}><div><b>{s.b}</b><span>{s.span}</span></div></li>)}
          </ol>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="refine">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.refine.eyebrow}</div>
          <h2 id="refine">{t.refine.title}</h2>
          <p>{t.refine.intro}</p>
        </div>
        <div className="lp-cards" data-stagger="70">
          {t.refine.cards.map((card, i) => {
            const look = [['filter', ''], ['moonZ', 'amber'], ['shield', 'green']][i] || ['filter', ''];
            return <div className="card" key={card.title}><span className={`icon-tile ${look[1]}`.trim()}><Icon name={look[0]} /></span><h3>{card.title}</h3><p>{card.text}</p></div>;
          })}
        </div>
      </section>

      <MoreSection data={t.more} headingId="more-options" looks={[['compass', 'amber'], ['eyeOff', ''], ['book', 'green']]} />

      <section className="container lp-section" aria-labelledby="methods">
        <div className="lp-split">
          <Screenshot shot="following" alt={t.methods.shot.alt} caption={t.methods.shot.caption} sizes="(max-width: 960px) 100vw, 580px" />
          <div data-reveal="">
            <div className="eyebrow">{t.methods.eyebrow}</div>
            <h2 id="methods">{t.methods.title}</h2>
            <div className="prose">{t.methods.paragraphs.map((p, i) => <p key={i}><R text={p} k={`methods-${i}`} /></p>)}</div>
          </div>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="bulk">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.bulk.eyebrow}</div>
            <h2 id="bulk">{t.bulk.title}</h2>
            <div className="prose">{t.bulk.paragraphs.map((p, i) => <p key={i}><R text={p} k={`bulk-${i}`} /></p>)}</div>
          </div>
          <Screenshot shot="run" alt={t.bulk.shot.alt} caption={t.bulk.shot.caption} sizes="(max-width: 960px) 360px, 420px" className="shot-narrow" />
        </div>
        <div className="callout warn" data-reveal="" style={{ marginTop: 'var(--space-8)' }}>
          <Icon name="alert" />
          <p>{t.bulk.warning}</p>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="checker-faq">
        <div className="section-head" data-reveal=""><div className="eyebrow">{t.faq.eyebrow}</div><h2 id="checker-faq">{t.faq.title}</h2></div>
        <FaqAccordion items={t.faq.items} idPrefix="checker-faq" />
      </section>

      <Guides slugs={['how-to-see-who-doesnt-follow-you-back-on-x', 'how-to-whitelist-accounts-before-unfollowing-on-x', 'how-to-mass-unfollow-accounts-on-x']} lang={lang} common={common} location="checker_guides" eyebrow={t.guides.eyebrow} title={t.guides.title} headingId="checker-guides" />

      <CtaBand location="checker_cta" title={t.cta.title} text={t.cta.text} secondary={{ label: t.cta.secondary, href: '/features' }} ctaLabel={common.install} srLabel={f.srLabel} eyebrow={f.ctaEyebrow} note={f.ctaNote} />
    </>
  );
}

// ---------------------------------------------------------------------------
// /x-follower-tracker
// ---------------------------------------------------------------------------
export function TrackerView({ lang, page, t, common }) {
  const f = frameFor(lang);
  return (
    <>
      <JsonLd data={pageSchemas({ lang, page, t, faqId: 'faq' })} />
      <TrackEvent name="feature_page_view" params={{ feature_name: 'follower_tracker' }} withPath />

      <section className="container lp-hero">
        <div className="page-hero">
          <Breadcrumbs home={{ name: common.home, path: f.home.path }} items={lang === 'en' ? [{ name: t.breadcrumbs[0], path: '/features' }, { name: t.breadcrumbs[1], path: toolPath(page, lang) }] : [{ name: t.breadcrumbs[1], path: toolPath(page, lang) }]} />
          <LanguageSwitch page={page} lang={lang} label={f.l ? f.l.ui.languages : 'Languages'} />
          <div className="eyebrow" style={{ marginTop: 28 }}>{t.eyebrow}</div>
          <h1>{t.h1[0]}<span className="gradient-text">{t.h1[1]}</span></h1>
          <p className="lead">{t.lead}</p>
          <div className="cta-row"><InstallLink location="tracker_hero" size="lg" srLabel={f.srLabel}>{common.install}</InstallLink></div>
          <ul className="lp-points" role="list">
            {t.points.map((point) => <li key={point}><Icon name="check" />{point}</li>)}
          </ul>
          {updatedLine(common, f.tag)}
        </div>
        <Screenshot shot="followers" preload alt={t.heroShot.alt} caption={t.heroShot.caption} sizes="(max-width: 960px) 100vw, 580px" />
      </section>

      <section className="container lp-section key-facts-section" aria-labelledby="key-facts">
        <KeyFacts t={common.keyFacts} lang={f.tag} />
      </section>

      <section className="container lp-section" aria-labelledby="how-tracker">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.how.eyebrow}</div>
            <h2 id="how-tracker">{t.how.title}</h2>
            <div className="prose">{t.how.paragraphs.map((p, i) => <p key={i}><R text={p} k={`how-${i}`} /></p>)}</div>
          </div>
          <ol className="lp-steps" role="list" data-stagger="70">
            {t.how.steps.map((s) => <li key={s.b}><div><b>{s.b}</b><span>{s.span}</span></div></li>)}
          </ol>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="tracker-why">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">{t.why.eyebrow}</div>
          <h2 id="tracker-why">{t.why.title}</h2>
        </div>
        <div className="lp-cards" data-stagger="70">
          {t.why.cards.map((card, i) => {
            const look = [['checkCircle', 'green'], ['chart', ''], ['lock', '']][i] || ['check', ''];
            return <div className="card" key={card.title}><span className={`icon-tile ${look[1]}`.trim()}><Icon name={look[0]} /></span><h3>{card.title}</h3><p>{card.text}</p></div>;
          })}
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="tracker-shot">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">{t.act.eyebrow}</div>
            <h2 id="tracker-shot">{t.act.title}</h2>
            <div className="prose">{t.act.paragraphs.map((p, i) => <p key={i}><R text={p} k={`act-${i}`} /></p>)}</div>
          </div>
          <Screenshot shot="popupDark" alt={t.act.shot.alt} caption={t.act.shot.caption} sizes="(max-width: 960px) 340px, 380px" className="shot-narrow" />
        </div>
      </section>

      <MoreSection data={t.more} headingId="more-tracker" looks={[['clock', ''], ['bot', 'red'], ['database', '']]} />

      <section className="container lp-section" aria-labelledby="tracker-faq">
        <div className="section-head" data-reveal=""><div className="eyebrow">{t.faq.eyebrow}</div><h2 id="tracker-faq">{t.faq.title}</h2></div>
        <FaqAccordion items={t.faq.items} idPrefix="tracker-faq" />
      </section>

      <Guides slugs={['how-to-find-out-who-unfollowed-you-on-x', 'what-an-x-follower-tracker-can-and-cannot-tell-you', 'x-following-vs-followers-explained']} lang={lang} common={common} location="tracker_guides" eyebrow={t.guides.eyebrow} title={t.guides.title} headingId="tracker-guides" />

      <CtaBand location="tracker_cta" title={t.cta.title} text={t.cta.text} secondary={{ label: t.cta.secondary, href: '/features' }} ctaLabel={common.install} srLabel={f.srLabel} eyebrow={f.ctaEyebrow} note={f.ctaNote} />
    </>
  );
}

export const TOOL_VIEWS = {
  'mass-unfollow-twitter': MassUnfollowView,
  'twitter-non-followers-checker': CheckerView,
  'x-follower-tracker': TrackerView
};

export { LOCALES };
