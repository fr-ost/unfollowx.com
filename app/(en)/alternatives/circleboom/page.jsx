import Link from 'next/link';
import '@/app/styles/pages.css';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import ExtensionTable from '@/components/ExtensionTable';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import JsonLd from '@/components/JsonLd';
import Screenshot from '@/components/Screenshot';
import { getArticle } from '@/lib/blog';
import { CIRCLEBOOM, COMPETITORS_CHECKED } from '@/lib/competitors';
import { faqPageSchema } from '@/lib/faq';
import { SOFTWARE_REF, WEBSITE_ID, buildMetadata } from '@/lib/seo';
import { EXTENSION, absoluteUrl } from '@/lib/site';

const PATH = '/alternatives/circleboom';
const TITLE = 'Circleboom Alternatives for Unfollowing on X (Twitter)';

export const metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: 'Circleboom alternatives for unfollowing on X (Twitter): four browser extensions compared by free plan, protect list and pacing, and when Circleboom is better.',
  path: PATH
});

// Circleboom facts live in lib/competitors.js, with their sources.
const checked = COMPETITORS_CHECKED;

const rows = [
  ['What it is', 'A Chrome and Edge extension for your following list', 'A web app for managing an X account, with a separate posting tool for other networks'],
  ['Price', 'Free, with no paid plan and no trial', `${CIRCLEBOOM.free}. ${CIRCLEBOOM.paid} (see Circleboom’s pricing page)`],
  ['How it reaches your account', 'Inside the X session already open in your browser. It never asks for your password', CIRCLEBOOM.connects],
  ['Lists you can clean up', 'Not following back, mutuals, inactive for 30, 90, 180 days or a year, not blue, few posts', CIRCLEBOOM.filters],
  ['Protected accounts', 'Whitelist in every mode, plus Keep rules for groups', CIRCLEBOOM.protect],
  ['Pacing', `Random gaps, breaks and a daily limit you set (${EXTENSION.defaultDailyLimit} by default)`, CIRCLEBOOM.pacing],
  ['Where your lists are kept', 'In extension storage on your computer', 'Collected by Circleboom’s online service (see its privacy policy)'],
  ['Undo', 'History with Follow again', 'We could not confirm this on its help pages'],
  ['Posting, scheduling, analytics', 'No, it only manages who you follow', 'Yes'],
  ['Works on a phone', 'No, only on a computer', CIRCLEBOOM.phone]
];

const switchSteps = [
  { name: 'Install UnfollowX Pro', text: 'Add the free extension to Chrome or Edge on a computer, then open x.com while signed in. There is no account to create.' },
  { name: 'Scan and protect', text: 'Press “Scan my following”, then whitelist the accounts you always want to keep and turn on any Keep rules you need.' },
  { name: 'Review and unfollow at a safe pace', text: 'Filter the list, select the accounts to remove and start a paced run. If you no longer need Circleboom, remove its access in X’s settings under connected apps.' }
];

const faqs = [
  { id: 'free', q: 'Is there a free alternative to Circleboom for unfollowing?', a: ['Yes. UnfollowX Pro is free with no paid plan, and that includes bulk unfollow, filters, the whitelist, history and CSV files. The other extensions in the table above also have free plans, with a daily or weekly cap. None of them replaces Circleboom’s posting, scheduling or analytics.'] },
  { id: 'password', q: 'Do I have to connect my X account or share my password?', a: ['Not with UnfollowX Pro. It runs inside the X session already open in your browser, never asks for your password and has no accounts of its own. Circleboom doesn’t ask for your X password either: you authorize it on X’s own sign-in screen.'] },
  { id: 'both', q: 'Can I use UnfollowX Pro and Circleboom together?', a: ['Yes, they don’t conflict. Avoid running bulk actions in both at the same time, though: X counts every action on your account, whichever tool makes it.'] },
  { id: 'limits', q: 'Will switching tools change X’s limits?', a: ['No. X applies the same limits and rules to every account whatever tool you use, and no tool can guarantee X will never limit an account. UnfollowX Pro paces runs with delays, breaks and a daily limit, rests when X asks it to slow down and stops if X asks you to verify.'] },
  { id: 'accurate', q: 'How accurate is this comparison?', a: [`We make UnfollowX Pro, so we are not neutral. Circleboom details come from its own help center, and the other extensions from their Chrome Web Store listings, all checked in ${checked}. We don’t quote prices because they change.`] }
];

