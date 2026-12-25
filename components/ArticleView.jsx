import Link from 'next/link';
import '@/app/styles/pages.css';
import '@/app/styles/locale.css';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import JsonLd from '@/components/JsonLd';
import SupportBox from '@/components/SupportBox';
import { TrackEvent } from '@/components/Analytics';
import { richText } from '@/components/RichText';
import { articleLocales, articlePath, articleUi, getLocalArticles, getRelated } from '@/lib/blog';
import { getLocale, localizeHref } from '@/lib/i18n';
import { renderBlocks } from '@/lib/markdown';
import { AUTHOR_ID, ORGANIZATION_ID } from '@/lib/seo';
import { DEVELOPER, absoluteUrl } from '@/lib/site';
import { fill, getFrame, getToolPage, intlTag } from '@/lib/tool-pages';

// The article page. English (/blog/<slug>) and the translated guides
// (/<locale>/blog/<slug>) use the same markup; labels come from
// content/articles/_ui.json or content/articles/<locale>/_ui.json.

// "Updated {date}" with the date in a <time> element.
function DateLine({ text, date, tag }) {
  const [before, after = ''] = text.split('{date}');
  const label = new Date(`${date}T12:00:00Z`).toLocaleDateString(tag, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  return <>{before}<time dateTime={date}>{label}</time>{after}</>;
}

function AuthorLink() {
  return <a href={DEVELOPER.url} target="_blank" rel="noopener author">{DEVELOPER.name}</a>;
}

export default function ArticleView({ article, lang = 'en' }) {
  const ui = articleUi(lang);
  const locale = lang === 'en' ? null : getLocale(lang);
  const inLanguage = locale ? locale.hreflang : 'en';
  const tag = intlTag(lang);
  const frame = getFrame(lang);
  const install = locale ? { label: locale.ui.cta, srLabel: frame.opensStore } : {};
  const loc = (where) => (locale ? `i18n_${lang}_blog_${where}` : `blog_${where}`);
  const path = articlePath(article.slug, lang);
  const url = absoluteUrl(path);
  const home = locale ? { name: getToolPage('mass-unfollow-twitter', lang).common.home, path: `/${lang}` } : undefined;
  const [byBefore, byAfter = ''] = ui.byline.split('{name}');
  // Links to pages without a translation are marked as English.
  const link = (href) => { const to = localizeHref(href, lang); return { href: to, ...(locale && to === href ? { hrefLang: 'en' } : {}) }; };
  const minRead = (a) => fill(ui.minRead, { n: a.readingTime });
  const languages = [{ slug: 'en', hreflang: 'en', name: 'English' }, ...articleLocales(article.slug)].filter((l) => l.slug !== lang);
  const related = locale ? getLocalArticles(lang).filter((a) => a.slug !== article.slug) : getRelated(article);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    image: locale ? absoluteUrl(`/og/${lang}/${article.slug}.jpg`) : `${url}/opengraph-image`,
    datePublished: `${article.publishedAt}T00:00:00.000Z`,
    dateModified: `${article.updatedAt}T00:00:00.000Z`,
    articleSection: article.categoryName,
    wordCount: article.words,
    inLanguage,
    author: { '@type': 'Person', '@id': AUTHOR_ID, name: DEVELOPER.name, url: DEVELOPER.url },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(locale
      ? { translationOfWork: { '@type': 'BlogPosting', '@id': `${absoluteUrl(articlePath(article.slug))}#article`, url: absoluteUrl(articlePath(article.slug)), inLanguage: 'en' } }
      : { isPartOf: { '@type': 'Blog', name: 'UnfollowX Pro Blog', url: absoluteUrl('/blog') } })
  };
  const howTo = !locale && article.howTo ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: article.howTo.name,
    description: article.description,
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
    step: article.howTo.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text }))
  } : null;
  // Optional list of the tools an article compares: names and URLs only.
  const itemList = !locale && article.itemList ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#itemlist`,
    name: article.title,
    itemListElement: article.itemList.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, ...(item.url ? { url: item.url } : {}) }))
  } : null;

  return (
    <>
      <JsonLd data={[schema, howTo, itemList].filter(Boolean)} />
      <TrackEvent name="blog_article_view" params={{ article_title: article.title, article_category: article.categoryName, article_slug: article.slug }} />
      <article className="article">
        <header className="article-hero">
          <div className="container-narrow">
            <Breadcrumbs home={home} items={[...(locale ? [] : [{ name: 'Blog', path: '/blog' }]), { name: article.title, path }]} />
            <div className="article-meta article-meta-top">
              {locale ? <span className="cat">{article.categoryName}</span> : <Link className="cat" href={`/blog#${article.category}`}>{article.categoryName}</Link>}<i />
              <span>{minRead(article)}</span><i />
              <span><DateLine text={ui.updated} date={article.updatedAt} tag={tag} /></span>
            </div>
            <h1>{article.title}</h1>
            <p className="dek">{article.description}</p>
            <div className="byline">
              <img src="/assets/logo.svg" alt="UnfollowX Pro" width="40" height="40" />
              <div>
                <span>{byBefore}<AuthorLink />{byAfter}</span>
                <small><DateLine text={ui.published} date={article.publishedAt} tag={tag} />{article.updatedAt !== article.publishedAt ? <> · <DateLine text={ui.updated} date={article.updatedAt} tag={tag} /></> : null}</small>
              </div>
            </div>
            {languages.length ? (
              <nav className="article-languages" aria-label={ui.languages}>
                <span>{ui.languages}:</span>
                {languages.map((l) => <Link key={l.slug} href={articlePath(article.slug, l.slug)} hrefLang={l.hreflang} lang={l.hreflang} data-nav="language" data-nav-item={l.name}>{l.name}</Link>)}
              </nav>
            ) : null}
          </div>
        </header>

        <div className="container article-layout">
          <aside className="article-aside" aria-label={ui.onThisPage}>
            <div className="article-aside-inner">
            <div className="toc">
              <b>{ui.onThisPage}</b>
              <ol>
                {article.headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
              </ol>
            </div>
            <div className="aside-cta">
              <b>UnfollowX Pro</b>
              <span>{ui.asideText}</span>
              <InstallLink location={loc('sidebar')} size="sm" phone="compact" srLabel={install.srLabel}>{ui.asideButton}</InstallLink>
            </div>
            </div>
          </aside>

          <div className="prose article-body">
            {renderBlocks(article.blocks, { ctaLocation: loc('inline'), ui, install })}
            <div className="article-end">
              <aside className="author-box" aria-label={ui.aboutAuthor}>
                <img src="/assets/logo.svg" alt="UnfollowX Pro" width="48" height="48" />
                <div>
                  <p className="author-kicker">{ui.writtenBy}</p>
                  <p className="author-name"><AuthorLink /></p>
                  <p className="author-role">{ui.role}</p>
                  <p className="author-links"><Link {...link('/about')}>{ui.aboutLink}</Link><span aria-hidden="true"> · </span><a href={DEVELOPER.url} target="_blank" rel="noopener">{DEVELOPER.url.replace(/^https?:\/\/(www\.)?/, '')}</a></p>
                </div>
              </aside>
              <p className="disclaimer"><Icon name="info" /> {richText(ui.disclaimer, 'disclaimer')}</p>
              <div className="next-steps">
                <Link {...link('/mass-unfollow-twitter')} data-cta="Mass unfollow tool" data-cta-location={loc('end')}><Icon name="users" /><span><b>{ui.tools.mass[0]}</b><small>{ui.tools.mass[1]}</small></span></Link>
                <Link {...link('/twitter-non-followers-checker')} data-cta="Non-followers checker" data-cta-location={loc('end')}><Icon name="userMinus" /><span><b>{ui.tools.checker[0]}</b><small>{ui.tools.checker[1]}</small></span></Link>
                <Link {...link('/setup')} data-cta="Setup guide" data-cta-location={loc('end')}><Icon name="book" /><span><b>{ui.tools.setup[0]}</b><small>{ui.tools.setup[1]}</small></span></Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length ? (
        <section className="container related" aria-labelledby="related-title">
          <div className="section-head-row">
            <div className="section-head"><div className="eyebrow">{ui.relatedEyebrow}</div><h2 id="related-title">{ui.relatedTitle}</h2></div>
            {locale ? null : <Link className="btn btn-secondary btn-sm" href="/blog">All articles <Icon name="arrowRight" className="btn-arrow" /></Link>}
          </div>
          <div className="article-grid">
            {related.map((r) => (locale
              ? <ArticleCard key={r.slug} article={r} location={loc('related')} href={articlePath(r.slug, lang)} minRead={minRead(r)} read={ui.read} />
              : <ArticleCard key={r.slug} article={r} location={loc('related')} />))}
          </div>
        </section>
      ) : null}

      {locale ? null : (
        <div className="container lp-section">
          <SupportBox id="support" />
        </div>
      )}

      <section className="container section-tight">
        <div className="article-cta" data-reveal="scale">
          <div>
            <div className="eyebrow">{ui.endEyebrow}</div>
            <h2>{ui.endTitle}</h2>
            <p>{ui.endText}</p>
          </div>
          <InstallLink location={loc('footer_cta')} size="lg" srLabel={install.srLabel}>{install.label}</InstallLink>
        </div>
      </section>
    </>
  );
}
