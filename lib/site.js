// Single source of truth for site-wide constants. Values here were verified
// against the existing site and the extension source (manifest v7.3.5+).

export const SITE_URL = 'https://www.unfollowx.com';
export const SITE_NAME = 'UnfollowX Pro';

// The Chrome Web Store listing (current canonical URL since the rename to
// "UnfollowX Pro – Free & Unlimited…"; the old x-twitter-mass-unfollow-t slug redirects).
export const STORE_ID = 'igpjmagghnibmjkkdcgpjgpkfkpiglnl';
export const STORE_URL = `https://chromewebstore.google.com/detail/unfollowx-pro-%E2%80%93-free-unli/${STORE_ID}`;

// The Microsoft Edge Add-ons listing: same extension, same version, published
// by Unique Labs. It is new, so never print its user or review numbers.
export const EDGE_STORE_ID = 'icecikdoceikcpchfljkfdmekflndgme';
export const EDGE_STORE_URL = `https://microsoftedge.microsoft.com/addons/detail/unfollowx-pro-%E2%80%93-free-un/${EDGE_STORE_ID}`;

export const CONTACT_EMAIL = 'shahriar.bmb@gmail.com';
export const TELEGRAM_URL = 'https://t.me/igfrostt';
export const TELEGRAM_HANDLE = '@igfrostt';
export const STORE_REVIEWS_URL = `${STORE_URL}/reviews`;
// Chrome Web Store facts: the ONE place they live. Shown as visible text
// (components/StoreRating.jsx, /about, llms.txt) and used for the extension
// version (EXTENSION.version, SoftwareApplication.softwareVersion). Never put
// the rating in structured data: Google forbids aggregating ratings from other
// websites. Refresh with `npm run store:stats` (prints a diff; add --write to
// update this line). `users` is written exactly as the store shows it.
// seo:check warns when checkedAt is more than 30 days old.
export const STORE_STATS = { rating: 4.9, ratingCount: 87, best: 5, users: '1,500', version: '7.4.2', updated: '2026-12-04', checkedAt: '2026-12-22' };

export const DEVELOPER = { name: 'Shahriar Ahmed', url: 'https://www.shahriarahmed.net' };
export const PUBLISHER = 'Unique Labs';

// The one-line description used everywhere machines read it (SoftwareApplication,
// Organization, llms.txt) and on the About page, so every source says the same.
export const PRODUCT_DESCRIPTION = 'UnfollowX Pro is a free Chrome extension that finds who doesn’t follow you back on X (Twitter), shows who unfollowed you, and bulk unfollows the accounts you choose at a safe pace.';

// Earlier names of the same extension (same store ID, data and settings):
// renamed to UnfollowX Pro in v7.3.4 (November 2026).
export const FORMER_NAMES = ['X (Twitter) Mass Unfollow Tool – Free & Unlimited', 'X Unfollow Manager Pro'];
export const STORE_LISTING_NAME = 'UnfollowX Pro – Free & Unlimited Mass Unfollow on X (Twitter)';
export const SUPPORT_URL = `${SITE_URL}/faq#support`;

// Extension facts used in copy. Update when a new extension version ships.
export const EXTENSION = {
  // Current Chrome Web Store version, from STORE_STATS (used for
  // SoftwareApplication.softwareVersion and the About page).
  version: STORE_STATS.version,
  // First version the current privacy policy describes (7.4.0: mute, remove
  // followers, the private keep-reading list, weekly check-in, backups, browser
  // type in statistics). Independent of `version` so a release bump doesn't
  // rewrite the policy.
  privacyPolicyFrom: '7.4.0',
  minChrome: 116,
  // Interface languages, named as the extension's language picker names them
  // (shared/i18n.js). Japanese, French and German arrived in 7.4.0.
  languages: ['English', 'Español', 'Português (Brasil)', 'हिन्दी', 'Bahasa Indonesia', 'Türkçe', 'العربية', '日本語', 'Français', 'Deutsch'],
  defaultDailyLimit: 400,
  presets: [
    { name: 'Safe', delay: '15–35 s', restEvery: 30, rest: '10 min', daily: 250 },
    { name: 'Balanced', delay: '8–20 s', restEvery: 50, rest: '6 min', daily: 400 },
    { name: 'Fast', delay: '4–10 s', restEvery: 80, rest: '5 min', daily: 1000 }
  ]
};

// Where it runs, in one sentence: Official facts and SoftwareApplication.
export const REQUIREMENTS = `Google Chrome ${EXTENSION.minChrome} or later, or Microsoft Edge, on a computer`;

export const PRIMARY_CTA = 'Add to Chrome — Free Forever';

export const NAV_ITEMS = [
  { label: 'Features', href: '/features', match: (p) => p === '/features' },
  { label: 'Mass Unfollow', href: '/mass-unfollow-twitter', match: (p) => p === '/mass-unfollow-twitter' },
  { label: 'Who Unfollowed Me', href: '/x-follower-tracker', match: (p) => p === '/x-follower-tracker' },
  { label: 'How-to Guides', href: '/guides', match: (p) => p === '/guides' || p === '/setup' },
  { label: 'Blog', href: '/blog', match: (p) => p.startsWith('/blog') },
  { label: 'FAQ', href: '/faq', match: (p) => p === '/faq' }
];

export const absoluteUrl = (path = '/') => SITE_URL + (path === '/' ? '/' : path);
