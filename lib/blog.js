import fs from 'node:fs';
import path from 'node:path';
import { EXTENSIONS } from '@/lib/competitors';
import { LOCALES, hasLocalArticle, localizeLinks } from '@/lib/i18n';
import { headingsOf, parseMarkdown, wordCount } from '@/lib/markdown';

// Blog registry. Article bodies live in content/articles/<slug>.md and are
// read at build time (every article page is statically generated).
// Keyword targeting per article is documented in SEO/keyword-research.md.

export const categories = [
  { id: 'unfollow-guides', name: 'X Unfollow Guides', description: 'Bulk and selective unfollowing on X, done carefully: pacing, protection and recovery.' },
  { id: 'followers', name: 'Followers & Non-Followers', description: 'Who follows you back, who left, and how follower tracking actually works.' },
  { id: 'account-management', name: 'X Account Management', description: 'Keeping your following list, data and multiple accounts organised.' },
  { id: 'tutorials', name: 'Tutorials', description: 'Step-by-step walkthroughs for specific UnfollowX Pro tasks.' },
  { id: 'tips', name: 'Tips & Best Practices', description: 'How to choose tools and make good decisions about your X network.' }
];

const ORIGINAL = '2026-11-04';
const REVISED = '2026-11-06';

const registry = [
  {
    slug: 'mass-unfollow-on-x-from-phone',
    title: 'Can You Mass Unfollow on X From Your Phone?',
    seoTitle: 'Can You Mass Unfollow on X From Your Phone?',
    seoTitleAbsolute: true,
    description: 'X has no bulk unfollow button on iPhone or Android. See how to unfollow one by one, what to check before you trust a phone app, and how to do it on a computer.',
    category: 'unfollow-guides', icon: 'smartphone', cover: 'blue', coverChips: ['iPhone', 'Android'],
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    related: ['how-to-unfollow-on-twitter', 'how-to-mass-unfollow-accounts-on-x', 'best-free-x-unfollow-tools-what-to-look-for']
  },
  {
    slug: 'twitter-mass-unfollow-script-vs-extension',
    title: 'Twitter (X) Mass Unfollow Script vs Extension: The Risks',
    seoTitle: 'Twitter (X) Mass Unfollow Script vs Extension: The Risks',
    seoTitleAbsolute: true,
    description: 'Thinking of a Twitter (X) mass unfollow script? What console scripts do, why they risk your list and account, when they are fine and how an extension differs.',
    category: 'tips', icon: 'alert', cover: 'red', coverChips: ['Console', 'No undo'],
    publishedAt: '2026-12-02', updatedAt: '2026-12-25',
    related: ['x-twitter-unfollow-limit-per-day', 'how-to-unfollow-everyone-on-x', 'best-free-x-unfollow-tools-what-to-look-for']
  },
  {
    slug: 'x-twitter-unfollow-limit-per-day',
    title: 'Twitter (X) Unfollow Limit per Day: What X Allows in 2026',
    seoTitle: 'Twitter (X) Unfollow Limit per Day: What X Allows in 2026',
    seoTitleAbsolute: true,
    description: 'Is there a Twitter (X) unfollow limit per day? What X publishes (400 follows a day), what a limit looks like, what to do if you hit one, and how to pace.',
    category: 'unfollow-guides', icon: 'clock', cover: 'amber', coverChips: ['400 / day', 'Rolling 24 h'],
    publishedAt: '2026-12-02', updatedAt: '2026-12-25',
    related: ['how-to-mass-unfollow-accounts-on-x', 'twitter-mass-unfollow-script-vs-extension', 'x-following-vs-followers-explained']
  },
  {
    slug: 'how-to-unfollow-on-twitter',
    title: 'How to Unfollow on X (Twitter): Web, iPhone and Android',
    // Full <title> as written (no " | UnfollowX Pro" suffix): it is long enough on its own.
    seoTitle: 'How to Unfollow on X (Twitter): Web, iPhone and Android',
    seoTitleAbsolute: true,
    description: 'How to unfollow on X (Twitter) on the web, iPhone and Android, what to do if the button says Subscribe, and how to unfollow hundreds of accounts at once.',
    category: 'unfollow-guides', icon: 'userMinus', cover: 'blue', coverChips: ['Following', 'Unfollow'],
    publishedAt: '2026-11-22', updatedAt: '2026-12-25',
    related: ['how-to-mass-unfollow-accounts-on-x', 'mute-vs-unfollow-vs-block-on-x', 'how-to-recover-from-an-accidental-unfollow-on-x'],
    // Emitted as HowTo JSON-LD on the article page (the web method, as written in the article).
    howTo: {
      name: 'How to unfollow someone on Twitter (X) on the web',
      steps: [
        { name: 'Open their profile', text: 'Go to the profile of the account you want to unfollow on x.com or twitter.com.' },
        { name: 'Click Following', text: 'Hover over the Following button next to their name; it turns into Unfollow. Click it.' },
        { name: 'Confirm', text: 'If X asks you to confirm, click Unfollow again. The button changes back to Follow.' }
      ]
    }
  },
  {
    slug: 'how-to-see-who-doesnt-follow-you-back-on-x',
    title: 'How to See Who Doesn’t Follow You Back on X (Twitter)',
    seoTitle: 'How to See Who Doesn’t Follow You Back on X',
    description: 'Three ways to find accounts that don’t follow you back on X — manually, with X’s own data, or with a free Chrome extension — plus what to do with the list.',
    category: 'followers', icon: 'userMinus', cover: 'red', coverChips: ['Mutual', 'Not following back'],
    publishedAt: ORIGINAL, updatedAt: '2026-12-25',
    related: ['how-to-mass-unfollow-accounts-on-x', 'how-to-whitelist-accounts-before-unfollowing-on-x', 'x-following-vs-followers-explained']
  },
  {
    slug: 'how-to-find-out-who-unfollowed-you-on-x',
    title: 'Who Unfollowed Me on X (Twitter)? How to Find Out',
    seoTitle: 'Who Unfollowed Me on X (Twitter)? How to Find Out',
    seoTitleAbsolute: true,
    description: 'Who unfollowed me on X (Twitter)? X won’t say. See how comparing two follower lists shows who left, how to set it up for free, and what no tool can show.',
    category: 'followers', icon: 'arrowsSwap', cover: 'blue', coverChips: ['−23 left', '+12 new'],
    publishedAt: ORIGINAL, updatedAt: '2026-12-25',
    related: ['what-an-x-follower-tracker-can-and-cannot-tell-you', 'how-to-see-who-doesnt-follow-you-back-on-x', 'x-following-vs-followers-explained']
  },
  {
    slug: 'how-to-mass-unfollow-accounts-on-x',
    title: 'How to Mass Unfollow on Twitter (X) Without Losing the Accounts You Value',
    seoTitle: 'How to Mass Unfollow on Twitter (X) Safely',
    description: 'A review-first guide to mass unfollow on Twitter (X): pick the right group, protect important accounts, set a sensible pace and stay within X’s limits.',
    category: 'unfollow-guides', icon: 'users', cover: 'violet', coverChips: ['Selected · 128', 'Paced'],
    publishedAt: ORIGINAL, updatedAt: '2026-12-25',
    related: ['how-to-whitelist-accounts-before-unfollowing-on-x', 'how-to-unfollow-everyone-on-x', 'how-to-recover-from-an-accidental-unfollow-on-x']
  },
  {
    slug: 'how-to-unfollow-everyone-on-x',
    title: 'How to Unfollow Everyone on Twitter (X) at Once',
    seoTitle: 'How to Unfollow Everyone on Twitter (X) at Once',
    description: 'Want a clean slate on Twitter (X)? What unfollowing everyone at once really involves, how long it takes under X’s limits, what to back up and how to stage it.',
    category: 'unfollow-guides', icon: 'refresh', cover: 'amber', coverChips: ['Following · 0', 'Fresh start'],
    publishedAt: REVISED, updatedAt: '2026-12-25',
    related: ['how-to-mass-unfollow-accounts-on-x', 'how-to-export-your-x-following-list-to-csv', 'how-to-whitelist-accounts-before-unfollowing-on-x']
  },
  {
    slug: 'how-to-find-inactive-accounts-on-x',
    title: 'How to Find Inactive Accounts on X',
    seoTitle: 'How to Find Inactive Accounts on X (Twitter)',
    description: 'Find accounts you follow that have gone quiet on X, understand what “last active” can and can’t measure, and decide which quiet accounts to keep.',
    category: 'account-management', icon: 'moonZ', cover: 'amber', coverChips: ['Last post · 1y+', '90d+'],
    publishedAt: ORIGINAL, updatedAt: '2026-12-25',
    related: ['a-thoughtful-guide-to-cleaning-up-your-x-following-list', 'how-to-mass-unfollow-accounts-on-x', 'how-to-whitelist-accounts-before-unfollowing-on-x']
  },
  {
    slug: 'a-thoughtful-guide-to-cleaning-up-your-x-following-list',
    title: 'How to Clean Up Your X Following List (Without Regretting It)',
    seoTitle: 'How to Clean Up Your Twitter (X) Following',
    description: 'A repeatable process for cleaning up your Twitter (X) following list: decide what your feed is for, review in batches and remove accounts without regrets.',
    category: 'tips', icon: 'sparkle', cover: 'green', coverChips: ['Keep', 'Review'],
    publishedAt: ORIGINAL, updatedAt: REVISED,
    related: ['how-to-find-inactive-accounts-on-x', 'how-to-see-who-doesnt-follow-you-back-on-x', 'how-to-mass-unfollow-accounts-on-x']
  },
  {
    slug: 'how-to-whitelist-accounts-before-unfollowing-on-x',
    title: 'How to Whitelist Accounts Before Unfollowing on X',
    seoTitle: 'Whitelist Accounts Before Unfollowing on X',
    description: 'Protect friends, clients and must-follow accounts before any bulk cleanup on X, using a whitelist and Keep rules — and check that protection actually applied.',
    category: 'tutorials', icon: 'shield', cover: 'green', coverChips: ['Whitelisted', 'Keep rule'],
    publishedAt: ORIGINAL, updatedAt: REVISED,
    related: ['how-to-mass-unfollow-accounts-on-x', 'how-to-recover-from-an-accidental-unfollow-on-x', 'a-thoughtful-guide-to-cleaning-up-your-x-following-list']
  },
  {
    slug: 'how-to-export-your-x-following-list-to-csv',
    title: 'How to Export Your X Following List to CSV',
    seoTitle: 'How to Export Your X Following List to CSV',
    description: 'Two ways to get your X following list into a spreadsheet: X’s own data archive and a CSV export from UnfollowX Pro — what each contains and when to use it.',
    category: 'tutorials', icon: 'download', cover: 'blue', coverChips: ['following.csv', 'Spreadsheet'],
    publishedAt: ORIGINAL, updatedAt: REVISED,
    related: ['how-to-unfollow-everyone-on-x', 'how-to-whitelist-accounts-before-unfollowing-on-x', 'how-to-see-who-doesnt-follow-you-back-on-x']
  },
  {
    slug: 'what-an-x-follower-tracker-can-and-cannot-tell-you',
    title: 'How to Track New and Lost Followers on X (and Read the Results Right)',
    seoTitle: 'How to Track New and Lost Followers on X',
    description: 'How follower tracking on X works, how to read new and lost follower results correctly, and why some “unfollows” on Twitter (X) aren’t what they seem.',
    category: 'followers', icon: 'chart', cover: 'violet', coverChips: ['Snapshot', 'Compare'],
    publishedAt: ORIGINAL, updatedAt: REVISED,
    related: ['how-to-find-out-who-unfollowed-you-on-x', 'x-following-vs-followers-explained', 'how-to-export-your-x-following-list-to-csv']
  },
  {
    slug: 'how-to-recover-from-an-accidental-unfollow-on-x',
    title: 'Accidentally Followed or Unfollowed on X? How to Undo It',
    seoTitle: 'Accidentally Followed or Unfollowed on X? How to Undo It',
    seoTitleAbsolute: true,
    description: 'Followed or unfollowed someone on X by accident? How to undo both in seconds, what the other person can see, and how to find someone whose name you forgot.',
    category: 'unfollow-guides', icon: 'history', cover: 'red', coverChips: ['History', 'Follow again'],
    publishedAt: ORIGINAL, updatedAt: '2026-12-25',
    related: ['how-to-whitelist-accounts-before-unfollowing-on-x', 'how-to-mass-unfollow-accounts-on-x', 'what-an-x-follower-tracker-can-and-cannot-tell-you']
  },
  {
    slug: 'best-free-x-unfollow-tools-what-to-look-for',
    title: 'Best X (Twitter) Unfollow Tools in 2026: Free and Paid, Compared',
    seoTitle: 'Best X (Twitter) Unfollow Tools in 2026: Free and Paid, Compared',
    seoTitleAbsolute: true,
    description: 'Compare X (Twitter) unfollow tools in 2026: free plans, how each connects to your account, whitelist, pacing and updates, and when another tool fits better.',
    category: 'tips', icon: 'compass', cover: 'blue', coverChips: ['Free?', 'Private?'],
    publishedAt: REVISED, updatedAt: '2026-12-25',
    // ItemList JSON-LD on the article page: names and URLs only, no ratings.
    itemList: [
      { name: 'UnfollowX Pro', url: 'https://www.unfollowx.com/' },
      ...EXTENSIONS.filter((e) => e.href !== '/').map((e) => ({ name: e.name, url: e.href })),
      { name: 'Circleboom', url: 'https://circleboom.com/' },
      { name: 'Console scripts' },
      { name: 'Unfollowing by hand on X', url: 'https://x.com/' }
    ],
    related: ['how-to-mass-unfollow-accounts-on-x', 'how-to-see-who-doesnt-follow-you-back-on-x', 'how-to-whitelist-accounts-before-unfollowing-on-x']
  },
  {
    slug: 'x-following-vs-followers-explained',
    title: 'X Following vs Followers: Understanding the Difference',
    seoTitle: 'X Following vs Followers: The Difference',
    description: 'What “following” and “followers” mean on X, how they shape your feed and reach, what the follow ratio tells you, and the follow limits X applies.',
    category: 'account-management', icon: 'arrowsSwap', cover: 'violet', coverChips: ['Following', 'Followers'],
    publishedAt: REVISED, updatedAt: REVISED,
    related: ['how-to-see-who-doesnt-follow-you-back-on-x', 'how-to-find-out-who-unfollowed-you-on-x', 'a-thoughtful-guide-to-cleaning-up-your-x-following-list']
  },
  {
    slug: 'mute-vs-unfollow-vs-block-on-x',
    title: 'Mute vs Block on X (Twitter): What Each One Does',
    seoTitle: 'Mute vs Block on X (Twitter): What Each One Does',
    seoTitleAbsolute: true,
    description: 'Mute vs block on X (Twitter), side by side: what each one hides, whether the other person knows, how unfollowing differs, and which one to use when.',
    category: 'account-management', icon: 'eye', cover: 'blue', coverChips: ['Mute', 'Block'],
    publishedAt: '2026-11-18', updatedAt: '2026-12-25',
    related: ['a-thoughtful-guide-to-cleaning-up-your-x-following-list', 'how-to-mass-unfollow-accounts-on-x', 'x-following-vs-followers-explained']
  },
  {
    slug: 'how-to-manage-multiple-x-accounts-in-chrome',
    title: 'How to Manage Multiple X (Twitter) Accounts on One Computer',
    seoTitle: 'How to Manage Multiple X (Twitter) Accounts on One Computer',
    seoTitleAbsolute: true,
    description: 'Manage multiple X (Twitter) accounts on one computer: X’s account switcher, Delegate for teams, or one Chrome profile per account. Which one fits, step by step.',
    category: 'account-management', icon: 'users', cover: 'green', coverChips: ['@brand', '@personal'],
    publishedAt: REVISED, updatedAt: '2026-12-25',
    related: ['a-thoughtful-guide-to-cleaning-up-your-x-following-list', 'how-to-export-your-x-following-list-to-csv', 'how-to-whitelist-accounts-before-unfollowing-on-x']
  }
];

