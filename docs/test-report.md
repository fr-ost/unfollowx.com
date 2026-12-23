# Test report

_Run on 2026-11-06 against a local production build (`next build` + `next start`, Next.js 16.4.5, Node 22), Chromium 1243 via Playwright. Only tests listed here were executed._

## Build

| Check | Result |
| --- | --- |
| `npm run build` | ✅ Compiled successfully; 52 static routes generated (pages, 13 SSG articles, 22 OG images, icons, manifest, sitemap, robots) |
| Build warnings | None |

## Technical SEO — `npm run seo:check`

✅ **All checks passed, 0 warnings.** 22 sitemap URLs, 22 internal link targets, 22 OG images.

Covered: HTTP 200 for every sitemap URL; unique titles (≤ 70 chars) and descriptions (70–170 chars); canonical = production URL; no `noindex` on indexable pages; `og:title/description/url/image`, `twitter:card/image` present; og:image returns `image/png`; exactly one `<h1>` and no skipped heading levels; every `<img>` has `alt`; all JSON-LD parses, has `@type`, contains no ratings; every internal link returns 200; robots.txt lists the sitemap; unknown URL returns **404** with `noindex`; `/features/`, `/features.html`, `/index.html`, `/blog/<slug>.html` return **308** to the clean URL.

## Responsive layout

Horizontal-overflow test on 12 routes (`/`, `/features`, `/setup`, `/faq`, `/privacy`, `/blog`, `/guides`, both landing pages, two articles, a 404) at **360, 390, 768, 1024, 1440 and 1920 px**: ✅ no page wider than the viewport.

Visual review (screenshots): homepage at 1440 px (light) and 390 px (dark); article page 1440 px (light); blog index 1440 px (dark). Issues found and fixed during review: header overflow on phones (theme toggle moved into the mobile menu below 560 px), receipt stamp overlapping text, article-card chips colliding on narrow cards, demo stat mismatch.

## Accessibility — axe-core 4.14 (WCAG 2.0/2.1 A + AA + best practices)

14 routes × light and dark themes: ✅ **0 serious or critical violations** after fixes (light-theme contrast of muted/status text was raised; a missing button style on the privacy page was fixed).

## Functional (Playwright)

| Area | Checks | Result |
| --- | --- | --- |
| Console | No console errors on 14 routes, both themes (the 404 document’s own 404 excluded) | ✅ |
| Mobile menu | Toggle visible at 390 px, opens (`aria-expanded`), locks scroll, Escape closes and returns focus, closes on navigation, focus trapped, theme switch inside works | ✅ 8/8 |
| Theme | Toggle → dark; persists across loads (applied before paint); system dark preference respected on first visit | ✅ 3/3 |
| Demo | 7 non-follower rows, search filters, Mutuals = 5, whitelist disables selection, simulated unfollow removes only unprotected rows, demo notice, reset, Followers view, sample scan completes | ✅ 9/9 |
| Reduced motion | No element hidden by reveals; reveal system off; hero simulation does not tick | ✅ 3/3 |
| No JavaScript | Hero, 13 FAQ items and 7 install links render visibly; FAQ expands natively | ✅ 2/2 |
| Keyboard | First Tab = skip link; Enter moves focus to `<main>`; focused element shows an outline | ✅ 3/3 |
| HTTP | 404 status for unknown route (both themes) | ✅ |

Total: **60/60** accessibility + functional checks passed.

## Analytics & consent (GA4 + GTM)

Google domains are blocked in the test environment, so gtag.js and gtm.js were replaced with stub scripts and `window.dataLayer` was inspected. **56/56 passed**, including:

