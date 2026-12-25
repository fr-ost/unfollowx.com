import { articleAlternates, articleLocales, articlePath, getArticles, getLocalArticles } from '@/lib/blog';
import { latestRelease } from '@/lib/changelog';
import { closedToolPath, closedTools } from '@/lib/closed-tools';
import { LANGUAGE_ALTERNATES, LOCALES } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';
import { TOOL_PAGES, toolAlternates, toolLocales } from '@/lib/tool-pages';

// Indexable pages only. lastModified reflects the last material content
// change, not the build time: when a page's text changes, change its date here
// (articles: updatedAt in lib/blog.js). Localized pages carry hreflang
// alternates and pages with real screenshots list them for image search.
const day = (d) => new Date(`${d}T00:00:00.000Z`);
const abs = (p) => SITE_URL + (p === '/' ? '/' : p);
const absMap = (map) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k, abs(v)]));
const languages = absMap(LANGUAGE_ALTERNATES);
// The three tool pages form one hreflang cluster each (English + translations).
// Every language says "free, computer only" near the top since this date.
const TOOL_UPDATED = day('2026-12-25');
const LOCALE_HOME_UPDATED = day('2026-12-25');
const toolLanguages = Object.fromEntries(TOOL_PAGES.map((page) => [page, absMap(toolAlternates(page))]));
const shot = (name) => `${SITE_URL}/images/screenshots/${name}.webp`;

const pages = [
  { path: '/', priority: 1, changeFrequency: 'weekly', languages: true, updated: day('2026-12-25'), images: [shot('unfollowx-pro-popup-scan-results-light-v7-4'), shot('unfollowx-pro-dashboard-overview-light-v7-4'), shot('unfollowx-pro-dashboard-inactive-accounts-dark-v7-4')] },
  { path: '/features', priority: 0.9, changeFrequency: 'monthly', updated: day('2026-12-22'), images: [shot('unfollowx-pro-dashboard-followers-unfollowed-you-v7-4'), shot('unfollowx-pro-dashboard-suggested-light-v7-4'), shot('unfollowx-pro-dashboard-likely-bots-dark-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4'), shot('unfollowx-pro-settings-speed-presets-v7-4'), shot('unfollowx-pro-popup-paced-run-light-v7-4')] },
  { path: '/mass-unfollow-twitter', priority: 0.9, changeFrequency: 'monthly', updated: day('2026-12-25'), images: [shot('unfollowx-pro-popup-paced-run-light-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4')] },
  { path: '/twitter-non-followers-checker', priority: 0.8, changeFrequency: 'monthly', updated: TOOL_UPDATED, images: [shot('unfollowx-pro-popup-scan-results-light-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4')] },
  { path: '/x-follower-tracker', priority: 0.8, changeFrequency: 'monthly', updated: TOOL_UPDATED, images: [shot('unfollowx-pro-dashboard-followers-unfollowed-you-v7-4'), shot('unfollowx-pro-popup-scan-results-dark-v7-4')] },
  { path: '/setup', priority: 0.8, changeFrequency: 'monthly', updated: day('2026-12-25'), images: [shot('unfollowx-pro-settings-speed-presets-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4')] },
  { path: '/video', priority: 0.6, changeFrequency: 'yearly', updated: day('2026-12-25') },
  { path: '/guides', priority: 0.7, changeFrequency: 'monthly', updated: day('2026-12-25') },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly', updated: day(getArticles()[0].updatedAt) },
  { path: '/faq', priority: 0.7, changeFrequency: 'monthly', updated: day('2026-12-25') },
  { path: '/alternatives', priority: 0.6, changeFrequency: 'monthly', updated: day('2026-12-25') },
  { path: '/alternatives/circleboom', priority: 0.6, changeFrequency: 'monthly', updated: day('2026-12-25'), images: [shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-speed-presets-v7-4')] },
  ...closedTools.map((t) => ({ path: closedToolPath(t.slug), priority: 0.6, changeFrequency: 'yearly', updated: day(t.updated) })),
  { path: '/about', priority: 0.4, changeFrequency: 'yearly', updated: day('2026-12-25') },
  { path: '/changelog', priority: 0.5, changeFrequency: 'weekly', updated: day(latestRelease.date) },
  { path: '/privacy', priority: 0.4, changeFrequency: 'yearly', updated: day('2026-12-26') }
];

export default function sitemap() {
  return [
    ...pages.map((p) => ({
      url: abs(p.path),
      lastModified: p.updated,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      ...(p.languages ? { alternates: { languages } } : {}),
      ...(toolLanguages[p.path.slice(1)] ? { alternates: { languages: toolLanguages[p.path.slice(1)] } } : {}),
      ...(p.images ? { images: p.images } : {})
    })),
    ...LOCALES.map((l) => ({
      url: abs(`/${l.slug}`),
      lastModified: LOCALE_HOME_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages },
      images: [shot('unfollowx-pro-popup-scan-results-light-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4')]
    })),
    ...toolLocales().flatMap((l) => TOOL_PAGES.map((page) => ({
      url: abs(`/${l.slug}/${page}`),
      lastModified: TOOL_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: toolLanguages[page] },
      images: pages.find((p) => p.path === `/${page}`)?.images
    }))),
    ...getArticles().map((a) => ({
      url: abs(articlePath(a.slug)),
      lastModified: day(a.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
      ...(articleLocales(a.slug).length ? { alternates: { languages: absMap(articleAlternates(a.slug)) } } : {})
    })),
    ...LOCALES.flatMap((l) => getLocalArticles(l.slug).map((a) => ({
      url: abs(articlePath(a.slug, l.slug)),
      lastModified: day(a.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: absMap(articleAlternates(a.slug)) }
    })))
  ];
}
