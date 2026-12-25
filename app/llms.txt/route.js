import { articlePath, getArticles, getLocalArticles } from '@/lib/blog';
import { latestRelease } from '@/lib/changelog';
import { closedToolPath, closedTools } from '@/lib/closed-tools';
import { features } from '@/lib/features';
import { LOCALES } from '@/lib/i18n';
import { TOOL_PAGES, hasToolPages } from '@/lib/tool-pages';
import { PUBLISHER_URL } from '@/lib/owner-inputs';
import { DEVELOPER, EXTENSION, PRODUCT_DESCRIPTION, PUBLISHER, SITE_URL, STORE_STATS, STORE_URL, EDGE_STORE_URL } from '@/lib/site';
import { DISAMBIGUATION, officialFacts } from '@/lib/official-facts';

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI
// assistants and AI search engines. Generated at build time from site data.
export const dynamic = 'force-static';

export function GET() {
  const body = `# UnfollowX Pro

> ${PRODUCT_DESCRIPTION} No subscription, premium tier, sign-up or X password. Lists, scans and history stay in Chrome extension storage. Independent product, not affiliated with X Corp.

## Official facts
${officialFacts().map((f) => `- ${f.label}: ${f.value}${f.href && f.href !== f.value ? ` (${f.href})` : ''}`).join('\n')}
- Note: ${DISAMBIGUATION} Official install links: ${STORE_URL} (Chrome) and ${EDGE_STORE_URL} (Microsoft Edge)

## Key facts
- Pacing: Safe / Balanced / Fast presets or custom delays, breaks and a rolling daily limit (400 by default). X still applies its own limits; no tool can guarantee X won't limit an account.
- Privacy: never asks for the X password; anonymous usage statistics and optional anonymous feature usage can be turned off in Settings.
- Languages: ${EXTENSION.languages.join(', ')}.
- Chrome Web Store: ${STORE_STATS.rating.toFixed(1)}/5 from ${STORE_STATS.ratingCount} ratings, ${STORE_STATS.users} users, version ${STORE_STATS.version} (updated ${STORE_STATS.updated}; checked ${STORE_STATS.checkedAt}).
- Made by: ${DEVELOPER.name} (${DEVELOPER.url}), published by ${PUBLISHER} (${PUBLISHER_URL}). About: ${SITE_URL}/about
- Install in Google Chrome: ${STORE_URL}
- Install in Microsoft Edge: ${EDGE_STORE_URL}
- Phones: it does not run on phones or tablets. Use it in Chrome or Edge on a computer; the changes apply to the same X account everywhere.

## Main pages
- [Home](${SITE_URL}/): mass unfollow on Twitter (X), product overview and interactive demo
- [Mass unfollow on Twitter (X)](${SITE_URL}/mass-unfollow-twitter): the bulk unfollow tool, with filters, pacing, whitelist, FAQ
- [Unfollow non-followers on Twitter (X)](${SITE_URL}/twitter-non-followers-checker): free non-followers checker
- [See who unfollowed you on Twitter (X)](${SITE_URL}/x-follower-tracker): follower tracker
- [Unfollow tool alternatives](${SITE_URL}/alternatives): alternatives hub and comparisons
- [Circleboom alternatives](${SITE_URL}/alternatives/circleboom): four extensions compared for unfollowing, and when Circleboom fits better
${closedTools.map((t) => `- [${t.name} alternative](${SITE_URL}${closedToolPath(t.slug)}): ${t.card}`).join('\n')}
- [Features](${SITE_URL}/features): every feature, each linked to a guide
- [About](${SITE_URL}/about): who makes UnfollowX Pro, official facts
- [Changelog](${SITE_URL}/changelog): every release, newest first (latest: ${latestRelease.version}, ${latestRelease.date})
- [Setup guide](${SITE_URL}/setup)
- [Video](${SITE_URL}/video): a 3:57 walkthrough of a full cleanup, with chapters and transcript (made in November 2026)
- [How-to guides](${SITE_URL}/guides)
- [FAQ](${SITE_URL}/faq)
- [Privacy policy](${SITE_URL}/privacy)

## Features
${features.map((f) => `- ${f.title}: ${f.short}`).join('\n')}

## Guides
${getArticles().map((a) => `- [${a.title}](${SITE_URL}/blog/${a.slug}): ${a.description}`).join('\n')}

## Other languages
${LOCALES.map((l) => {
  const pages = hasToolPages(l.slug) ? TOOL_PAGES.map((page) => `  - [${page}](${SITE_URL}/${l.slug}/${page})`).join('\n') : '';
  const guides = getLocalArticles(l.slug).map((g) => `  - [${g.title}](${SITE_URL}${articlePath(g.slug, l.slug)})`).join('\n');
  return `- [${l.name}](${SITE_URL}/${l.slug})${pages ? `\n${pages}` : ''}${guides ? `\n${guides}` : ''}`;
}).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