- No gtag/gtm request, no `dataLayer`, no `_ga` cookie and no GTM `<noscript>` iframe before consent; clicks before consent send nothing.
- After “Accept analytics”: exactly one `gtag/js?id=G-DEEP3H3Q83` and one `gtm.js?id=GTM-M4QHPXQV`; consent defaults (ads denied) pushed before the `gtm.js` bootstrap event; one `config` with `send_page_view: true`, Google signals and ad personalisation off; no manual `page_view` duplicates.
- `chrome_install_click` with correct `button_location` for hero, header, footer, final CTA, blog inline and blog sidebar; `button_text` excludes screen-reader text; mirrored once per click as a GTM dataLayer event; store clicks not double-counted as outbound.
- `faq_expand` (open only), `theme_change`, `demo_interaction` (deduplicated, search text never sent), `navigation_click`, `feature_page_view` (features + landing page), `blog_article_view` (title, category, slug), `outbound_link_click` (help.x.com), `cta_click`.
- Scripts and GTM bootstrap not repeated after client-side navigation; no email addresses or `mailto` in any payload.
- Decline, withdraw (consent update denied, no further events, nothing loaded after reload), Global Privacy Control (no banner, nothing loaded, settings still reachable), returning visitor with stored consent.

**Not tested:** real data in GA4 DebugView / Realtime, and the GTM container’s configuration — both require the live site and Google access.

## Lighthouse 12 (simulated throttling, local build)

| Page | Mobile (Perf/A11y/BP/SEO) | Mobile LCP | CLS | TBT |
| --- | --- | --- | --- | --- |
| `/` | 94 / 100 / 100 / 100 | 3.0 s | 0 | 100 ms |
| `/features` | 95 / 100 / 100 / 100 | 3.0 s | 0 | 50 ms |
| `/faq` | 95 / 100 / 100 / 100 | 2.9 s | 0 | 90 ms |
| `/blog` | 96 / 100 / 100 / 100 | 2.9 s | 0 | 50 ms |
| `/setup` | 95 / 100 / 100 / 100 | 2.9 s | 0 | 50 ms |
| `/twitter-non-followers-checker` | 94 / 100 / 96 / 100 | 3.0 s | 0 | 60 ms |
| `/privacy` | 95 / 100 / 100 / 100 | 2.8 s | 0 | 80 ms |
| `/blog/how-to-mass-unfollow-accounts-on-x` | 95 / 100 / 100 / 100 | 2.9 s | 0 | 50 ms |

Desktop: `/` and the mass-unfollow article scored **100 / 100 / 100 / 100** (LCP 0.6 s, CLS 0, TBT 0).

Targets: Accessibility, SEO and Best Practices met (one page at 96 BP: 1× screenshot source). Mobile performance 94–96 (target 95+) and simulated mobile LCP 2.8–3.0 s (target ≤ 2.5 s) are **not fully met in the lab**; observed unthrottled LCP was 0.23 s. Confirm with field data after launch.

## Not executed

- Tests against the live production domain (www/apex redirects, Vercel headers) — the domain was unreachable from the environment.
- Real-device testing (iOS Safari, Android Chrome) and non-Chromium browsers.
- GA4 DebugView/Realtime and GTM Preview.

## Round 2 — smoothness, screenshots, sidebar, support box (2026-11-06)

### Rendering performance (Playwright, Chromium with 4× CPU throttling, software rendering)

Scroll = mouse-wheel scroll through the whole page; idle = 4 s with no input at the top of the page.

| Page | Before: scroll | Before: idle main-thread / layouts | After: scroll | After: idle main-thread / layouts |
| --- | --- | --- | --- | --- |
| `/` desktop 1440 | 44 fps, 6% janky frames | **2,172 ms / 172** | 49–50 fps, 4% | **~120 ms / 4** |
| `/` mobile 390 | 42 fps, 5% | **2,295 ms / 170** | 50–53 fps, 2–4% | **~5 ms / 0** |
| article desktop | 56 fps, 2% | 6 ms / 0 | 55–57 fps, 1–2% | 2–4 ms / 0 |
| `/features` desktop | 50 fps, 3% | 5 ms / 0 | 51–55 fps, 2–4% | 4–6 ms / 0 |

