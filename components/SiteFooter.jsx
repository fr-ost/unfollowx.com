import Link from 'next/link';
import Icon from '@/components/Icon';
import InstallLink from '@/components/InstallLink';
import { ConsentSettingsButton } from '@/components/Analytics';
import { CONTACT_EMAIL, PUBLISHER, STORE_URL, TELEGRAM_URL } from '@/lib/site';
import { LOCALES } from '@/lib/i18n';

const columns = [
  {
    title: 'Twitter (X) tools',
    links: [
      ['Mass unfollow on Twitter', '/mass-unfollow-twitter'],
      ['Unfollow non-followers', '/twitter-non-followers-checker'],
      ['See who unfollowed you', '/x-follower-tracker'],
      ['Unfollow tool alternatives', '/alternatives'],
      ['Circleboom alternative', '/alternatives/circleboom'],
      ['How to unfollow on Twitter', '/blog/how-to-unfollow-on-twitter']
    ]
  },
  {
    title: 'Product',
    links: [
      ['Features', '/features'],
      ['How it works', '/#how-it-works'],
      ['Setup guide', '/setup'],
      ['Changelog', '/changelog'],
      ['Chrome Web Store', STORE_URL]
    ]
  },
  {
    title: 'Learn',
    links: [
      ['How-to guides', '/guides'],
      ['Blog', '/blog'],
      ['FAQ', '/faq'],
      ['Free forever promise', '/#free-forever']
    ]
  },
  {
    title: 'Company',
    links: [
      ['About UnfollowX Pro', '/about'],
      ['Privacy policy', '/privacy'],
      ['Contact & support', '/faq#support'],
      ['Telegram support', TELEGRAM_URL],
      ['Email support', `mailto:${CONTACT_EMAIL}`]
    ]
  }
];

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link className="brand" href="/" data-nav="footer" data-nav-item="Home">
            <img src="/assets/logo.svg" alt="UnfollowX Pro" width="30" height="30" />
            <span>UnfollowX <span className="brand-pro">PRO</span></span>
          </Link>
          <p>A free Chrome extension to mass unfollow on Twitter (X): find non-followers, track follower changes and bulk unfollow at a safe pace. Free forever, with no premium plan.</p>
          <InstallLink location="footer" size="sm" />
        </div>
        {columns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map(([label, href]) => {
                const external = href.startsWith('http') || href.startsWith('mailto:');
                return (
                  <li key={label}>
                    {external ? (
                      href === STORE_URL ? (
                        <a href={href} target="_blank" rel="noopener" data-install="" data-location="footer_links">{label}</a>
                      ) : (
                        <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{label}</a>
                      )
                    ) : (
                      <Link href={href} data-nav="footer" data-nav-item={label}>{label}</Link>
                    )}
                  </li>
                );
              })}
              {column.title === 'Company' ? <li><ConsentSettingsButton /></li> : null}
            </ul>
          </div>
        ))}
      </div>
      <nav className="container footer-langs" aria-label="Languages">
        <span>Also available in</span>
        {LOCALES.map((l) => <Link key={l.slug} href={`/${l.slug}`} hrefLang={l.hreflang} lang={l.hreflang} data-nav="footer" data-nav-item={l.name}>{l.name}</Link>)}
      </nav>
      <div className="container footer-bottom">
        <span>© {year} UnfollowX Pro · A product of {PUBLISHER}</span>
        <span className="footer-promise"><Icon name="infinity" /> Free forever. No subscription. No premium paywall.</span>
        <span>UnfollowX Pro is independent and not affiliated with X Corp. X and Twitter are trademarks of their owners.</span>
      </div>
    </footer>
  );
}
