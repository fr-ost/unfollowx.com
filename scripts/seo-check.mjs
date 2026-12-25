#!/usr/bin/env node
// Technical SEO checks (no dependencies).
//
//   npm run seo:check              builds if needed, starts `next start` on a free
//                                  port, crawls the sitemap, stops the server
//   npm run seo:check -- --build   always rebuild first
//   BASE_URL=https://preview.example.com npm run seo:check   check a running site
//
// For every URL in /sitemap.xml: HTTP 200, unique <title> (fail <30 or >70
// chars, warn outside 50–60), unique meta description (fail outside 70–170,
// warn outside 140–158), self-canonical on the production host, hreflang
// present with x-default and reciprocal, index/follow, Open Graph + Twitter
// card with a 1200×630 PNG image, exactly one <h1>, no skipped heading
// levels, alt on every <img>, JSON-LD that parses and has valid shapes
// (FAQPage, HowTo, SoftwareApplication, BreadcrumbList, BlogPosting,
// Organization…), BreadcrumbList on every non-home page, and every internal
// link resolving with 200. Also robots.txt, 404 handling and redirects.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import net from 'node:net';

const PROD = 'https://www.unfollowx.com';
const args = process.argv.slice(2);
let server = null;

async function freePort() {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.listen(0, () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
  });
}

async function startServer() {
  if (args.includes('--build') || !existsSync('.next/BUILD_ID')) {
    console.log('Building (next build)…');
    const build = spawnSync('npx', ['next', 'build'], { stdio: 'inherit' });
    if (build.status !== 0) process.exit(build.status || 1);
  }
  const port = await freePort();
  server = spawn('npx', ['next', 'start', '-p', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], detached: true });
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 120; i++) {
    try { const r = await fetch(`${base}/robots.txt`); if (r.ok) return base; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('next start did not come up');
}
const stopServer = () => { if (server) { try { process.kill(-server.pid); } catch {} server = null; } };
process.on('exit', stopServer);
process.on('SIGINT', () => { stopServer(); process.exit(130); });

const BASE = (process.env.BASE_URL || (await startServer())).replace(/\/$/, '');

// Store facts freshness: STORE_STATS.checkedAt in lib/site.js (npm run store:stats).
const storeCheckedAt = readFileSync(new URL('../lib/site.js', import.meta.url), 'utf8').match(/STORE_STATS = \{[^\n]*checkedAt: '(\d{4}-\d{2}-\d{2})'/)?.[1];
console.log(`Checking ${BASE}\n`);

const failures = [];
const warnings = [];
const fail = (url, msg) => failures.push(`${url}: ${msg}`);
const warn = (url, msg) => warnings.push(`${url}: ${msg}`);
const toLocal = (url) => url.replace(PROD, BASE);
const norm = (url) => { try { return new URL(url).href; } catch { return url; } };
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (html, attr, name) => {
  const tag = html.match(new RegExp(`<meta[^>]+${attr}="${name}"[^>]*>`, 'i'))?.[0];
  return tag ? decode(tag.match(/content="([^"]*)"/i)?.[1] ?? '') : null;
};
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
async function get(url, opts = {}) {
  const res = await fetch(url, { redirect: 'manual', ...opts });
  const body = opts.method === 'HEAD' ? '' : await res.text();
  return { status: res.status, headers: res.headers, body };
}

// ---------- JSON-LD shape validation ----------
const types = (n) => [].concat(n['@type'] || []);
const need = (path, node, keys) => keys.forEach((k) => { if (node[k] === undefined || node[k] === '' || (Array.isArray(node[k]) && !node[k].length)) fail(path, `${types(node).join('/')} missing "${k}"`); });
// Google wants every date in structured data as a date-time with a timezone
// (Search Console: "Invalid datetime value", "missing a timezone"). Checked at
// any depth, so a VideoObject nested in SoftwareApplication.video counts too.
const DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})$/;
const DATE_PROPS = ['uploadDate', 'datePublished', 'dateModified', 'dateCreated', 'startDate', 'endDate', 'expires'];
function checkDates(path, value, parentType) {
  if (Array.isArray(value)) { value.forEach((v) => checkDates(path, v, parentType)); return; }
  if (!value || typeof value !== 'object') return;
  const here = [].concat(value['@type'] || parentType || '?').join('/');
  for (const [k, v] of Object.entries(value)) {
    if (DATE_PROPS.includes(k) && typeof v === 'string' && !DATETIME.test(v)) fail(path, `${here} ${k} "${v}" needs a time and timezone (ISO 8601 date-time)`);
    else if (v && typeof v === 'object') checkDates(path, v, here);
  }
}