export default function CircleboomAlternativePage() {
  const url = absoluteUrl(PATH);
  const guides = ['best-free-x-unfollow-tools-what-to-look-for', 'how-to-mass-unfollow-accounts-on-x', 'how-to-see-who-doesnt-follow-you-back-on-x'].map(getArticle).filter(Boolean);

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: TITLE,
    isPartOf: { '@id': WEBSITE_ID },
    about: SOFTWARE_REF,
    inLanguage: 'en'
  };
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: 'How to switch to UnfollowX Pro for mass unfollowing on Twitter (X)',
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
    step: switchSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text }))
  };

  return (
    <>
      <JsonLd data={[webPage, howTo, faqPageSchema(faqs, url)]} />

      <section className="container lp-hero">
        <div className="page-hero">
          <Breadcrumbs items={[{ name: 'Alternatives', path: '/alternatives' }, { name: 'Circleboom alternatives', path: PATH }]} />
          <div className="eyebrow" style={{ marginTop: 28 }}>Circleboom alternatives</div>
          <h1>Circleboom Alternatives for Unfollowing on <span className="gradient-text">X (Twitter)</span></h1>
          <p className="lead">If you only want to clean up who you follow, a browser extension does that job without a Circleboom plan. UnfollowX Pro (ours) is free with no paid plan and runs in Chrome or Edge on a computer. Circleboom is the better choice if you also want scheduling or analytics, or if you need to work from your phone.</p>
          <div className="cta-row">
            <InstallLink location="circleboom_hero" size="lg" />
            <Link className="btn btn-secondary btn-lg" href="/mass-unfollow-twitter" data-cta="How mass unfollow works" data-cta-location="circleboom_hero">How it works <Icon name="arrowRight" className="btn-arrow" /></Link>
          </div>
        </div>
        <Screenshot shot="following" preload alt="Circleboom alternative for Twitter unfollow: the UnfollowX Pro Following page with the Don’t follow back tab, filters, whitelist shields and bulk actions" caption="UnfollowX Pro’s Following page (real interface, sample accounts)" sizes="(max-width: 960px) 100vw, 580px" className="lp-shot" />
      </section>

      <section className="container lp-section" aria-labelledby="options">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">Your options</div>
          <h2 id="options">Four Circleboom alternatives for unfollowing</h2>
          <p>All four are browser extensions, so they need a computer. The facts come from each extension’s own Chrome Web Store listing, checked in {checked}. We make the first one.</p>
        </div>
        <ExtensionTable />
        <p className="lp-note">For a longer comparison, with scripts and unfollowing by hand, read <Link href="/blog/best-free-x-unfollow-tools-what-to-look-for">the best X (Twitter) unfollow tools</Link>.</p>
      </section>

      <section className="container lp-section" aria-labelledby="compare">
        <div className="section-head" data-reveal="">
          <div className="eyebrow">Side by side</div>
          <h2 id="compare">UnfollowX Pro vs Circleboom for unfollowing</h2>
          <p>One job only: managing who you follow on X. Circleboom’s details come from <a href="https://help.circleboom.com/twitter" target="_blank" rel="noopener">its help center</a>, checked in {checked}. Where we could not confirm something, we say so.</p>
        </div>
        <div className="table-wrap" role="group" tabIndex={0} aria-label="UnfollowX Pro compared with Circleboom" data-reveal="">
          <table>
            <caption className="visually-hidden">UnfollowX Pro compared with Circleboom for managing an X following list</caption>
            <thead><tr><th scope="col">Feature</th><th scope="col">UnfollowX Pro</th><th scope="col">Circleboom</th></tr></thead>
            <tbody>{rows.map(([k, us, them]) => <tr key={k}><th scope="row">{k}</th><td>{us}</td><td>{them}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="lp-note">Circleboom is a trademark of its owner. UnfollowX Pro is not affiliated with Circleboom or X Corp.</p>
      </section>

      <section className="container lp-section" aria-labelledby="choose">
        <div className="lp-cards lp-cards-two" data-stagger="70">
          <div className="card">
            <span className="icon-tile green"><Icon name="check" /></span>
            <h2 id="choose" className="lp-card-title">Choose UnfollowX Pro if…</h2>
            <ul className="lp-points" role="list">
              <li><Icon name="check" />You mainly want to unfollow non-followers, inactive or low-quality accounts</li>
              <li><Icon name="check" />You want every feature free, with no plan limits</li>
              <li><Icon name="check" />You’d rather not connect your account to an online service</li>
              <li><Icon name="check" />You want a whitelist and Keep rules protecting every run</li>
            </ul>
          </div>
          <div className="card">
            <span className="icon-tile"><Icon name="layers" /></span>
            <h2 className="lp-card-title">Circleboom may suit you better if…</h2>
            <ul className="lp-points" role="list">
              <li><Icon name="check" />You also want post scheduling and analytics in the same tool</li>
              <li><Icon name="check" />You manage several social networks, not only X</li>
              <li><Icon name="check" />You want to unfollow from your phone</li>
              <li><Icon name="check" />You can’t install browser extensions on your computer</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="switch">
        <div className="lp-split">
          <div data-reveal="">
            <div className="eyebrow">Switching</div>
            <h2 id="switch">Switch in three steps</h2>
            <ol className="lp-steps" role="list" style={{ marginTop: 'var(--space-6)' }}>
              {switchSteps.map((s) => <li key={s.name}><div><b>{s.name}</b><span>{s.text}</span></div></li>)}
            </ol>
          </div>
          <Screenshot shot="settingsSpeed" alt="Twitter unfollow tool speed presets in UnfollowX Pro: Safe, Balanced and Fast, with delay, break and daily limit settings" caption="Speed presets: Safe, Balanced and Fast (real interface)" sizes="(max-width: 960px) 100vw, 580px" />
        </div>
      </section>

      <section className="container lp-section" aria-labelledby="cb-faq">
        <div className="section-head" data-reveal=""><div className="eyebrow">Questions</div><h2 id="cb-faq">Questions about switching from Circleboom</h2></div>
        <FaqAccordion items={faqs} idPrefix="cb-faq" />
      </section>

      <section className="container lp-section" aria-labelledby="cb-guides">
        <div className="section-head" data-reveal=""><div className="eyebrow">Related</div><h2 id="cb-guides">Compare and learn more</h2></div>
        <div className="article-grid">{guides.map((a) => <ArticleCard key={a.slug} article={a} location="circleboom_guides" />)}</div>
        <p className="lp-note">Also see <Link href="/alternatives">all unfollow tool alternatives</Link>, the <Link href="/mass-unfollow-twitter">mass unfollow tool</Link>, the <Link href="/twitter-non-followers-checker">non-followers checker</Link> and <Link href="/features">all features</Link>.</p>
      </section>

      <CtaBand location="circleboom_cta" title="Clean up who you follow, free." text="A focused, free alternative for unfollowing on Twitter (X). No password, no subscription, whitelist always respected." secondary={{ label: 'How mass unfollow works', href: '/mass-unfollow-twitter' }} />
    </>
  );
}
