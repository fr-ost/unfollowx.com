import Link from 'next/link';
import { EXTENSION, STORE_STATS } from '@/lib/site';

// "Key facts" table for the tool pages. Every value comes from lib/site.js, so
// the numbers can't drift from the rest of the site. Pass `t` (labels and
// sentences) and `localeDate` to render it in another language; the facts
// themselves (numbers, versions, dates) stay identical.
const EN = {
  title: 'Key facts',
  caption: 'Key facts about UnfollowX Pro',
  price: ['Price', 'Free. No paid tier, subscription or trial.'],
  platform: ['Platform', 'Google Chrome {minChrome} or later, or Microsoft Edge, on a computer'],
  connect: ['How it connects', 'Works inside the X session you are already signed in to in Chrome. It never asks for your password.'],
  data: ['Where your data is stored', 'In Chrome extension storage on your computer, not on the developer’s servers.'],
  pacing: ['Pacing defaults', '{delay} between actions, a {rest} break every {every} actions, and up to {daily} actions per rolling 24 hours (Balanced preset). All adjustable.'],
  languages: ['Languages', '{count} interface languages: {list}'],
  version: ['Latest version', '{version}, updated {date}'],
  changelog: 'changelog'
};

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? `{${key}}`);

export default function KeyFacts({ t = EN, lang = 'en-US', changelogHref = '/changelog', headingId = 'key-facts' }) {
  const balanced = EXTENSION.presets.find((p) => p.daily === EXTENSION.defaultDailyLimit) || EXTENSION.presets[1];
  const number = new Intl.NumberFormat(lang);
  const date = new Date(`${STORE_STATS.updated}T12:00:00Z`).toLocaleDateString(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const values = {
    minChrome: EXTENSION.minChrome,
    delay: balanced.delay,
    rest: balanced.rest,
    every: balanced.restEvery,
    daily: number.format(balanced.daily),
    count: EXTENSION.languages.length,
    list: EXTENSION.languages.join(', '),
    version: STORE_STATS.version,
    date
  };
  const rows = ['price', 'platform', 'connect', 'data', 'pacing', 'languages'].map((key) => [t[key][0], fill(t[key][1], values)]);
  return (
    <div className="key-facts">
      <h2 id={headingId} className="key-facts-title">{t.title}</h2>
      <div className="table-wrap key-facts-table">
        <table>
          <caption className="visually-hidden">{t.caption}</caption>
          <tbody>
            {rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}
            <tr>
              <th scope="row">{t.version[0]}</th>
              <td>{fill(t.version[1], values)} (<Link href={changelogHref}>{t.changelog}</Link>)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const KEY_FACTS_EN = EN;