function validateNode(path, node, pageText) {
  checkDates(path, node, '');
  const t = types(node);
  if (!t.length) { fail(path, 'JSON-LD node without @type'); return; }
  if (t.includes('FAQPage')) {
    need(path, node, ['mainEntity']);
    for (const q of node.mainEntity || []) {
      if (q['@type'] !== 'Question' || !q.name || q.acceptedAnswer?.['@type'] !== 'Answer' || !q.acceptedAnswer?.text) fail(path, `FAQPage question malformed: ${q.name || '?'}`);
      else if (!pageText.includes(decode(q.name).replace(/\s+/g, ' '))) fail(path, `FAQ question not visible on page: "${q.name}"`);
      // Each question is marked up once across the site (one URL per question).
      const key = decode(String(q.name || '')).replace(/\s+/g, ' ').trim().toLowerCase();
      if (key && faqQuestions.has(key) && faqQuestions.get(key) !== path) fail(path, `FAQPage question also marked up on ${faqQuestions.get(key)}: "${q.name}"`);
      else if (key) faqQuestions.set(key, path);
    }
  }
  if (t.includes('HowTo')) {
    need(path, node, ['name', 'step']);
    (node.step || []).forEach((s, i) => { if (s['@type'] !== 'HowToStep' || !s.text) fail(path, `HowTo step ${i + 1} malformed`); });
  }
  if (t.includes('SoftwareApplication')) {
    need(path, node, ['name', 'operatingSystem', 'applicationCategory', 'offers']);
    if (node.offers && String(node.offers.price) !== '0') fail(path, 'SoftwareApplication offers.price should be "0"');
  }
  if (t.includes('BreadcrumbList')) {
    need(path, node, ['itemListElement']);
    (node.itemListElement || []).forEach((it, i) => { if (it.position !== i + 1 || !it.name || !String(it.item || '').startsWith(PROD)) fail(path, `BreadcrumbList item ${i + 1} malformed`); });
  }
  if (t.includes('BlogPosting')) {
    need(path, node, ['headline', 'datePublished', 'dateModified', 'author', 'publisher', 'image']);
    if (node.headline?.length > 110) warn(path, `BlogPosting headline is ${node.headline.length} chars (Google truncates at 110)`);
  }
  if (t.includes('VideoObject')) {
    need(path, node, ['name', 'description', 'thumbnailUrl', 'uploadDate', 'duration', 'embedUrl']);
    (node.hasPart || []).forEach((clip, i) => { if (clip['@type'] !== 'Clip' || !clip.name || !(clip.startOffset >= 0) || !(clip.endOffset > clip.startOffset) || !String(clip.url || '').startsWith(`${PROD}/video?t=`)) fail(path, `VideoObject clip ${i + 1} malformed (its url must be the watch page with ?t=)`); });
  }
  if (t.includes('Organization') && node.logo !== undefined) need(path, node, ['name', 'url', 'logo']);
  else if (t.includes('Organization')) need(path, node, ['name']);
  if (t.includes('WebSite')) need(path, node, ['name', 'url']);
  if (t.includes('Person')) need(path, node, ['name']);
  // Google's review snippet rules forbid aggregating ratings or reviews from
  // other websites (the Chrome Web Store rating is visible text only).
  if (/"(aggregateRating|review|reviews|reviewCount|reviewRating|ratingValue)"|"@type":"(Review|AggregateRating)"/.test(JSON.stringify(node))) fail(path, 'JSON-LD contains aggregateRating or review markup (not allowed)');
}

// ---------- crawl ----------
const sitemap = await get(`${BASE}/sitemap.xml`);
if (sitemap.status !== 200) { console.error('sitemap.xml not reachable at', BASE); process.exit(1); }
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) fail('/sitemap.xml', 'no URLs');
urls.forEach((u) => { if (!u.startsWith(PROD + '/')) fail('/sitemap.xml', `non-canonical URL ${u}`); });
if (!/<lastmod>/.test(sitemap.body)) fail('/sitemap.xml', 'no <lastmod> entries');

