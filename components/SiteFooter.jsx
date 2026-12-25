import Link from 'next/link';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import { ConsentSettingsButton } from '@/components/Analytics';
import { CONTACT_EMAIL, EDGE_STORE_URL, PUBLISHER, STORE_URL, TELEGRAM_URL } from '@/lib/site';
import { LOCALES } from '@/lib/i18n';
import { PUBLISHER_URL } from '@/lib/owner-inputs';

// Footer columns as [label key, href]. English labels are the defaults; the
// localized pages pass translated labels (content/tool-pages/<locale>/_frame.json)
// and, when translations exist, the tool links point to /<locale>/<page>.
const EN_LINKS = {
  massUnfollow: 'Mass unfollow on Twitter',
  checker: 'Unfollow non-followers',
  tracker: 'See who unfollowed you',
  alternatives: 'Unfollow tool alternatives',
  circleboom: 'Circleboom alternative',
  howToUnfollow: 'How to unfollow on Twitter',
  features: 'Features',
  howItWorks: 'How it works',
  setup: 'Setup guide',
  video: 'Video walkthrough',
  changelog: 'Changelog',
  store: 'Chrome Web Store',
  edgeStore: 'Microsoft Edge Add-ons',
  guides: 'How-to guides',
  blog: 'Blog',
  faq: 'FAQ',
  promise: 'Free forever promise',
  about: 'About UnfollowX Pro',
  privacy: 'Privacy policy',
  contact: 'Contact & support',
  telegram: 'Telegram support',
  email: 'Email support',
  analytics: 'Analytics settings'
};
const EN_COLUMNS = { tools: 'Twitter (X) tools', product: 'Product', learn: 'Learn', company: 'Company' };

const columns = (tool) => [
  { key: 'tools', links: [['massUnfollow', tool('mass-unfollow-twitter')], ['checker', tool('twitter-non-followers-checker')], ['tracker', tool('x-follower-tracker')], ['alternatives', '/alternatives'], ['circleboom', '/alternatives/circleboom'], ['howToUnfollow', '/blog/how-to-unfollow-on-twitter']] },
  { key: 'product', links: [['features', '/features'], ['howItWorks', '/#how-it-works'], ['setup', '/setup'], ['video', '/video'], ['changelog', '/changelog'], ['store', STORE_URL], ['edgeStore', EDGE_STORE_URL]] },
  { key: 'learn', links: [['guides', '/guides'], ['blog', '/blog'], ['faq', '/faq'], ['promise', '/#free-forever']] },
  { key: 'company', links: [['about', '/about'], ['privacy', '/privacy'], ['contact', '/faq#support'], ['telegram', TELEGRAM_URL], ['email', `mailto:${CONTACT_EMAIL}`]] }
];

export default function SiteFooter({ locale = null, labels = null, localTools = false }) {
  const year = new Date().getFullYear();
  const F = labels?.footer || {};
  const linkLabel = (key) => F.links?.[key] || EN_LINKS[key];
  const tool = (page) => (locale && localTools ? `/${locale}/${page}` : `/${page}`);
  const english = (href) => (locale && href.startsWith('/') && !href.startsWith(`/${locale}/`) ? { hrefLang: 'en' } : {});
  const otherLanguages = locale ? LOCALES.filter((l) => l.slug !== locale) : LOCALES;
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link className="brand" href={locale ? `/${locale}` : '/'} data-nav="footer" data-nav-item="Home">
            <img src="/assets/logo.svg" alt="" width="30" height="30" />
            <span>UnfollowX <span className="brand-pro">PRO</span></span>
          </Link>
          <p>{F.blurb || 'A free Chrome extension to mass unfollow on Twitter (X): find non-followers, track follower changes and bulk unfollow at a safe pace. Free forever, with no premium plan.'}</p>
          <InstallLink location="footer" size="sm" phone="compact" srLabel={labels?.opensStore}>{labels ? labels.mobileCta : undefined}</InstallLink>
        </div>
        {columns(tool).map((column) => (
          <div className="footer-col" key={column.key}>
            <h2>{F.columns?.[column.key] || EN_COLUMNS[column.key]}</h2>
            <ul>
              {column.links.map(([key, href]) => {
                const label = linkLabel(key);
                const external = href.startsWith('http') || href.startsWith('mailto:');
                return (
                  <li key={key}>
                    {external ? (
                      href === STORE_URL || href === EDGE_STORE_URL ? (
                        <a href={href} target="_blank" rel="noopener" data-install="" data-location="footer_links">{label}</a>
                      ) : (
                        <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{label}</a>
                      )
                    ) : (
                      <Link href={href} {...english(href)} data-nav="footer" data-nav-item={EN_LINKS[key]}>{label}</Link>
                    )}
                  </li>
                );
              })}
              {column.key === 'company' ? <li><ConsentSettingsButton label={linkLabel('analytics')} /></li> : null}
            </ul>
          </div>
        ))}
      </div>
      <nav className="container footer-langs" aria-label={F.languages || 'Languages'}>
        <span>{F.languages || 'Also available in'}</span>
        {locale ? <Link href="/" hrefLang="en" lang="en" data-nav="footer" data-nav-item="English">English</Link> : null}
        {otherLanguages.map((l) => <Link key={l.slug} href={`/${l.slug}`} hrefLang={l.hreflang} lang={l.hreflang} data-nav="footer" data-nav-item={l.name}>{l.name}</Link>)}
      </nav>
      <div className="container footer-bottom">
        <span>© {year} UnfollowX Pro {F.productOf ? `· ${F.productOf}` : 'by'} <a href={PUBLISHER_URL} target="_blank" rel="noopener">{PUBLISHER}</a></span>
        <span className="footer-promise"><Icon name="infinity" /> {F.promise || 'Free forever. No subscription. No premium paywall.'}</span>
        <span>{F.independent || 'UnfollowX Pro is independent and not affiliated with X Corp. X and Twitter are trademarks of their owners.'}</span>
        {locale && F.englishPages ? <span>{F.englishPages}</span> : null}
      </div>
    </footer>
  );
}
