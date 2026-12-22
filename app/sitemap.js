import { getArticles } from '@/lib/blog';
import { latestRelease } from '@/lib/changelog';
import { LANGUAGE_ALTERNATES, LOCALES } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';
import { TOOL_PAGES, toolAlternates, toolLocales } from '@/lib/tool-pages';

// Indexable pages only. lastModified reflects the last material content
// change, not the build time. Localized pages carry hreflang alternates and
// pages with real screenshots list them for image search.
const SITE_UPDATED = new Date('2026-11-18T00:00:00.000Z');
const SEO_UPDATED = new Date('2026-11-22T00:00:00.000Z');
const abs = (p) => SITE_URL + (p === '/' ? '/' : p);
const absMap = (map) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k, abs(v)]));
const languages = absMap(LANGUAGE_ALTERNATES);
// The three tool pages form one hreflang cluster each (English + translations).
// Key facts on every tool page (all languages) moved to 7.4.2 and 10 languages.
const TOOL_UPDATED = new Date('2026-12-22T00:00:00.000Z');
// The showcase video (and its section in the privacy policy) went live here.
const VIDEO_UPDATED = new Date('2026-12-22T00:00:00.000Z');
const toolLanguages = Object.fromEntries(TOOL_PAGES.map((page) => [page, absMap(toolAlternates(page))]));
const shot = (name) => `${SITE_URL}/images/screenshots/${name}.webp`;

const pages = [
  { path: '/', priority: 1, changeFrequency: 'weekly', languages: true, updated: VIDEO_UPDATED, images: [shot('unfollowx-pro-popup-scan-results-light-v7-4'), shot('unfollowx-pro-dashboard-overview-light-v7-4'), shot('unfollowx-pro-dashboard-inactive-accounts-dark-v7-4')] },
  { path: '/features', priority: 0.9, changeFrequency: 'monthly', updated: new Date('2026-12-22T00:00:00.000Z'), images: [shot('unfollowx-pro-dashboard-followers-unfollowed-you-v7-4'), shot('unfollowx-pro-dashboard-suggested-light-v7-4'), shot('unfollowx-pro-dashboard-likely-bots-dark-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4'), shot('unfollowx-pro-settings-speed-presets-v7-4'), shot('unfollowx-pro-popup-paced-run-light-v7-4')] },
  { path: '/mass-unfollow-twitter', priority: 0.9, changeFrequency: 'monthly', updated: VIDEO_UPDATED, images: [shot('unfollowx-pro-popup-paced-run-light-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4')] },
  { path: '/twitter-non-followers-checker', priority: 0.8, changeFrequency: 'monthly', updated: TOOL_UPDATED, images: [shot('unfollowx-pro-popup-scan-results-light-v7-4'), shot('unfollowx-pro-dashboard-following-review-v7-4')] },
  { path: '/x-follower-tracker', priority: 0.8, changeFrequency: 'monthly', updated: TOOL_UPDATED, images: [shot('unfollowx-pro-dashboard-followers-unfollowed-you-v7-4'), shot('unfollowx-pro-popup-scan-results-dark-v7-4')] },
  { path: '/setup', priority: 0.8, changeFrequency: 'monthly', updated: VIDEO_UPDATED, images: [shot('unfollowx-pro-settings-speed-presets-v7-4'), shot('unfollowx-pro-settings-keep-rules-v7-4')] },
  { path: '/guides', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/faq', priority: 0.7, changeFrequency: 'monthly', updated: new Date('2026-12-22T00:00:00.000Z') },
  { path: '/alternatives', priority: 0.6, changeFrequency: 'monthly', updated: new Date('2026-12-02T00:00:00.000Z') },
  { path: '/alternatives/circleboom', priority: 0.6, changeFrequency: 'monthly', updated: SEO_UPDATED, images: [shot('unfollowx-pro-dashboard-following-review-v7-4'), shot('unfollowx-pro-settings-speed-presets-v7-4')] },
  { path: '/about', priority: 0.4, changeFrequency: 'yearly', updated: new Date('2026-12-22T00:00:00.000Z') },
  { path: '/changelog', priority: 0.5, changeFrequency: 'weekly', updated: new Date(`${latestRelease.date}T00:00:00.000Z`) },
  { path: '/privacy', priority: 0.4, changeFrequency: 'yearly', updated: VIDEO_UPDATED }
];

export default function sitemap() {
  return [
    ...pages.map((p) => ({
      url: abs(p.path),
      lastModified: p.updated || SITE_UPDATED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      ...(p.languages ? { alternates: { languages } } : {}),
      ...(toolLanguages[p.path.slice(1)] ? { alternates: { languages: toolLanguages[p.path.slice(1)] } } : {}),
      ...(p.images ? { images: p.images } : {})
    })),
    ...LOCALES.map((l) => ({
      url: abs(`/${l.slug}`),
      lastModified: SITE_UPDATED,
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
    ...getArticles().map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: new Date(`${a.updatedAt}T00:00:00.000Z`), changeFrequency: 'monthly', priority: 0.7 }))
  ];
}