const faqQuestions = new Map(); // FAQPage question text → first URL that marks it up
const titles = new Map();
const descriptions = new Map();
const hreflangs = new Map();
const internalLinks = new Set();
const inbound = new Map(); // path → pages whose main content links to it (header, footer and breadcrumbs don't count)
const LOCALE_HOME = /^\/(es|pt-br|hi|id|tr|ar|ja|fr|de)$/;
const pageOgImage = new Map(); // path → declared og:image
const ogImages = new Set();
const report = [];
// Search results cut by width: a full-width (Japanese) character takes the room of two.
const width = (s) => [...s].reduce((n, ch) => n + (/[\u3000-\u30ff\u3400-\u9fff\uff00-\uff60]/.test(ch) ? 2 : 1), 0);
const siteSource = readFileSync(new URL('../lib/site.js', import.meta.url), 'utf8');
const officialNames = [...(siteSource.match(/(?:FORMER_NAMES|STORE_LISTING_NAME) = [^\n]+/g) || []).join(' ').matchAll(/'([^']+)'/g)].map((m) => m[1]);
function findDash(source) {
  let s = decode(source);
  for (const name of officialNames) s = s.replaceAll(name, '');
  s = s.replace(/(\d[%\w]*)\s?–\s?(?=\d)/g, '$1 ').replace(/([A-Z][a-z]{2,} \d{1,2}) – (?=[A-Z][a-z]{2,} \d)/g, '$1 ');
  const i = s.search(/[—–]/);
  return i < 0 ? null : s.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, ' ');
}
const linkTargets = (html) => [...html.matchAll(/<a[^>]+href="([^"]+)"/gi)].map((m) => decode(m[1])).filter((h) => h.startsWith('/') && !h.startsWith('//')).map((h) => h.split('#')[0].split('?')[0] || '/');

