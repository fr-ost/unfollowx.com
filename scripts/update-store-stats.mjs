#!/usr/bin/env node
// Refresh the Chrome Web Store facts in lib/site.js (STORE_STATS).
//
//   npm run store:stats                       fetch the listing, print a diff
//   npm run store:stats -- --write            ...and update lib/site.js
//   npm run store:stats -- --from-file page.html   parse a saved copy instead
//
// Parses rating, rating count, users and version (plus the "Updated" date when
// the page shows it). It never writes empty or partial values: --write only
// changes lib/site.js when all four core values were found and look sane.
// If the page can't be fetched or parsed, it prints a warning and exits 0, so
// a change in the store's markup can never break a build or a CI job.

import { readFileSync, writeFileSync } from 'node:fs';

const SITE_FILE = new URL('../lib/site.js', import.meta.url);
const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const fromFile = args.includes('--from-file') ? args[args.indexOf('--from-file') + 1] : null;

const stop = (message) => {
  console.warn(`store:stats: ${message} Nothing was written.`);
  process.exit(0);
};

// ---------- current values ----------
const source = readFileSync(SITE_FILE, 'utf8');
const storeId = source.match(/STORE_ID = '([a-p]{32})'/)?.[1];
const literal = source.match(/export const STORE_STATS = (\{[^\n]*\});/)?.[1];
if (!storeId || !literal) stop('could not find STORE_ID or the one-line STORE_STATS object in lib/site.js.');
let current;
try {
  // The literal holds plain values only: turn it into JSON instead of eval-ing it.
  current = JSON.parse(literal.replace(/'/g, '"').replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g, '$1"$2":'));
} catch {
  stop('STORE_STATS in lib/site.js is not a simple one-line object.');
}

// ---------- fetch ----------
let html = '';
if (fromFile) {
  html = readFileSync(fromFile, 'utf8');
} else {
  const url = `https://chromewebstore.google.com/detail/${storeId}?hl=en`;
  try {
    const res = await fetch(url, {
      headers: { 'Accept-Language': 'en-US,en;q=0.9', 'User-Agent': 'Mozilla/5.0 (compatible; store-stats-check/1.0)' },
      signal: AbortSignal.timeout(20000)
    });
    if (!res.ok) stop(`the listing returned HTTP ${res.status}.`);
    html = await res.text();
  } catch (error) {
    stop(`could not fetch the listing (${error.message}).`);
  }
}

// ---------- parse ----------
const text = html
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;| /g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&#39;|&#x27;/g, "'")
  .replace(/\s+/g, ' ');

const first = (...patterns) => {
  for (const [haystack, re] of patterns) {
    const m = haystack.match(re);
    if (m) return m[1];
  }
  return null;
};
const rating = Number(first([text, /(\d(?:\.\d)?)\s*out of\s*5/i], [html, /"ratingValue"\s*:\s*"?(\d(?:\.\d+)?)/], [text, /\b(\d\.\d)\s*★/]));
// A whole number right before "ratings": the header prints "5.0 rating …" first,
// and that average must not be read as a count.
const ratingCountRaw = first([text, /(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d+)\s+ratings?\b/i], [html, /"ratingCount"\s*:\s*"?(\d+)/]);
const ratingCount = ratingCountRaw ? Number(ratingCountRaw.replace(/[,.]/g, '')) : NaN;
// The store rounds the number and may shorten it: "1,000 users", "1K users".
const users = first([text, /(\d[\d,.]*\s?[KM]?\+?)\s+users\b/i]);
const version = first([text, /\bVersion\s*:?\s*(\d+(?:\.\d+){1,3})\b/i], [html, /"version"\s*:\s*"(\d+(?:\.\d+){1,3})"/]);
const updatedRaw = first([text, /\bUpdated\s*:?\s*([A-Z][a-z]+ \d{1,2}, \d{4})/]);
const updatedDate = updatedRaw ? new Date(`${updatedRaw} 12:00 UTC`) : null;
const updated = updatedDate && !Number.isNaN(updatedDate.getTime()) ? updatedDate.toISOString().slice(0, 10) : null;

const parsed = {
  rating: rating >= 1 && rating <= 5 ? Math.round(rating * 10) / 10 : null,
  ratingCount: Number.isInteger(ratingCount) && ratingCount > 0 ? ratingCount : null,
  users: users || null,
  version: version || null,
  updated
};

// ---------- report ----------
const rows = ['rating', 'ratingCount', 'users', 'version', 'updated'].map((key) => {
  const before = current[key];
  const after = parsed[key];
  const mark = after === null ? '  (not found)' : String(before) === String(after) ? '' : '  ← changed';
  return `  ${key.padEnd(12)} ${String(before).padEnd(12)} → ${after === null ? '—' : after}${mark}`;
});
console.log(`Chrome Web Store listing ${storeId}${fromFile ? ` (from ${fromFile})` : ''}:\n${rows.join('\n')}`);

const missing = ['rating', 'ratingCount', 'users', 'version'].filter((key) => parsed[key] === null);
if (missing.length) stop(`could not parse ${missing.join(', ')} (the store's page may have changed).`);
if (parsed.version !== current.version && !parsed.updated) {
  console.warn('store:stats: the version changed but no "Updated" date was found; check `updated` by hand.');
}

if (!WRITE) {
  console.log('\nDry run. Re-run with --write to update lib/site.js.');
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
const next = { ...current, ...Object.fromEntries(Object.entries(parsed).filter(([, v]) => v !== null)), checkedAt: today };
const q = (v) => (typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "\\'")}'`);
const line = `export const STORE_STATS = { ${Object.entries(next).map(([k, v]) => `${k}: ${q(v)}`).join(', ')} };`;
writeFileSync(SITE_FILE, source.replace(/export const STORE_STATS = \{[^\n]*\};/, line));
console.log(`\nUpdated lib/site.js:\n  ${line}`);
