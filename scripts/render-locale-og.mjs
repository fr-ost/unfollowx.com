#!/usr/bin/env node
// Renders the share images (Open Graph cards, 1200×630 JPEG) for the localized
// pages (/es, /pt-br/mass-unfollow-twitter…) into public/og/<locale>/.
//
//   npm run og:locales            builds if needed, starts `next start`, renders, stops
//   BASE_URL=http://localhost:3000 npm run og:locales   use a server that is running
//   npm run og:locales -- /ja /tr/blog                  only these paths
//
// Why not next/og like the English cards: Satori can't shape Devanagari or
// Arabic (no reordering or joining), so these cards are rendered in Chromium,
// which shapes every script, with the fonts in lib/og-fonts (SIL OFL). Each card
// reads its eyebrow, title and subtitle from the rendered page, so it always
// matches the page copy. Re-run after changing localized titles or leads.
// Needs Playwright with Chromium (npx playwright install chromium).

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import net from 'node:net';
import { createRequire } from 'node:module';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = `${ROOT}public/og`;
const LOCALE_PATH = /^\/(es|pt-br|hi|id|tr|ar|ja|fr|de)(?:\/(?:blog\/)?([a-z0-9-]+))?$/;

async function loadPlaywright() {
  try { return await import('playwright'); } catch {}
  for (const base of ['/opt/node-tools/node_modules/playwright']) {
    try { return createRequire(import.meta.url)(base); } catch {}
  }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

let server = null;
async function freePort() {
  return new Promise((resolve) => { const s = net.createServer(); s.listen(0, () => { const { port } = s.address(); s.close(() => resolve(port)); }); });
}
async function startServer() {
  if (!existsSync(`${ROOT}.next/BUILD_ID`)) {
    const build = spawnSync('npx', ['next', 'build'], { stdio: 'inherit', cwd: ROOT });
    if (build.status !== 0) process.exit(build.status || 1);
  }
  const port = await freePort();
  server = spawn('npx', ['next', 'start', '-p', String(port)], { cwd: ROOT, stdio: 'ignore', detached: true });
  const base = `http://localhost:${port}`;
  for (let i = 0; i < 120; i++) {
    try { if ((await fetch(`${base}/robots.txt`)).ok) return base; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('next start did not come up');
}
const stopServer = () => { if (server) { try { process.kill(-server.pid); } catch {} server = null; } };
process.on('exit', stopServer);

const font = (file) => `data:font/${file.split('.').pop()};base64,${readFileSync(`${ROOT}lib/og-fonts/${file}`).toString('base64')}`;
const FONT_CSS = `
@font-face { font-family: 'Bricolage'; src: url(${font('bricolage-700.woff')}) format('woff'); font-weight: 700; }
@font-face { font-family: 'BricolageExt'; src: url(${font('bricolage-latin-ext-700.woff')}) format('woff'); font-weight: 700; }
@font-face { font-family: 'Inter'; src: url(${font('inter-500.woff')}) format('woff'); font-weight: 500; }
@font-face { font-family: 'InterExt'; src: url(${font('inter-latin-ext-500.woff')}) format('woff'); font-weight: 500; }
@font-face { font-family: 'NotoDeva'; src: url(${font('noto-sans-devanagari-700.woff')}) format('woff'); font-weight: 700; }
@font-face { font-family: 'NotoDevaBody'; src: url(${font('noto-sans-devanagari-500.woff')}) format('woff'); font-weight: 500; }
@font-face { font-family: 'NotoArab'; src: url(${font('noto-sans-arabic-700.woff')}) format('woff'); font-weight: 700; }
@font-face { font-family: 'NotoArabBody'; src: url(${font('noto-sans-arabic-500.woff')}) format('woff'); font-weight: 500; }
@font-face { font-family: 'NotoJP'; src: url(${font('noto-sans-jp-700.woff2')}) format('woff2'); font-weight: 700; }
@font-face { font-family: 'NotoJPBody'; src: url(${font('noto-sans-jp-500.woff2')}) format('woff2'); font-weight: 500; }`;
const LOGO = `data:image/svg+xml;base64,${readFileSync(`${ROOT}public/assets/logo.svg`).toString('base64')}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The footer has room for one line: the first sentence of the menu note.
const firstSentence = (text) => String(text || '').match(/^.+?[.!?।؟。](?=\s|$|[^\s\d])/u)?.[0] || String(text || '');

// First sentence of the lead, kept short enough for the card.
function shorten(text, lang) {
  const max = lang === 'ja' ? 80 : 150;
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  const sentence = clean.match(lang === 'ja' ? /^.{15,}?。/u : /^.{20,}?[.!?।؟](?=\s|$)/u)?.[0];
  if (sentence && sentence.length <= max) return sentence;
  if (clean.length <= max) return clean;
  // Japanese has no spaces to cut at: end after the last complete clause.
  if (lang === 'ja') return `${clean.slice(0, max).replace(/、[^、]*$/, '')}…`;
  return `${clean.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

function cardHtml({ lang, dir, eyebrow, title, subtitle, note }) {
  const complex = ['hi', 'ar', 'ja'].includes(lang); // more line height, no letter spacing
  const length = lang === 'ja' ? title.length * 2 : title.length; // full-width characters
  const titleSize = length > 70 ? 54 : length > 48 ? 62 : 72;
  return `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><style>${FONT_CSS}
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #07090f; color: #eef1f8; font-family: Inter, InterExt, NotoDevaBody, NotoArabBody, NotoJPBody, sans-serif; font-weight: 500; }
  .card { position: relative; width: 1200px; height: 630px; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
  .glow { position: absolute; border-radius: 9999px; }
  .g1 { top: -260px; right: -180px; width: 820px; height: 820px; background: radial-gradient(closest-side, rgba(91,84,240,.55), rgba(7,9,15,0)); }
  .g2 { bottom: -300px; left: -200px; width: 760px; height: 760px; background: radial-gradient(closest-side, rgba(59,130,246,.32), rgba(7,9,15,0)); }
  .brand { position: relative; display: flex; align-items: center; gap: 18px; direction: ltr; align-self: ${dir === 'rtl' ? 'flex-end' : 'flex-start'}; }
  .brand img { width: 64px; height: 64px; border-radius: 18px; }
  .brand b { font-family: Bricolage, BricolageExt; font-weight: 700; font-size: 34px; letter-spacing: -1px; display: flex; align-items: center; gap: 12px; }
  .brand i { font-style: normal; font-family: Inter; font-size: 16px; letter-spacing: 3px; padding: 6px 10px; border-radius: 8px; background: rgba(139,147,255,.18); color: #b7bdff; }
  .main { position: relative; display: flex; flex-direction: column; gap: 22px; max-width: 1040px; }
  .eyebrow { align-self: flex-start; font-size: 20px; ${complex ? '' : 'letter-spacing: 2.5px; text-transform: uppercase;'} color: #7ee2b8; padding: 8px 16px; border-radius: 999px; border: 1.5px solid rgba(126,226,184,.4); background: rgba(18,184,134,.12); }
  .title { font-family: Bricolage, BricolageExt, NotoDeva, NotoArab, NotoJP, sans-serif; font-weight: 700; font-size: ${titleSize}px; line-height: ${complex ? 1.3 : 1.04}; ${complex ? '' : 'letter-spacing: -2.5px;'} color: #fff; text-wrap: balance;${lang === 'ja' ? ' word-break: auto-phrase;' : ''} }
  .sub { font-size: 28px; line-height: ${complex ? 1.6 : 1.4}; color: #a8b1c8; max-width: 980px; }
  .foot { position: relative; display: flex; justify-content: space-between; align-items: center; gap: 24px; font-size: 20px; color: #a8b1c8; white-space: nowrap; }
  .foot span:first-child { direction: ltr; }
  </style></head><body><div class="card"><div class="glow g1"></div><div class="glow g2"></div>
  <div class="brand"><img src="${LOGO}" alt=""><b>UnfollowX <i>PRO</i></b></div>
  <div class="main"><div class="eyebrow">${esc(eyebrow)}</div><div class="title">${esc(title)}</div>${subtitle ? `<div class="sub">${esc(subtitle)}</div>` : ''}</div>
  <div class="foot"><span>www.unfollowx.com</span><span>${esc(firstSentence(note))}</span></div>
  </div></body></html>`;
}

const { chromium } = await loadPlaywright();
const BASE = (process.env.BASE_URL || (await startServer())).replace(/\/$/, '');
const only = process.argv.slice(2); // optional: just these paths, e.g. /ja /tr/blog
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const targets = [...sitemap.matchAll(/<loc>https:\/\/www\.unfollowx\.com([^<]*)<\/loc>/g)].map((m) => m[1]).filter((p) => LOCALE_PATH.test(p) && (!only.length || only.some((o) => p === o || p.startsWith(`${o}/`))));

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await context.route(/googletagmanager|clarity\.ms|ytimg|youtube/, (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
let count = 0;
async function render(path, page, card) {
  const [, lang, slug] = path.match(LOCALE_PATH);
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
  const data = await page.evaluate(() => {
    const text = (sel) => document.querySelector(sel)?.textContent.replace(/\s+/g, ' ').trim() || '';
    return {
      dir: document.documentElement.dir || 'ltr',
      eyebrow: text('main .locale-badge') || text('main .page-hero .eyebrow') || text('main .article-meta .cat'),
      title: text('main h1'),
      lead: text('main .lead') || text('main .dek'),
      note: text('.mobile-menu-foot p')
    };
  });
  if (!data.title) { console.warn(`skip ${path}: no h1`); return; }
  await card.setContent(cardHtml({ lang, dir: data.dir, eyebrow: data.eyebrow, title: data.title, subtitle: shorten(data.lead, lang), note: data.note }), { waitUntil: 'load' });
  await card.evaluate(() => document.fonts.ready);
  mkdirSync(`${OUT}/${lang}`, { recursive: true });
  // JPEG: the dark gradients compress about 5× smaller than PNG at no visible cost.
  const file = `${OUT}/${lang}/${slug || 'home'}.jpg`;
  await card.screenshot({ path: file, type: 'jpeg', quality: 86 });
  count++;
  console.log(`og ${path} → public/og/${lang}/${slug || 'home'}.jpg`);
}
// Four at a time, each with its own two tabs.
await Promise.all(Array.from({ length: 4 }, async () => {
  const page = await context.newPage();
  const card = await context.newPage();
  while (targets.length) await render(targets.shift(), page, card);
}));
await browser.close();
stopServer();
console.log(`Rendered ${count} localized share images.`);