Root causes fixed: a `width` animation (layout every frame) and a `box-shadow` pulse running forever, the hero re-rendering every second, blurred sticky header/feature nav, a blurred drifting background, full-page `<ViewTransition>` snapshots on navigation, per-card reveal layers in large grids, and startup layout reads that defeated `content-visibility`. A/B tests showed masks, shadows, images and gradients had no measurable effect. Numbers vary ±3 fps between runs in this shared, GPU-less sandbox; real devices with GPU rasterisation should do better.

Lighthouse (mobile, homepage, 2 runs): **93–95 / 100 / 100 / 100**, TBT 150–160 ms, CLS 0. Desktop: 100 on `/`, `/features`, the checker page and an article. The low-resolution image warning is gone.

### Screenshots

Replaced with 2× captures of the real extension UI (2720 px dashboards, 760 px popups) rendered by the extension’s own offline capture tool against its mock x.com with fictional accounts. Verified: the optimizer serves the 2720 px original for a 1198 px slot on a 2× display and 1200 px (32 KB AVIF) on 1× screens.

### Other checks

- Blog sidebar: contents list and CTA are one sticky column; at a 1,400 px scroll position the list ends at 454 px and the CTA starts at 478 px (no overlap).
- Support box: review link counted as `cta_click` (not an install), Telegram and copy-email tracked without the copied value, “Copied” state shown.
- No-JS: a `<Suspense>` experiment hid homepage content without JavaScript and was reverted; the no-JS test passes.
- Suites on the final build: technical SEO ✅, accessibility + functional 60/60 ✅, analytics 60/60 ✅, horizontal overflow (12 routes × 6 widths) ✅, reveal behaviour ✅.

## Round 3 — Google tag detection (2026-11-06)

Google reported “Your Google tag wasn’t detected” because the tag only loaded after Accept. The tag is now server-rendered in every page’s `<head>` with Consent Mode v2 defaults (owner’s decision; see `docs/google-analytics-setup.md`).

- Raw HTML (curl, no JavaScript) of `/`, `/blog`, `/faq`, an article and a 404 contains `gtm.js?id=GTM-M4QHPXQV`, `gtag/js?id=G-DEEP3H3Q83`, the consent default and `gtag('js', new Date())`.
- Consent-mode suite (stubbed Google scripts): **25/25** — see the analytics doc for the list.
- Accessibility + functional: **60/60** with Google’s domains stubbed (without stubs, the only failures are console errors from this sandbox blocking `googletagmanager.com`).
- Technical SEO checks: ✅.
- Not verifiable here: Google’s own detection and real hits (Google’s domains are blocked in this environment). Lighthouse in this sandbox can’t include the cost of the real Google scripts, which now load on every page (roughly 100–150 KB of third-party JavaScript); expect a small drop in mobile performance on the live site.

## Round 4 — GA4 through GTM (2026-11-06)

`GA4_DELIVERY = 'gtm'`: the site loads only the GTM snippet; GA4 runs from the container (`docs/gtm/unfollowx-ga4-container.json`).

- Consent-mode suite (stubbed Google scripts): **27/27**, including no gtag.js from the site, consent defaults before the GTM bootstrap, and no stale parameters between dataLayer events.
- Accessibility + functional: **60/60**. Technical SEO checks: ✅.
- **Live verification (site owner):** container imported and published; GA4 confirmed working on www.unfollowx.com.

## Round 5 — privacy v7.3.5 + SEO expansion (2026-11-18)

- Build: 62 static routes (adds 6 language pages, `/feed.xml`, `/llms.txt`, a new article and its OG image).
- `npm run seo:check`: ✅ 29 sitemap URLs, 29 internal links, 24 OG images, hreflang reciprocal on 7 pages (advisory: Spanish title 74 chars).
- Accessibility + functional (axe on 17 routes incl. `/es`, `/ar` and the new article, both themes): **66/66**.
- Consent-mode analytics: **27/27**. Horizontal overflow incl. `/es`, `/ar`, `/hi` at 6 widths: ✅.
- Visual: Spanish (desktop) and Arabic (390 px, right-to-left) pages; privacy “two switches” section.
- Not verifiable here: whether Google has indexed the site (live domain unreachable from this environment); see `SEO/indexing-action-plan.md`.