const CONTENT_DIR = path.join(process.cwd(), 'content', 'articles');
const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

function load(meta) {
  const source = fs.readFileSync(path.join(CONTENT_DIR, `${meta.slug}.md`), 'utf8');
  const blocks = parseMarkdown(source);
  const words = wordCount(source);
  return {
    ...meta,
    categoryName: categoryById[meta.category].name,
    words,
    readingTime: Math.max(2, Math.ceil(words / 230)),
    blocks,
    headings: headingsOf(blocks)
  };
}

let cache = null;
export function getArticles() {
  if (!cache) cache = registry.map(load).sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0));
  return cache;
}

export function getArticle(slug) {
  return getArticles().find((a) => a.slug === slug) || null;
}

export function getRelated(article, limit = 3) {
  const all = getArticles();
  const picked = article.related.map((slug) => all.find((a) => a.slug === slug)).filter(Boolean);
  const sameCategory = all.filter((a) => a.slug !== article.slug && a.category === article.category && !picked.includes(a));
  return [...picked, ...sameCategory].slice(0, limit);
}

export const articleSlugs = registry.map((a) => a.slug);

// ---------- Translated guides ----------
// content/articles/<locale>/<slug>.md with their titles and dates in
// _articles.json and the page labels in _ui.json. The slug stays the English
// one, so /tr/blog/<slug> and /blog/<slug> are the same guide in two languages.