for (const url of urls) {
  const path = new URL(toLocal(url)).pathname;
  const { status, body: html } = await get(toLocal(url));
  if (status !== 200) { fail(path, `HTTP ${status}`); continue; }
  const body = html.slice(html.indexOf('<body'));
  const pageText = text(body);

  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '');
  if (!title) fail(path, 'missing <title>');
  else {
    const n = width(title);
    if (n < 30 || n > 70) fail(path, `title is ${n} chars: "${title}"`);
    else if (n < 50 || n > 60) warn(path, `title is ${n} chars (target 50–60): "${title}"`);
    if (titles.has(title)) fail(path, `duplicate title (also ${titles.get(title)})`);
    titles.set(title, path);
  }
  const description = meta(html, 'name', 'description');
  if (!description) fail(path, 'missing meta description');
  else {
    const n = width(description);
    // Japanese says as much in about 100 full-width characters, so it may run wider.
    const max = /[\u3040-\u30ff]/.test(description) ? 220 : 170;
    if (n < 70 || n > max) fail(path, `description is ${n} chars`);
    else if (n < 140 || (n > 158 && max === 170)) warn(path, `description is ${n} chars (target 140–158)`);
    if (descriptions.has(description)) fail(path, `duplicate description (also ${descriptions.get(description)})`);
    descriptions.set(description, path);
  }

  // House style: no em or en dashes as punctuation (use a comma, colon or period).
  // Number and date ranges and the official store names keep theirs.
  const dash = findDash(html.replace(/<script(?! type="application\/ld\+json")[\s\S]*?<\/script>/gi, ' '));
  if (dash) fail(path, `dash used as punctuation: "${dash}"`);

  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
  if (norm(canonical) !== norm(url)) fail(path, `canonical "${canonical}" should be "${url}"`);
  const robots = meta(html, 'name', 'robots') || '';
  if (/noindex/i.test(robots)) fail(path, 'indexable page has noindex');
  if (!/index/i.test(robots) || !/follow/i.test(robots)) fail(path, `robots meta should be "index, follow" (got "${robots}")`);

  for (const [attr, name] of [['property', 'og:title'], ['property', 'og:description'], ['property', 'og:url'], ['property', 'og:image'], ['name', 'twitter:card'], ['name', 'twitter:image']]) {
    if (!meta(html, attr, name)) fail(path, `missing ${name}`);
  }
  if (meta(html, 'property', 'og:image:width') !== '1200' || meta(html, 'property', 'og:image:height') !== '630') fail(path, 'og:image is not declared as 1200×630');
  const ogImage = meta(html, 'property', 'og:image');
  if (ogImage) { ogImages.add(ogImage); pageOgImage.set(path, ogImage); }
  if (meta(html, 'property', 'og:url') && norm(meta(html, 'property', 'og:url')) !== norm(url)) fail(path, `og:url ≠ ${url}`);

  const alt = {};
  for (const m of html.matchAll(/<link[^>]+rel="alternate"[^>]+hrefLang="([^"]+)"[^>]+href="([^"]+)"/gi)) alt[m[1]] = m[2];
  for (const m of html.matchAll(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"[^>]+hrefLang="([^"]+)"/gi)) alt[m[2]] = m[1];
  if (!Object.keys(alt).length) fail(path, 'no hreflang alternates');
  else hreflangs.set(url, alt);

  const h1s = body.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) fail(path, `${h1s.length} <h1> elements`);
  const levels = [...body.matchAll(/<h([1-6])[\s>]/gi)].map((m) => +m[1]);
  levels.forEach((lvl, i) => { if (i && lvl > levels[i - 1] + 1) warn(path, `heading jumps from h${levels[i - 1]} to h${lvl}`); });
  for (const img of body.match(/<img[^>]*>/gi) || []) {
    if (!/\salt="/i.test(img)) fail(path, `image without alt: ${img.slice(0, 90)}`);
    if (!/\swidth="/i.test(img) || !/\sheight="/i.test(img)) warn(path, `image without width/height: ${img.slice(0, 90)}`);
  }

  const schemaTypes = new Set();
  // Every bare { "@id": … } reference must point to a node described on the page.
  const defined = new Set();
  const referenced = new Set();
  const collectIds = (value) => {
    if (Array.isArray(value)) value.forEach(collectIds);
    else if (value && typeof value === 'object') {
      if (value['@id']) (Object.keys(value).length > 1 ? defined : referenced).add(value['@id']);
      Object.values(value).forEach(collectIds);
    }
  };
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const nodes = (Array.isArray(data) ? data : [data]).flatMap((d) => d['@graph'] || [d]);
      collectIds(data);
      nodes.forEach((n) => { types(n).forEach((t) => schemaTypes.add(t)); validateNode(path, n, pageText); });
    } catch (e) { fail(path, `invalid JSON-LD: ${e.message}`); }
  }
  for (const id of referenced) if (!defined.has(id)) fail(path, `JSON-LD reference ${id} is not described on the page`);
  // Google indexes a video on its watch page only (Search Console: "Video isn't
  // on a watch page"). So /video has the player and the VideoObject markup, and
  // every other page that shows the player has no markup but links to /video.
  const videoMarkup = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].some((m) => m[1].includes('"VideoObject"'));
  const videoPlayer = /class="video-facade"|<iframe[^>]+youtube(?:-nocookie)?\.com\/embed\//.test(body);
  if (path === '/video') {
    if (!videoMarkup) fail(path, 'the watch page has no VideoObject markup');
    if (!videoPlayer) fail(path, 'the watch page has no video player');
  } else {
    if (videoMarkup) fail(path, 'VideoObject markup belongs on /video only');
    if (videoPlayer && !linkTargets(body).includes('/video')) fail(path, 'video player without a link to the watch page /video');
  }
  if (path !== '/' && !LOCALE_HOME.test(path) && !schemaTypes.has('BreadcrumbList')) fail(path, 'no BreadcrumbList JSON-LD');
  if (path !== '/' && !LOCALE_HOME.test(path) && !/aria-label="Breadcrumb"/.test(body)) fail(path, 'no visible breadcrumb');

  for (const target of linkTargets(body)) internalLinks.add(target);
  const main = body.match(/<main[\s\S]*<\/main>/i)?.[0];
  if (!main) fail(path, 'no <main> element');
  for (const target of linkTargets((main || '').replace(/<nav[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/gi, ''))) {
    if (target !== path) { if (!inbound.has(target)) inbound.set(target, new Set()); inbound.get(target).add(path); }
  }
  report.push({ path, title: title.length, description: description?.length ?? 0, schema: [...schemaTypes].sort().join(', ') });
}

// hreflang: every alternate must be in the sitemap and link back.
for (const [page, alt] of hreflangs) {
  const p = new URL(page).pathname;
  if (!alt['x-default']) fail(p, 'hreflang set has no x-default');
  for (const [lang, href] of Object.entries(alt)) {
    if (!urls.map(norm).includes(norm(href))) { fail(p, `hreflang ${lang} → ${href} is not in the sitemap`); continue; }
    const back = hreflangs.get(urls.find((u) => norm(u) === norm(href)));
    if (!back || !Object.values(back).map(norm).includes(norm(page))) fail(p, `hreflang ${lang} → ${href} does not link back`);
  }
}