## Round 6 — on-page SEO overhaul (2026-11-22)

- `npm run lint` (ESLint 9 + eslint-config-next, newly added): ✅ 0 problems.
- `npm run build` (clean `.next`): ✅ compiled; 70 static routes (adds `/mass-unfollow-twitter`, `/blog/how-to-unfollow-on-twitter`, `/alternatives/circleboom`, `/about` and their OG images).
- `npm run seo:check -- --build` (new script, builds + serves itself): ✅ 33 sitemap URLs, 33 internal link targets, 28 OG images, hreflang on 33 pages, 0 failures. 12 warnings, all deliberate: four titles fixed by the brief run 62–70 chars (home, `/mass-unfollow-twitter`, unfollow-everyone, best-tools) plus the how-to-unfollow title; the Spanish title is 62 chars; the six localized descriptions (117–129 chars) are the official store translations.
- JSON-LD shapes validated per page: FAQPage questions visible on the page, HowTo steps, SoftwareApplication (+ aggregateRating only where the rating is visibly shown), BreadcrumbList on every non-home English page, BlogPosting, Organization, WebSite, Person.
- Accessibility + functional (axe on 22 routes incl. the 4 new pages, both themes): **76/76**.
- Consent-mode analytics: **27/27** (hero secondary CTA selector updated).
- Horizontal overflow (20 routes × 6 widths): ✅.
- Visual: homepage hero (1440 light, 390 dark), keyword section, `/mass-unfollow-twitter` and `/alternatives/circleboom` full pages.

## Round 7: SEO/GEO pass (2026-12-02)

Run on the final build of branch `seo-geo-2026-12`. The before numbers come from a production build of `main` (8c31358) on the same machine.

- `npm run lint`: ✅ 0 problems.
- `npm run build`: ✅ compiled; 96 static pages. New: `/changelog`, `/alternatives`, two articles and 18 localized tool pages, plus their share images.
- `npm run seo:check`: ✅ 55 sitemap URLs, 55 internal link targets, 55 share images, hreflang on 55 pages, **0 failures**, 21 advisory length warnings. The same script against `main` reports 32 failures under the new rules:
  - 2 pages with `aggregateRating`;
  - 13 FAQ questions marked up twice;
  - 16 missing robots groups;
  - the `Host` line.
- Final checks:
  - ✅ no `aggregateRating` in source or output;
  - ✅ each FAQ question marked up once;
  - ✅ `robots.txt` has the `*` group plus 16 named groups, each with `Allow: /` and `Disallow: /api/`, plus the sitemap line and no `Host`;
  - ✅ every new page returns 200 and is in the sitemap and `llms.txt`;
  - ✅ no em dashes in new or changed copy;
  - ✅ no "54 ratings" left, and 7.3.7 appears only as a changelog entry.
- Accessibility and functional checks (axe on 49 routes in both themes, including all 24 localized pages and the 404 page): **130/130**.
- Horizontal overflow (`/`, 6 locale homes and 18 localized tool pages, at 6 widths): ✅ none.
- Consent-mode analytics: **27/27**. Microsoft Clarity consent: **13/13**. AI referral detection (`ai_referral`): **11/11**.
- Lighthouse 12.8.2 mobile, median of 3:

  | Page | `main` | Branch |
  | --- | --- | --- |
  | `/` | 93 / 100 / 96 / 100 | 94 / 100 / 96 / 100 |
  | `/mass-unfollow-twitter` | 94 / 100 / 96 / 100 | 94 / 100 / 96 / 100 |
  | Mass-unfollow guide | 96 / 100 / 96 / 100 | 95 / 100 / 96 / 100 |
  | Unfollow-limit article | | 94 / 100 / 96 / 100 |
  | `/alternatives` | | 96 / 100 / 96 / 100 |

  - LCP is 2.9 to 3.2 s in the simulation on both builds (0.2 to 0.3 s unthrottled), and CLS is 0.
  - Best Practices 96 comes from the sandbox blocking Google Tag Manager and Clarity, on both builds.
  - Inline CSS was tried for LCP and reverted: it cost 2 to 4 Performance points.