const readJson = (...parts) => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, ...parts), 'utf8'));

/** Labels of the article page in a language ('en' or a locale slug). */
export const articleUi = (lang = 'en') => (lang === 'en' ? readJson('_ui.json') : readJson(lang, '_ui.json'));

export const localArticleSlugs = (lang) => articleSlugs.filter((slug) => hasLocalArticle(lang, slug));

export function getLocalArticle(lang, slug) {
  const base = registry.find((a) => a.slug === slug);
  if (!base || !hasLocalArticle(lang, slug)) return null;
  const { category: categoryName, ...meta } = readJson(lang, '_articles.json')[slug];
  const source = localizeLinks(fs.readFileSync(path.join(CONTENT_DIR, lang, `${slug}.md`), 'utf8'), lang);
  const blocks = parseMarkdown(source);
  const words = wordCount(source);
  return { ...base, ...meta, lang, categoryName, words, readingTime: Math.max(2, Math.ceil(words / 230)), blocks, headings: headingsOf(blocks) };
}

export const getLocalArticles = (lang) => localArticleSlugs(lang).map((slug) => getLocalArticle(lang, slug));

export const articlePath = (slug, lang = 'en') => (lang === 'en' ? `/blog/${slug}` : `/${lang}/blog/${slug}`);

/** Locales that have a translation of this guide. */
export const articleLocales = (slug) => LOCALES.filter((l) => hasLocalArticle(l.slug, slug));

/** hreflang map of a guide: English, every translation, x-default. */
export const articleAlternates = (slug) => ({
  en: articlePath(slug),
  ...Object.fromEntries(articleLocales(slug).map((l) => [l.hreflang, articlePath(slug, l.slug)])),
  'x-default': articlePath(slug)
});
