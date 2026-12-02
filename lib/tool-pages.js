import fs from 'node:fs';
import path from 'node:path';
import { LOCALES, getLocale } from '@/lib/i18n';
import { EXTENSION, STORE_STATS } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

// The three tool pages (/mass-unfollow-twitter, /twitter-non-followers-checker,
// /x-follower-tracker) render from content files: content/tool-pages/<lang>/<page>.json
// plus _common.json (shared strings) and _frame.json (header/footer labels).
// English lives in content/tool-pages/en; each locale folder is a translation
// of it with the same keys. Facts are never typed into translations: strings
// use placeholders ({defaultDailyLimit}, {presetList}, {minChrome}…) that are
// filled here from lib/site.js, so every language shows the same numbers.

export const TOOL_PAGES = ['mass-unfollow-twitter', 'twitter-non-followers-checker', 'x-follower-tracker'];

const DIR = path.join(process.cwd(), 'content', 'tool-pages');
const read = (lang, file) => JSON.parse(fs.readFileSync(path.join(DIR, lang, `${file}.json`), 'utf8'));

/** True when a translation of the tool pages exists for this locale slug. */
export const hasToolPages = (slug) => fs.existsSync(path.join(DIR, slug, 'mass-unfollow-twitter.json'));

/** Locales (from LOCALES) that have translated tool pages. */
export const toolLocales = () => LOCALES.filter((l) => hasToolPages(l.slug));

/** hreflang map for one tool page: English, every translated locale, x-default. */
export function toolAlternates(page) {
  const languages = { en: `/${page}` };
  for (const l of toolLocales()) languages[l.hreflang] = `/${l.slug}/${page}`;
  languages['x-default'] = `/${page}`;
  return languages;
}

/** BCP 47 tag for number/date formatting, always with Latin digits. */
export const intlTag = (lang) => `${lang === 'en' ? 'en-US' : getLocale(lang)?.hreflang || 'en-US'}-u-nu-latn`;

export function factValues(lang, presetNames = { Safe: 'Safe', Balanced: 'Balanced', Fast: 'Fast' }) {
  const tag = intlTag(lang);
  const number = new Intl.NumberFormat(tag);
  return {
    minChrome: EXTENSION.minChrome,
    defaultDailyLimit: number.format(EXTENSION.defaultDailyLimit),
    presetList: EXTENSION.presets.map((p) => `${presetNames[p.name] || p.name} ${number.format(p.daily)}`).join(', '),
    version: STORE_STATS.version,
    date: new Date(`${STORE_STATS.updated}T12:00:00Z`).toLocaleDateString(tag, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  };
}

export const fill = (text, values) => String(text).replace(/\{(\w+)\}/g, (match, key) => (values[key] !== undefined ? values[key] : match));

// Deep-maps every string: fills the fact placeholders and, for translations,
// points links to the localized tool pages (all other links stay English).
function transform(value, lang, values) {
  if (typeof value === 'string') {
    let out = value.replace(/\{(minChrome|defaultDailyLimit|presetList)\}/g, (match, key) => values[key]);
    if (lang !== 'en') {
      out = out.replace(/\]\(\/(mass-unfollow-twitter|twitter-non-followers-checker|x-follower-tracker)\)/g, `](/${lang}/$1)`);
    }
    return out;
  }
  if (Array.isArray(value)) return value.map((v) => transform(v, lang, values));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === '_note' ? v : transform(v, lang, values)]));
  return value;
}

/** Content for one tool page in one language (lang = 'en' or a locale slug). */
export function getToolPage(page, lang = 'en') {
  const common = read(lang, '_common');
  const values = factValues(lang, common.presetNames);
  return {
    lang,
    page,
    t: transform(read(lang, page), lang, values),
    common: transform(common, lang, values),
    values
  };
}

/** Header/footer labels for a locale (English for 'en' or untranslated locales). */
export function getFrame(lang = 'en') {
  const translated = lang !== 'en' && fs.existsSync(path.join(DIR, lang, '_frame.json'));
  return read(translated ? lang : 'en', '_frame');
}

/** Path of a tool page in a language. */
export const toolPath = (page, lang = 'en') => (lang === 'en' ? `/${page}` : `/${lang}/${page}`);

/**
 * Share image for a localized page: the pre-rendered card in public/og/<locale>/
 * (npm run og:locales), or the main English card until one has been rendered.
 */
export function localeCard(lang, name) {
  const file = path.join(process.cwd(), 'public', 'og', lang, `${name}.jpg`);
  return fs.existsSync(file) ? `/og/${lang}/${name}.jpg` : '/opengraph-image';
}

/** Page metadata (title, description, canonical, hreflang cluster, OG locale). */
export function toolPageMetadata(page, lang = 'en') {
  const { t } = getToolPage(page, lang);
  const locale = lang === 'en' ? null : getLocale(lang);
  return buildMetadata({
    title: t.meta.title,
    absoluteTitle: true,
    description: t.meta.description,
    path: toolPath(page, lang),
    languages: toolAlternates(page),
    ...(locale ? { locale: locale.ogLocale, image: localeCard(lang, page) } : {})
  });
}