- Visual check: full-page screenshots of `/`, `/mass-unfollow-twitter`, the unfollow-limit article, `/alternatives` and `/ar/x-follower-tracker` at 412 and 1280 px. With inline CSS they were pixel-identical, except `/mass-unfollow-twitter`, whose copy changed between the two captures.

### Not executed

- The vendor, X help-center and Chrome Web Store pages could not be opened (the network policy allows only the npm registry), so third-party facts were not re-checked. See `SEO/2026-12-seo-geo-implementation.md`.
- Rich Results Test, Search Console and PageSpeed Insights on the live site need the deployed preview and a Google account.

## Round 8: extension 7.4 on the site (2026-12-22)

- Content:
  - `/features` lists 24 features, with the count computed.
  - The three tool pages have a 7.4 section and FAQ in 7 languages.
  - The privacy policy matches the extension's 7.4.0 policy.
  - The showcase video plays on `/`, `/setup` and `/mass-unfollow-twitter`.
- Translations: a script checked keys, list lengths, placeholders, links, FAQ ids, brand and version against English, and that there are no em dashes. 6 languages × 3 pages: ✅.
- `npm run build` ✅. `npm run lint` ✅. `npm run seo:check` ✅: 55 URLs, 0 failures, 21 advisory length warnings. A new rule requires video markup only on pages that show the player.
- axe (WCAG 2.0/2.1 A + AA, serious or critical) on 26 routes (`/`, `/features`, `/privacy`, `/changelog`, the mute article and the 21 tool pages) in light and dark: ✅ none.
- Horizontal overflow on the same routes at 320, 360, 390, 412, 768, 1024 and 1280 px: ✅ none. This needed two fixes:
  - **412 px:** the Portuguese and Indonesian header buttons overflowed. Fixed with a compact header for translated pages up to 440 px.
  - **320 px:** every page overflowed by 3 to 36 px. Fixed by hiding the wordmark under 350 px and letting the footer install button wrap.
- Video player (27 checks on 3 pages): one player per page with 13 chapters, no YouTube request before play, 16:9 frame, axe on the section, Enter loads youtube-nocookie and moves focus, and chapter buttons start at the right second: ✅ 27/27.
- Screenshots (later the same day): all 9 were re-captured from extension 7.4.2 with its own capture tool (`design/store-assets.mjs`: the real popup and dashboard against a mock x.com, fictional sample accounts, 2×).
  - Two screens are new: the Suggested tab and the Likely bots tab.
  - File names now end in `-v7-4`, so no cache can serve the 7.3 images. The local image optimizer was still doing so before the rename. The old URLs redirect (308) to the new files.
  - Checked: build, `seo:check` (0 failures) and lint pass, the image sitemap lists all 11 files, and the 7.4 images display on `/mass-unfollow-twitter` and `/features`.

## Round 9: structured-data dates (2026-12-23)

- **What Search Console reported** (Videos): "Invalid datetime value for uploadDate" and "Datetime property uploadDate is missing a timezone". The VideoObject sent the day only (`2026-11-06`). Three other date-only values had the same flaw: the SoftwareApplication, `/changelog` and `/alternatives` `dateModified`.
- **Fix:** `lib/dates.js` writes a calendar day as the start of that day in UTC (`2026-11-06T00:00:00.000Z`). A value that already has a time and timezone passes through unchanged. Blog dates already had a time and timezone.
- **New `seo:check` rule:** it fails on any `uploadDate`, `datePublished`, `dateModified`, `dateCreated`, `startDate`, `endDate` or `expires` without a time and timezone, at any depth. Against the previous build it reported the video on `/`, `/setup` and `/mass-unfollow-twitter`, plus the three `dateModified` values. On the fixed build: 55 URLs, 0 failures. Lint: clean.

