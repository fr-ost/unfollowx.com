import { DEVELOPER, EDGE_STORE_ID, EDGE_STORE_URL, EXTENSION, FORMER_NAMES, PUBLISHER, REQUIREMENTS, SITE_NAME, SITE_URL, STORE_ID, STORE_LISTING_NAME, STORE_STATS, STORE_URL } from '@/lib/site';
import { PUBLISHER_URL } from '@/lib/owner-inputs';

// "Official facts about UnfollowX Pro": one list shown on /about and printed at
// the top of /llms.txt, so people and AI tools read the same facts. Store facts
// come from STORE_STATS (lib/site.js); nothing here is typed twice.

const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function officialFacts() {
  return [
    { label: 'Official name', value: SITE_NAME },
    { label: 'Chrome Web Store title', value: STORE_LISTING_NAME },
    { label: 'Former names', value: `“${FORMER_NAMES[0]}” (renamed to UnfollowX Pro in version 7.3.4, November 2026). The old store description also called it “${FORMER_NAMES[1]}”.` },
    { label: 'Chrome Web Store ID', value: STORE_ID, href: STORE_URL },
    { label: 'Microsoft Edge Add-ons ID', value: EDGE_STORE_ID, href: EDGE_STORE_URL },
    { label: 'Publisher', value: PUBLISHER, href: PUBLISHER_URL || undefined },
    { label: 'Developer', value: DEVELOPER.name, href: DEVELOPER.url },
    { label: 'Website', value: SITE_URL.replace(/^https:\/\//, ''), href: `${SITE_URL}/` },
    { label: 'Current version', value: `${STORE_STATS.version}, updated ${longDate(STORE_STATS.updated)} (Chrome Web Store, checked ${longDate(STORE_STATS.checkedAt)})` },
    { label: 'Price', value: 'Free. No paid tier, subscription or trial.' },
    { label: 'Platform', value: `${REQUIREMENTS}. Works on x.com and twitter.com. It does not run on phones.` },
    { label: 'Languages', value: EXTENSION.languages.join(', ') }
  ];
}

export const DISAMBIGUATION = 'Other projects with similar names exist and are not related to UnfollowX Pro. The only official install links are the Chrome Web Store and Microsoft Edge Add-ons listings linked on this site.';
