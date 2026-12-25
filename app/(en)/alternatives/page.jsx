import Link from 'next/link';
import '@/app/styles/pages.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClosedToolsTable from '@/components/ClosedToolsTable';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import JsonLd from '@/components/JsonLd';
import { closedToolPath, closedTools } from '@/lib/closed-tools';
import { SOFTWARE_ID, WEBSITE_ID, buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';
import { isoDateTime } from '@/lib/dates';

const PATH = '/alternatives';

export const metadata = buildMetadata({
  title: 'Twitter (X) Unfollow Tool Alternatives',
  description: 'Looking for an alternative to an X (Twitter) unfollow tool that shut down or went paid? Compare your options and see what UnfollowX Pro does for free.',
  path: PATH
});

// Alternatives pages and comparison guides. Pages for tools that shut down come
// from lib/closed-tools.js and add themselves here, to the sitemap and llms.txt.
const items = [
  {
    href: '/alternatives/circleboom',
    icon: 'layers',
    tone: '',
    title: 'Circleboom alternatives',
    text: 'Four browser extensions for unfollowing, side by side, and when Circleboom’s web app is the better choice.'
  },
  ...closedTools.map((t) => ({ href: closedToolPath(t.slug), icon: t.icon, tone: 'red', title: `${t.name} alternative`, text: t.card })),
  {
    href: '/blog/best-free-x-unfollow-tools-what-to-look-for',
    icon: 'compass',
    tone: 'green',
    title: 'X (Twitter) unfollow tools compared',
    text: 'Extensions, web apps, scripts and unfollowing by hand, side by side: free plans, connection, whitelist, pacing and updates.'
  },
  {
    href: '/blog/twitter-mass-unfollow-script-vs-extension',
    icon: 'alert',
    tone: 'amber',
    title: 'Instead of a console script',
    text: 'Why mass unfollow scripts are risky for your list and your account, when they are fine, and what an extension adds.'
  }
];

export default function AlternativesPage() {
  const url = absoluteUrl(PATH);
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Twitter (X) unfollow tool alternatives',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': SOFTWARE_ID },
      dateModified: isoDateTime('2026-12-25'),
      inLanguage: 'en'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${url}#itemlist`,
      name: 'Alternatives and comparisons',
      itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title, url: absoluteUrl(item.href) }))
    }
  ];

  return (
    <>
      <JsonLd data={schema} />
      <section className="page-hero">
        <div className="container-narrow">
          <Breadcrumbs items={[{ name: 'Alternatives', path: PATH }]} />
          <div className="eyebrow" style={{ marginTop: 28 }}>Alternatives</div>
          <h1>Twitter (X) unfollow tool <span className="gradient-text">alternatives</span></h1>
          <p className="lead">If the unfollow tool you used has shut down, lost features or moved them behind a paid plan, UnfollowX Pro is a free alternative for the core jobs. It finds who doesn’t follow you back, shows who unfollowed you and bulk unfollows the accounts you choose at a safe pace, with no password or subscription. It runs in Chrome or Edge on a computer, not on a phone.</p>
          <div className="cta-row"><InstallLink location="alternatives_hero" size="lg" /></div>
          <p className="page-updated">Updated <time dateTime="2026-12-25">December 25, 2026</time></p>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="alt-list">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">Compare</div>
          <h2 id="alt-list">Alternatives and comparisons</h2>
          <p>Factual pages for one job: managing who you follow on X. We make UnfollowX Pro, so we only state facts we could check on a tool’s own pages or in a source we name.</p>
        </div>
        <div className="lp-cards" data-stagger="70">
          {items.map((item) => (
            <Link key={item.href} className="card card-hover" href={item.href} data-cta={item.title} data-cta-location="alternatives_hub">
              <span className={`icon-tile ${item.tone}`.trim()}><Icon name={item.icon} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-narrow lp-section prose" aria-labelledby="alt-closed">
        <h2 id="alt-closed">Which unfollow tools no longer work?</h2>
        <p>Three well-known ones have closed. Each page explains what happened, with the source, and what does each of its jobs today.</p>
        <ClosedToolsTable />

        <h2 id="alt-why">Why do unfollow tools stop working or change?</h2>
        <p>Most web-based unfollow tools connect to X through its developer API. Their features depend on what that API allows and what it costs. When X changed those terms, ManageFlitter lost most of its features and Tweepi closed.</p>
        <p>UnfollowX Pro works differently. It runs inside the X session you are already signed in to in Chrome, talking to X the same way X’s own website does, so it doesn’t need a developer plan. It still has to keep up when X changes its website, which is what its regular updates are for. Every release is listed in the <Link href="/changelog">changelog</Link>.</p>

        <h2 id="alt-choose">What should you look for in a replacement?</h2>
        <ul>
          <li><strong>What the free plan really includes.</strong> Check whether non-follower lists, a whitelist or bulk actions sit behind a paywall.</li>
          <li><strong>How it connects to your account.</strong> Your existing browser session or X’s official sign-in screen are normal; a tool that asks for your X password is a red flag.</li>
          <li><strong>A review step and a whitelist</strong>, so a bulk action can’t remove the people you want to keep.</li>
          <li><strong>Honest pacing.</strong> Delays, breaks and a daily limit, and no promise that X can never limit your account.</li>
          <li><strong>Signs of maintenance</strong>, such as a recent update date or a public changelog, and a clear privacy policy.</li>
        </ul>
        <p>Our full checklist, with a side-by-side table, is in <Link href="/blog/best-free-x-unfollow-tools-what-to-look-for">the best X (Twitter) unfollow tools compared</Link>.</p>

        <h2 id="alt-native">What can you do on X without any tool?</h2>
        <p>X itself lets you unfollow one account at a time, from a profile, a post or your Following list, and shows a “Follows you” label on profiles that follow you back. You can also download your following and follower lists from <a href="https://help.x.com/en/managing-your-account/accessing-your-x-data" target="_blank" rel="noopener">X’s data archive</a>. X doesn’t notify you when someone unfollows you, so seeing who left needs a tool that compares follower lists over time. Step by step: <Link href="/blog/how-to-unfollow-on-twitter">how to unfollow someone on Twitter (X)</Link>.</p>

        <h2 id="alt-switch">Switch to UnfollowX Pro in three steps</h2>
        <ol>
          <li>Add the free extension from the Chrome Web Store and open x.com in Chrome while signed in. There is no account to create.</li>
          <li>Press “Scan my following”. The scan only reads, and then shows who doesn’t follow you back.</li>
          <li>Whitelist the accounts you always want to keep, select the ones to remove and start a paced run. See <Link href="/mass-unfollow-twitter">how mass unfollow works</Link> or the <Link href="/twitter-non-followers-checker">non-followers checker</Link>.</li>
        </ol>
        <p>If you used a web app before and don’t need it any more, you can remove its access to your account in X’s settings, under connected apps.</p>
      </section>

      <CtaBand location="alternatives_cta" title="A free alternative for unfollowing on Twitter (X)." text="Review first, protect who matters, unfollow at a safe pace. No password, no subscription." secondary={{ label: 'How mass unfollow works', href: '/mass-unfollow-twitter' }} />
    </>
  );
}
