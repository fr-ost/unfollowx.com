import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/app/styles/pages.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import JsonLd from '@/components/JsonLd';
import { richText } from '@/components/RichText';
import { closedToolPath, closedToolSlugs, closedTools, getClosedTool } from '@/lib/closed-tools';
import { isoDateTime } from '@/lib/dates';
import { faqPageSchema } from '@/lib/faq';
import { SOFTWARE_ID, WEBSITE_ID, buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

// One page per unfollow tool that shut down (content: lib/closed-tools.js).
export const dynamicParams = false;

export function generateStaticParams() {
  return closedToolSlugs.map((tool) => ({ tool }));
}

export async function generateMetadata({ params }) {
  const { tool } = await params;
  const t = getClosedTool(tool);
  if (!t) return {};
  return buildMetadata({ title: t.title, absoluteTitle: true, description: t.description, path: closedToolPath(t.slug) });
}

const longDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export default async function ClosedToolPage({ params }) {
  const { tool } = await params;
  const t = getClosedTool(tool);
  if (!t) notFound();
  const path = closedToolPath(t.slug);
  const url = absoluteUrl(path);
  const others = closedTools.filter((o) => o.slug !== t.slug);

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: t.title,
    description: t.description,
    dateModified: isoDateTime(t.updated),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': SOFTWARE_ID },
    inLanguage: 'en'
  };

  return (
    <>
      <JsonLd data={[webPage, faqPageSchema(t.faqs, url)]} />

      <section className="page-hero">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Alternatives', path: '/alternatives' }, { name: `${t.name} alternative`, path }]} />
          <div className="eyebrow" style={{ marginTop: 28 }}>Closed {t.closed}</div>
          <h1>{t.h1[0]}<span className="gradient-text">{t.h1[1]}</span></h1>
          <p className="lead">{t.lead}</p>
          <div className="cta-row">
            <InstallLink location={`${t.slug}_hero`} size="lg" />
            <Link className="btn btn-secondary btn-lg" href="/mass-unfollow-twitter" data-cta="How mass unfollow works" data-cta-location={`${t.slug}_hero`}>How it works <Icon name="arrowRight" className="btn-arrow" /></Link>
          </div>
          <p className="page-updated">Updated <time dateTime={t.updated}>{longDate(t.updated)}</time></p>
        </div>
      </section>

      <section className="container-narrow lp-section prose" aria-labelledby="what-happened">
        <h2 id="what-happened">{t.storyTitle}</h2>
        {t.story.map((p, i) => <p key={i}>{richText(p, `story-${i}`)}</p>)}

        <h2 id="jobs">{t.jobsTitle}</h2>
        <p>{richText(t.jobsIntro, 'jobs-intro')}</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th scope="col">In {t.name}</th><th scope="col">Today</th></tr></thead>
            <tbody>{t.jobs.map(([job, now], i) => <tr key={job}><th scope="row">{job}</th><td>{richText(now, `job-${i}`)}</td></tr>)}</tbody>
          </table>
        </div>

        <h2 id="switch">{t.stepsTitle}</h2>
        <ol>{t.steps.map((s) => <li key={s.name}><strong>{s.name}.</strong> {s.text}</li>)}</ol>
        <p>The <Link href="/setup">setup guide</Link> shows every screen.</p>

        <h2 id="other-tools">{t.otherTitle}</h2>
        <ul>{t.other.map((o, i) => <li key={i}>{richText(o, `other-${i}`)}</li>)}</ul>
        <p>We make UnfollowX Pro, so compare before you decide: <Link href="/blog/best-free-x-unfollow-tools-what-to-look-for">X (Twitter) unfollow tools, side by side</Link>.</p>
      </section>

      <section className="container lp-section" aria-labelledby="closed-faq">
        <div className="section-head" data-reveal=""><div className="eyebrow">Questions</div><h2 id="closed-faq">Questions from {t.name} users</h2></div>
        <FaqAccordion items={t.faqs} idPrefix={`${t.slug}-faq`} />
        <p className="lp-note">Other tools that closed: {others.map((o, i) => <span key={o.slug}>{i ? ' and ' : ''}<Link href={closedToolPath(o.slug)}>{o.name}</Link></span>)}. See <Link href="/alternatives">all alternatives</Link>. Product names belong to their owners. UnfollowX Pro is not affiliated with {t.name} or X Corp.</p>
      </section>

      <CtaBand location={`${t.slug}_cta`} title="See who you follow, clearly." text="Free, with no paid plan. The first scan only reads, and nothing changes until you choose." secondary={{ label: 'How mass unfollow works', href: '/mass-unfollow-twitter' }} />
    </>
  );
}
