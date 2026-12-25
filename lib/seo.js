import { DEVELOPER, EDGE_STORE_URL, EXTENSION, FORMER_NAMES, PRODUCT_DESCRIPTION, PUBLISHER, REQUIREMENTS, SITE_NAME, SITE_URL, STORE_LISTING_NAME, STORE_STATS, STORE_URL, SUPPORT_URL, TELEGRAM_URL, absoluteUrl } from '@/lib/site';
import { AUTHOR_PROFILES, PRODUCT_PROFILES, PUBLISHER_URL } from '@/lib/owner-inputs';
import { isoDateTime } from '@/lib/dates';

/**
 * Builds a complete, unique metadata object for a page: title, description,
 * self-canonical, hreflang (+ x-default), robots, Open Graph and Twitter card.
 *
 * - English-only pages get a self-referencing `en` + `x-default` pair.
 *   Pages with translations (the homepage and /es, /pt-br…) pass `languages`.
 * - Open Graph / Twitter images (1200×630 PNG) come from the nearest
 *   opengraph-image.jsx file convention; pass `image` only for routes that
 *   reuse another route's card.
 * - `noindex` is for utility pages (404 etc.); real pages are index, follow.
 */
export function buildMetadata({
  title, description, path, locale = 'en_US', languages, type = 'website',
  absoluteTitle = false, noindex = false, image, extra = {}
}) {
  const url = absoluteUrl(path);
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: languages || { en: path, 'x-default': path },
      types: FEED_ALTERNATE
    },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: { type, url, siteName: SITE_NAME, title, description, locale, ...(images ? { images } : {}), ...(extra.openGraph || {}) },
    twitter: { card: 'summary_large_image', title, description, ...(images ? { images: [image] } : {}) },
    ...Object.fromEntries(Object.entries(extra).filter(([key]) => key !== 'openGraph'))
  };
}

export const FEED_ALTERNATE = { 'application/rss+xml': [{ url: '/feed.xml', title: 'UnfollowX Pro Blog' }] };
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;
// For pages that mention the extension without the full SoftwareApplication
// node: enough to say what the ID is. CreativeWork is the parent type, so no
// page claims an app entry with missing fields.
export const SOFTWARE_REF = { '@type': 'CreativeWork', '@id': SOFTWARE_ID, name: SITE_NAME, url: `${SITE_URL}/` };
// The developer and the publisher have their own websites, which describe them
// under these IDs: using the same IDs here says it is the same person and company.
// Both nodes are in the site graph on every page (app/_root/RootDocument.jsx).
export const AUTHOR_ID = 'https://www.shahriarahmed.net/#person';
export const PUBLISHER_ID = 'https://www.uniquelabs.org/#organization';

export function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

// Unique Labs publishes UnfollowX Pro (the Chrome Web Store lists it as the
// developer). `url` comes from lib/owner-inputs.js.
export const publisherSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': PUBLISHER_ID,
  name: PUBLISHER,
  ...(PUBLISHER_URL ? { url: PUBLISHER_URL } : {})
};

// The brand is always the full name "UnfollowX Pro": other, unrelated projects
// use the bare name "UnfollowX", so it is not claimed as an alternate name.
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/icon128.png`, width: 128, height: 128 },
  description: PRODUCT_DESCRIPTION,
  // Profiles that belong to this product (plus any the owner adds), so search
  // engines and AI tools connect the brand to this site and nothing else.
  sameAs: [...new Set([STORE_URL, EDGE_STORE_URL, TELEGRAM_URL, ...PRODUCT_PROFILES])],
  parentOrganization: { '@id': PUBLISHER_ID },
  founder: { '@id': AUTHOR_ID },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', url: SUPPORT_URL, availableLanguage: ['en'] }
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  alternateName: ['unfollowx.com'],
  url: `${SITE_URL}/`,
  inLanguage: ['en', 'es', 'pt-BR', 'hi', 'id', 'tr', 'ar', 'ja', 'fr', 'de'],
  publisher: { '@id': ORGANIZATION_ID }
};

export const authorSchema = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: DEVELOPER.name,
  url: DEVELOPER.url,
  sameAs: [DEVELOPER.url, ...AUTHOR_PROFILES],
  jobTitle: 'Developer of UnfollowX Pro',
  worksFor: { '@id': PUBLISHER_ID }
};

// Only verifiable facts: free (price 0), Chrome and Edge, the real store URLs.
// No ratings, reviews, user or download counts: Google's review snippet rules
// forbid aggregating ratings from other websites (such as the Chrome Web Store),
// so the store rating is shown as visible text only (components/StoreRating.jsx).
export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': SOFTWARE_ID,
  name: SITE_NAME,
  // The store listing's full title and the extension's former names.
  alternateName: [STORE_LISTING_NAME, ...FORMER_NAMES],
  applicationCategory: 'BrowserApplication',
  applicationSubCategory: 'Chrome extension',
  operatingSystem: 'Chrome',
  url: `${SITE_URL}/`,
  downloadUrl: STORE_URL,
  installUrl: STORE_URL,
  softwareVersion: EXTENSION.version,
  softwareRequirements: REQUIREMENTS,
  releaseNotes: `${SITE_URL}/changelog`,
  dateModified: isoDateTime(STORE_STATS.updated),
  isAccessibleForFree: true,
  inLanguage: ['en', 'es', 'pt-BR', 'hi', 'id', 'tr', 'ar', 'ja', 'fr', 'de'],
  description: PRODUCT_DESCRIPTION,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: STORE_URL },
  sameAs: [STORE_URL, EDGE_STORE_URL],
  featureList: [
    'Find accounts that don’t follow you back on X (Twitter)',
    'See who unfollowed you with follower snapshots',
    'Find inactive accounts by their newest post',
    'Identify accounts without a blue check',
    'Search and filter your following list',
    'Whitelist and Keep rules to protect accounts',
    'Import a whitelist from a CSV or text file, with a preview before anything changes',
    'Bulk unfollow with delays, breaks and a daily limit',
    'Follow back and follow again from history',
    'CSV import and export',
    `Multiple X accounts, light and dark themes, ${EXTENSION.languages.length} languages`,
    'Suggested tab: the accounts most worth unfollowing first, with the reasons',
    'Mute instead of unfollow, and unmute from History',
    'Unfollow but keep reading: accounts go to a private X list first',
    'Remove spam and bot followers found on the Likely bots tab',
    'Optional weekly check-in that only reads',
    'Smart groups that update after every scan',
    'Keyboard shortcuts',
    'Back up everything to one file and restore it'
  ],
  screenshot: [
    { '@type': 'ImageObject', url: `${SITE_URL}/images/screenshots/unfollowx-pro-popup-scan-results-light-v7-4.webp`, width: 760, height: 1018, caption: 'UnfollowX Pro popup after a scan' },
    { '@type': 'ImageObject', url: `${SITE_URL}/images/screenshots/unfollowx-pro-dashboard-following-review-v7-4.webp`, width: 2720, height: 2000, caption: 'Following review with filters and selection' },
    { '@type': 'ImageObject', url: `${SITE_URL}/images/screenshots/unfollowx-pro-dashboard-followers-unfollowed-you-v7-4.webp`, width: 2720, height: 1360, caption: 'Followers page: who unfollowed you' }
  ],
  publisher: { '@id': PUBLISHER_ID },
  author: { '@id': AUTHOR_ID }
};