// Clusters: every member of an hreflang cluster declares the same set
// (same languages, same URLs), so no translation is left out of one page's map.
const clusterKey = (alt) => Object.entries(alt).map(([k, v]) => `${k}=${norm(v)}`).sort().join('|');
for (const [page, alt] of hreflangs) {
  const key = clusterKey(alt);
  for (const [lang, href] of Object.entries(alt)) {
    if (lang === 'x-default') continue;
    const member = hreflangs.get(urls.find((u) => norm(u) === norm(href)));
    if (member && clusterKey(member) !== key) fail(new URL(page).pathname, `hreflang cluster differs from ${new URL(href).pathname}'s`);
  }
}
// Translated guides (/<locale>/blog/<slug>): the English guide with the same
// slug must exist, and both must be in one cluster.
for (const url of urls) {
  const p = new URL(url).pathname;
  const slug = p.match(/^\/[a-z]{2}(?:-[a-z]{2})?\/blog\/([a-z0-9-]+)$/)?.[1];
  if (!slug) continue;
  const english = `${PROD}/blog/${slug}`;
  if (!urls.map(norm).includes(norm(english))) fail(p, `no English guide at /blog/${slug}`);
  else if (norm(hreflangs.get(url)?.en) !== norm(english)) fail(p, `hreflang en should be ${english}`);
}
// Language count: print EXTENSION.languages.length, never a typed number, so a
// release with a new language can't leave an old count behind. The changelog and
// the video (what was true at the time, what the video says) are exempt.
const NUMBER = '(?:\\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)';
const COUNT = new RegExp(`(?<![\\w$.{])${NUMBER}\\s+(?:interface\\s+)?(?:languages|idiomas|bahasa|dil(?:de|i)?|langues|sprachen|भाषा\\S*|لغات|言語)(?![\\w-])`, 'iu');
const COUNT_EXEMPT = new Set(['content/changelog.json', 'lib/video.js', 'lib/video-transcript.js']);
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
for (const file of ['app', 'components', 'content', 'lib'].flatMap(walk).filter((f) => /\.(jsx?|json|md)$/.test(f) && !COUNT_EXEMPT.has(f))) {
  for (const line of readFileSync(file, 'utf8').split('\n').filter((l) => !/^\s*(\/\/|\*)/.test(l))) {
    const m = line.match(COUNT);
    if (m) fail(file, `hard-coded language count "${m[0]}": use EXTENSION.languages.length`);
  }
}
// Sitemap alternates must match each page's own hreflang map.
for (const block of sitemap.body.split('<url>').slice(1)) {
  const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const alts = Object.fromEntries([...block.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
  if (!loc || !Object.keys(alts).length) continue;
  const declared = hreflangs.get(loc);
  if (declared && clusterKey(declared) !== clusterKey(alts)) fail(new URL(loc).pathname, 'sitemap hreflang alternates differ from the page');
}

// Internal links: no broken links, and no orphan sitemap pages.
for (const href of internalLinks) {
  const { status, headers } = await get(BASE + href);
  if (status === 308 || status === 301) warn(href, `internal link redirects to ${headers.get('location')}`);
  else if (status !== 200) fail(href, `internal link returns HTTP ${status}`);
}
for (const url of urls) {
  const p = new URL(url).pathname;
  if (p !== '/' && !internalLinks.has(p)) fail(p, 'orphan: no internal link points to this page');
  // Every indexable page needs links from the main content of at least three other pages.
  else if (p !== '/' && (inbound.get(p)?.size || 0) < 3) fail(p, `only ${inbound.get(p)?.size || 0} other page(s) link here from their main content (need 3+)`);
}

// A page with its own share image (opengraph-image.jsx) must also answer at the
// clean URL <path>/opengraph-image: route groups add a hash suffix, so each new
// segment needs an OG_SEGMENTS rewrite in next.config.mjs.
for (const url of urls) {
  const p = new URL(url).pathname;
  const own = (pageOgImage.get(p) || '').split('?')[0];
  if (!own.startsWith(`${PROD}${p === '/' ? '' : p}/opengraph-image`)) continue;
  const res = await fetch(`${BASE}${p === '/' ? '' : p}/opengraph-image`, { redirect: 'manual' });
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !type.includes('image/png')) fail(p, `${p === '/' ? '' : p}/opengraph-image returns HTTP ${res.status} ${type} (add the segment to OG_SEGMENTS?)`);
}

for (const img of ogImages) {
  const res = await fetch(toLocal(img));
  const type = res.headers.get('content-type') || '';
  if (res.status !== 200 || !/image\/(png|jpeg)/.test(type)) fail(img, `og:image HTTP ${res.status} ${type}`);
}

const robotsTxt = await get(`${BASE}/robots.txt`);
if (robotsTxt.status !== 200 || !robotsTxt.body.includes(`Sitemap: ${PROD}/sitemap.xml`)) fail('/robots.txt', 'missing sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robotsTxt.body)) fail('/robots.txt', 'blocks the whole site');
if (/^\s*host\s*:/im.test(robotsTxt.body)) fail('/robots.txt', 'contains a non-standard Host directive');
// Parse groups (consecutive User-agent lines share the rules that follow).
const robotGroups = [];
{
  let group = null;
  let lastWasAgent = false;
  for (const raw of robotsTxt.body.split('\n')) {
    const line = raw.replace(/#.*/, '').trim();
    if (!line.includes(':')) continue;
    const key = line.slice(0, line.indexOf(':')).trim().toLowerCase();
    const value = line.slice(line.indexOf(':') + 1).trim();
    if (key === 'user-agent') {
      if (!group || !lastWasAgent) robotGroups.push((group = { agents: [], allow: [], disallow: [] }));
      group.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (group && key === 'allow') group.allow.push(value);
      if (group && key === 'disallow') group.disallow.push(value);
    }
  }
}
// Search and AI crawlers each need their own group (a named group replaces the
// * group for that bot) that allows the site and keeps /api/ disallowed.
const EXPECTED_BOTS = ['*', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'Meta-ExternalAgent', 'Amazonbot', 'CCBot'];
for (const bot of EXPECTED_BOTS) {
  const group = robotGroups.find((g) => g.agents.includes(bot.toLowerCase()));
  if (!group) { fail('/robots.txt', `no group for ${bot}`); continue; }
  if (group.disallow.includes('/')) fail('/robots.txt', `${bot} group disallows /`);
  if (!group.disallow.includes('/api/')) fail('/robots.txt', `${bot} group does not disallow /api/`);
}

const missing = await get(`${BASE}/this-page-does-not-exist`);
if (missing.status !== 404) fail('/this-page-does-not-exist', `expected 404, got ${missing.status}`);
if (!/<meta[^>]+name="robots"[^>]+noindex/i.test(missing.body)) fail('/this-page-does-not-exist', '404 page is missing noindex');

const redirects = [['/features/', '/features'], ['/mass-unfollow-twitter/', '/mass-unfollow-twitter'], ['/features.html', '/features'], ['/blog/how-to-find-out-who-unfollowed-you-on-x.html', '/blog/how-to-find-out-who-unfollowed-you-on-x'], ['/index.html', '/']];
for (const [from, to] of redirects) {
  const { status, headers } = await get(BASE + from);
  const location = headers.get('location') || '';
  if (![301, 308].includes(status) || !location.endsWith(to)) fail(from, `expected permanent redirect to ${to}, got ${status} ${location}`);
}

const storeVersion = readFileSync(new URL('../lib/site.js', import.meta.url), 'utf8').match(/STORE_STATS = \{[^\n]*version: '([\d.]+)'/)?.[1];
const latestLogged = JSON.parse(readFileSync(new URL('../content/changelog.json', import.meta.url), 'utf8')).releases?.[0]?.version;
if (storeVersion && latestLogged && storeVersion !== latestLogged) warn('content/changelog.json', `latest release ${latestLogged} differs from STORE_STATS.version ${storeVersion}`);
if (!storeCheckedAt) warn('lib/site.js', 'STORE_STATS.checkedAt not found');
else {
  const age = Math.floor((Date.now() - Date.parse(`${storeCheckedAt}T00:00:00Z`)) / 86400000);
  if (age > 30) warn('lib/site.js', `STORE_STATS was checked ${age} days ago (${storeCheckedAt}); run npm run store:stats`);
}

if (args.includes('--table')) {
  console.log('| Path | Title | Description | JSON-LD |\n| --- | --- | --- | --- |');
  report.forEach((r) => console.log(`| ${r.path} | ${r.title} | ${r.description} | ${r.schema} |`));
  console.log('');
}
console.log(`Checked ${urls.length} sitemap URLs, ${internalLinks.size} internal links, ${ogImages.size} OG images, ${hreflangs.size} pages with hreflang.`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ${warnings.join('\n  ')}`);
stopServer();
if (failures.length) { console.log(`\nFailures (${failures.length}):\n  ${failures.join('\n  ')}`); process.exit(1); }
console.log('\nAll technical SEO checks passed.');
