# SEO and GEO implementation, December 2026

> **Round 2 update, 2026-12-25:** Japanese (P3-4), the shutdown pages (P2-2, except Unfollower Stats), `PUBLISHER_URL`, `PRODUCT_PROFILES` and `AUTHOR_PROFILES` are done. See `SEO/2026-12-round-2-report.md`.

Branch `seo-geo-2026-12`, based on `main` at `8c31358`. Work done on 2 December 2026 from the SEO/GEO brief. The brief was uploaded rather than committed, so it was not moved to `SEO/2026-12-seo-geo-brief.md`. Save it there if you want it in the repository.

## Summary

- **Rule breaks fixed.** No store rating in any structured data, each FAQ question is marked up on one URL only, and every store fact comes from one place: 4.9 from 65 ratings, 1,000 users, version 7.3.9.
- **Clearer for machines.**
  - `robots.txt` names 16 search and AI crawlers.
  - The entity graph links UnfollowX Pro, Unique Labs and Shahriar Ahmed.
  - `/about` and `/llms.txt` carry an "Official facts" table and a note that separates UnfollowX Pro from similar names.
  - `/changelog` lists every release.
- **New pages.**
  - `/alternatives` and `/changelog`.
  - Two articles: unfollow limit per day, and script vs extension.
  - The best-tools guide rewritten as a sourced comparison.
  - 18 localized tool pages (3 pages × 6 languages), each with a translated header, footer and share image.
- **Measurement.** Visits from AI assistants are tracked as `ai_referral`. IndexNow runs after every production deploy.
- **Checks.**
  - `npm run seo:check` passes on 55 URLs with 0 failures and enforces the new rules.
  - Lighthouse mobile is the same as or better than `main` on every page tested, within noise.
  - Accessibility is 100 on all five pages tested.
- **Waiting on you:** see [Owner inputs still missing](#owner-inputs-still-missing).
  - Owner inputs: the Unique Labs URL, profiles, review names, dates and ratings, the 7.2.0 decision, and Japanese. (The video was added on 2026-12-22.)
  - The four shutdown pages (P2-2), which need their sources opened from a network that allows those sites.

## Tasks

| ID | Main files | What changed | Why |
| --- | --- | --- | --- |
| SETUP | `lib/owner-inputs.js` | One file for owner-only values, empty by default. Anything that depends on an empty value renders nothing. `REVIEWS` holds the five review texts you sent, word for word. The sixth names another product (growxapp), so it is commented out. | Brief section 4 |
| P0-1 | `lib/seo.js`, `lib/site.js`, `components/StoreRating.jsx`, `app/(en)/page.jsx`, `app/(en)/mass-unfollow-twitter/page.jsx`, `scripts/seo-check.mjs` | `aggregateRating` removed from all JSON-LD. The visible rating line stays and links to the store. `seo:check` fails on any `aggregateRating` or `review` markup. | Google's review snippet rules forbid ratings collected on other sites, and breaking them risks a manual action |
| P0-2 | `app/(en)/page.jsx`, `scripts/seo-check.mjs` | Homepage `FAQPage` JSON-LD removed; the visible FAQ stays. `/faq` keeps the full `FAQPage`. `seo:check` fails if a question is marked up on two URLs. | The same 13 questions were marked up on `/` and `/faq` |
| P0-3 | `lib/site.js` (`STORE_STATS`), `components/StoreRating.jsx`, `app/llms.txt/route.js`, `scripts/update-store-stats.mjs`, `README.md` | One `STORE_STATS` object feeds every page, `llms.txt` and the schema. `npm run store:stats` refreshes it from the store listing. `seo:check` warns when the check date is over 30 days old, or when the newest changelog version differs from `STORE_STATS.version`. | The site said 54 ratings and v7.3.7 |
| P0-4 | `app/(en)/page.jsx` | Homepage title: "Mass Unfollow Twitter (X) Free, Safe Pace \| UnfollowX Pro" (58 characters). It was "… \| UnfollowX". | The brand in titles must be the full name |
| P0-5 | `package.json`, `package-lock.json` | `next` 16.4.5, `react` and `react-dom` 19.3.1 pinned to the locked versions. | `latest` could break a production build on release day |
| P1-1 | `app/robots.js`, `scripts/seo-check.mjs` | A `*` group plus 16 named groups (OpenAI, Anthropic, Perplexity, Google-Extended, Apple, Bing, DuckDuckGo, Meta, Amazon, Common Crawl). Each one allows `/` and disallows `/api/`, and a code comment explains why every group repeats the rule. `host` removed. | Make crawler access explicit; a named group replaces `*` for that bot |
| P1-2 | `lib/seo.js`, `lib/site.js`, `lib/features.js`, `app/_root/RootDocument.jsx`, `app/(en)/about/page.jsx`, `app/(en)/blog/[slug]/page.jsx`, `app/llms.txt/route.js` | Unique Labs is now its own Organization node. Organization gets `sameAs`, a `contactPoint` (`/faq#support`) and `parentOrganization`. Person gets `worksFor`. SoftwareApplication gets `softwareRequirements`, `releaseNotes`, `dateModified`, the whitelist import in `featureList` and the former names in `alternateName`. One shared product description is used in the schema, `llms.txt` and `/about`. Every article ends with an author box. | A clear entity graph helps search engines and AI tools tell the product, publisher and author apart |
| P1-3 | `lib/official-facts.js`, `app/(en)/about/page.jsx`, `app/llms.txt/route.js` | An "Official facts" table (`/about#official-facts`) and a name-clash note, also in `llms.txt`. | Unrelated projects use the name "UnfollowX" |
| P1-4 | `components/VideoEmbed.jsx`, `components/VideoFacade.jsx`, `lib/video.js`, `lib/seo.js`, `/`, `/setup`, `/mass-unfollow-twitter`, `/privacy` | A click-to-load `youtube-nocookie.com` player that works with the keyboard. It has a visible list of 13 chapters and VideoObject plus Clip markup. A privacy section explains the embed. Nothing shows until `YOUTUBE_VIDEO` is filled. | The video, with no YouTube requests before a click |
| P1-5 | `app/(en)/changelog/*`, `content/changelog.json`, `lib/changelog.js`, `app/sitemap.js`, footer, `/features` | `/changelog`: 12 releases, newest first, with dates from the extension repository's release commits. WebPage `dateModified` is the newest release. 7.0.1 is left out (no user-facing change); 7.2.0 waits for your decision. | Freshness and maintenance signal; the source for "last updated" |
| P1-6 | `.github/workflows/indexnow.yml` | Runs `scripts/indexnow.mjs` after every successful production deploy, or by hand. It is triggered by Vercel's commit status on `main`. The first version waited for a GitHub deployment event, which Vercel doesn't send on this repository, so it never ran; fixed after the merge. | Faster discovery by Bing and other IndexNow engines |
| P1-7 | `lib/analytics-config.js`, `lib/analytics.js`, `components/Analytics.jsx`, `docs/gtm/unfollowx-ga4-container.json`, `/privacy` | The first page view of a session sends `ai_referral` with `ai_source` (the assistant's hostname only) when the referrer or `utm_source` is ChatGPT, Perplexity, Gemini, Copilot, Claude, Grok, Meta AI or DeepSeek. The GTM import file and the privacy policy are updated. | Measure AI assistant traffic |
| P1-8 | `components/UserReviews.jsx`, `/`, `/mass-unfollow-twitter` | Review quotes with a "Read all reviews on the Chrome Web Store" link. There is no review markup. Names, dates and ratings are hidden until you provide them. | Social proof without breaking review snippet rules |
| P2-1 | `app/(en)/alternatives/*`, `app/(en)/alternatives/circleboom/page.jsx`, sitemap, `llms.txt`, footer | `/alternatives`: a direct answer, a card for each alternatives page, a "how to choose" section and links to the comparisons. CollectionPage and ItemList markup. The Circleboom breadcrumb now goes through Alternatives. | A hub for "alternative" searches |
| P2-2 | | **Not done.** No shutdown could be confirmed by opening the vendor's own page from this environment. See [P2-2](#p2-2-pages-for-tools-that-shut-down). | Brief rule: confirm first |
| P2-3 | `content/articles/best-free-x-unfollow-tools-what-to-look-for.md`, `lib/blog.js`, `app/(en)/blog/[slug]/page.jsx` | New title: "Best X (Twitter) Unfollow Tools in 2026: Free and Paid, Compared". Adds a methodology section and a note that UnfollowX Pro is ours. Tools are grouped by type: UnfollowX Pro, Circleboom (help center, checked November 2026), console scripts and doing it by hand. Adds a side-by-side table, a "which tool" section and ItemList markup with names and URLs only. No prices. The checklist sections are kept. Tools that couldn't be verified are left out and listed in a `TODO(owner)` comment. | A real comparison people and AI tools can cite |
| P2-4 | `content/articles/x-twitter-unfollow-limit-per-day.md`, `lib/blog.js`, `lib/markdown.js`, `lib/faq.js`, `/guides` | New article (1,479 words). It covers what X publishes, what a limit looks like, what to do, a presets table generated from `EXTENSION.presets` (the new `[[presets]]` block), how a rolling 24-hour limit works, and a worked pacing table. | Common question; this page owns the limits intent |
| P2-5 | `content/articles/twitter-mass-unfollow-script-vs-extension.md`, `lib/blog.js`, `/guides` | New article (1,324 words) on what console scripts do, their risks, when a script is fine, and a comparison table. It contains no runnable code. | "twitter mass unfollow script" intent |
| P2-6 | `/`, the three tool pages, `components/KeyFacts.jsx`, three articles | The checker and tracker leads now answer first. The three tool pages get an "Updated" line and a Key facts table built from `lib/site.js`. The homepage shows "Page updated". The mass-unfollow, unfollow-everyone and inactive-accounts guides open with a quick answer. The other two named articles (who doesn't follow back, who unfollowed you) already did, so they were left alone. | Answer engines quote the first lines of a page |
| P2-7 | `scripts/seo-check.mjs`, `SEO/internal-linking-map.md`, `SEO/keyword-research.md`, `lib/blog.js` | `seo:check` now fails when a page has fewer than 3 inbound links from other pages, or when a page with its own share image doesn't answer at `<path>/opengraph-image`. Every new page has an OG image, sitemap and `llms.txt` entries, breadcrumbs and rows in both maps. | Brief wiring rules |
| P3-1 | `components/SiteHeader.jsx`, `components/SiteFooter.jsx`, `app/_root/RootDocument.jsx`, `app/(locales)/[lang]/layout.jsx`, `components/Analytics.jsx`, `content/tool-pages/*/_frame.json`, `lib/tool-pages.js` | On `/es`, `/pt-br`, `/hi`, `/id`, `/tr` and `/ar`, the header, mobile menu, footer, skip link and analytics settings button are translated. English pages are unchanged. The brief suggested `lib/i18n.js` for these labels. They live in `_frame.json` beside the tool-page strings instead, so one validation script covers every translated string. | Localized pages had an English frame |
| P3-2 | `components/tool-pages/ToolPageViews.jsx`, `content/tool-pages/<lang>/*.json`, `app/(locales)/[lang]/<page>/page.jsx`, `app/sitemap.js`, `scripts/seo-check.mjs` | `/{locale}/mass-unfollow-twitter`, `/twitter-non-followers-checker` and `/x-follower-tracker` in six languages. The English pages render from the same views with the same words, checked by a text diff. Facts are placeholders filled from `lib/site.js`, with local number formats. Each page has hreflang clusters (page plus sitemap) and language pills. `seo:check` validates the clusters. | Reach Spanish, Portuguese, Hindi, Indonesian, Turkish and Arabic searchers |
| P3-3 | `scripts/render-locale-og.mjs`, `public/og/<lang>/*.jpg`, `lib/og-fonts/` | 24 share images (6 homes plus 18 tool pages, 1.9 MB of JPEG), rendered in Chromium with Noto Sans Devanagari, Noto Sans Arabic and Latin-extended fonts. The OFL license files are included. Run `npm run og:locales` after changing a localized title or lead. | Satori (`next/og`) can't shape Devanagari or Arabic and fails on Noto Sans Arabic's tables, so these cards are rendered in a real browser |
| P3-4 | | **Not done:** `JA_READY` is false. See [P3-4](#p3-4-japanese). | Brief rule |
| P4 | `components/SiteHeader.jsx`, `components/SiteFooter.jsx`, `components/HeroDashboard.jsx`, `app/(en)/page.jsx`, `app/styles/locale.css`, `content/tool-pages/en/*.json`, docs | Logo alt text no longer repeats the brand name next to it. The language pills no longer crowd the breadcrumb links. The 25 em dashes in the English tool-page copy are reworded. This report and the doc updates. | Lighthouse findings and the final checks |

## Before and after

### `npm run seo:check`

| | `main` (8c31358), old rules | `main` (8c31358), new rules | This branch, new rules |
| --- | --- | --- | --- |
| Sitemap URLs checked | 33 | 33 | 55 |
| Pages with their own share image | 27 | 27 | 55 |
| Failures | 0 | **32** | **0** |
| Warnings | 12 | 12 | 21 |

The 32 failures on `main` under the new rules break down as:

- 2 pages with `aggregateRating`;
- 13 FAQ questions marked up on both `/` and `/faq`;
- 16 missing robots groups, plus the `Host` line.

All 21 warnings on the branch are advisory length targets. Titles run 61 to 67 characters against the script's 50 to 60 target. The six locale homepage descriptions (the developer's store translations, unchanged) run 117 to 129 characters against its 140 to 158 target. All are inside the brief's limits of 30 to 70 and 70 to 170.

New rules added in this pass:

- any rating or review markup;
- an FAQ question marked up on two URLs;
- the robots groups and the `Host` line;
- the store-facts age and the changelog version match;
- VideoObject and Clip shapes, and (added 2026-12-22) video markup only on pages that show the player;
- fewer than 3 inbound links;
- clean `opengraph-image` URLs;
- hreflang cluster consistency between pages and the sitemap;
- JPEG share images accepted.

### Lighthouse (mobile)

Lighthouse 12.8.2 on its default mobile settings: simulated Slow 4G (150 ms RTT, 1.6 Mbps) and 4× CPU slowdown. Both builds are local production builds on the same machine, run alternately. Each figure is the median of 3 runs.

| Page | `main` Perf / A11y / BP / SEO | LCP | TBT | Branch Perf / A11y / BP / SEO | LCP | TBT |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 93 / 100 / 96 / 100 | 3.2 s | 88 ms | 94 / 100 / 96 / 100 | 3.0 s | 53 ms |
| `/mass-unfollow-twitter` | 94 / 100 / 96 / 100 | 3.1 s | 47 ms | 94 / 100 / 96 / 100 | 3.1 s | 45 ms |
| `/blog/how-to-mass-unfollow-accounts-on-x` | 96 / 100 / 96 / 100 | 2.9 s | 47 ms | 95 / 100 / 96 / 100 | 2.9 s | 79 ms |
| `/blog/x-twitter-unfollow-limit-per-day` (new) | | | | 94 / 100 / 96 / 100 | 2.9 s | 122 ms |
| `/alternatives` (new) | | | | 96 / 100 / 96 / 100 | 2.9 s | 42 ms |

CLS is 0 and FCP is 1.1 to 1.2 s everywhere. The article's 95 against 96 is within run-to-run spread: the branch ranged from 94 to 98 on that page. Against the numbers in `SEO/technical-seo-audit.md` (2026-11-06: `/` 94 / 100 / 100 / 100, LCP 3.0 s), the only difference is Best Practices. That change is caused by the environment, not the site:

- **Best Practices 96 on both builds.** This sandbox blocks `googletagmanager.com` and `clarity.ms`, so the browser logs `ERR_TUNNEL_CONNECTION_FAILED` errors. Those hosts load normally on the live site.
- **Accessibility.** The first branch run found two issues, both fixed in P4:
  - the logo alt text repeated the brand name next to it, on every page;
  - the breadcrumb "Home" link touched the new language pills.
- **LCP is above 2.5 s on both builds.**
  - Without throttling, LCP is 0.2 to 0.3 s, equal to first paint.
  - The simulated figure counts the shared React and Next.js runtime against the page: about 200 KB gzipped across 11 scripts, the same on every page. It also counts the two preloaded fonts.
  - Page-specific client code on `/` is about 13 KB gzipped, so lazy-loading widgets below the fold can't move this number in a meaningful way.
  - The real test is field data: Search Console's Core Web Vitals report once the site has traffic.

Safe fixes tried for LCP:

1. **Inline CSS** (`experimental.inlineCss`): measured, then reverted.
   - First paint improved by up to 0.2 s, but LCP did not move.
   - Total blocking time rose by 100 to 145 ms and Performance fell by 2 to 4 points.
   - The reason is that Next.js puts the CSS in the HTML twice, once in a `<style>` tag and once in the page payload. The homepage HTML grew from 42 KB to 80 KB gzipped.

   | Page | Perf | FCP | LCP | TBT |
   | --- | --- | --- | --- | --- |
   | `/` | 94 → 90 | 1.1 → 1.1 s | 3.0 → 3.1 s | 53 → 198 ms |
   | `/mass-unfollow-twitter` | 94 → 92 | 1.1 → 1.0 s | 3.1 → 3.0 s | 45 → 153 ms |
   | `/blog/how-to-mass-unfollow-accounts-on-x` | 95 → 93 | 1.1 → 0.9 s | 2.9 → 3.0 s | 79 → 161 ms |

2. **The Google tag.**
   - It stays as it is: an inline script in `<head>` that sets the consent defaults first and then loads `gtm.js` asynchronously. You chose that set-up for Google's tag detection.
   - This sandbox can't load Google's servers, so the tag has no effect on these lab numbers in either direction.
   - If field LCP is poor on mobile, the next step is to load `gtm.js` after the page's `load` event. The trade-offs are Google's tag detection and losing very short visits.

## Owner inputs still missing

All live in `lib/owner-inputs.js`. Fill a value and the feature appears on the next deploy.

| Input | Status | What appears when it is filled |
| --- | --- | --- |
| `YOUTUBE_VIDEO` `{ id, uploadDate }` | **Filled 2026-12-22:** `WU-xQ6n5P-w`, public since 2026-11-06 | Live: the video player with 13 chapters on `/`, `/setup` and `/mass-unfollow-twitter`; VideoObject and Clip markup on those three pages (also as `video` on their SoftwareApplication); the YouTube section of the privacy policy, dated December 22, 2026. The title, description and chapters come from the upload kit, so keep `lib/video.js` in step if you edit them on YouTube |
| `PUBLISHER_URL` | Empty | `url` on the Unique Labs Organization node. Confirm whether it is https://uniquelabs.org |
| `PRODUCT_PROFILES` | Empty | Official UnfollowX Pro profiles (X, YouTube, GitHub, Product Hunt, AlternativeTo) in Organization `sameAs` |
| `AUTHOR_PROFILES` | Empty | Shahriar Ahmed's LinkedIn, X and GitHub in Person `sameAs` |
| `REVIEWS` | 5 texts, no names, dates or ratings | Each review shows its name, date and stars once you add them exactly as the store shows them. The sixth review you sent mentions growxapp; it is commented out until you decide |
| 7.2.0 in the changelog | Left out | Confirm whether that release should be listed (`content/changelog.json`) |
| `JA_READY` | `false` | Japanese pages, see [P3-4](#p3-4-japanese) |
| Store stats | From the brief (checked 2 Dec 2026) | `npm run store:stats` couldn't reach the store from this environment. Run it before the next deploy, or after any store change |

## Pages that need native-speaker review

Claude translated these from the English source. A script checked that every translation has:

- the same keys and list lengths as the English source;
- intact placeholders and links;
- titles and descriptions of the right length;
- the full name "UnfollowX Pro";
- no em dashes.

They have not been read by native speakers.

| Language | Pages | Files |
| --- | --- | --- |
| Spanish, Portuguese (Brazil), Hindi, Indonesian, Turkish, Arabic | `/{lang}/mass-unfollow-twitter`, `/{lang}/twitter-non-followers-checker`, `/{lang}/x-follower-tracker`, plus the header, footer, skip link and analytics button on every `/{lang}` page | `content/tool-pages/{lang}/*.json` |

The locale homepages (`/es` and the rest) still come from the developer's official store translations. Only their header and footer labels are new. After any edit, run `npm run og:locales` so the share images match.

What the translators asked a reviewer to check:

- **Spanish**
  - "20.000" is written with the Spanish separator; Mexico uses 20,000.
  - "Comprobador" for checker; "Verificador" is more common in Latin America.
  - "instantánea" for snapshot and "rastreador de seguidores" for follower tracker.
  - "rotación de seguimientos" for follow churn.
  - The button uses "Añadir a Chrome", which is Spain's wording; Latin America says "Agregar a Chrome".
  - "Seamos honestos:" for "Honest note:".
  - The short install button drops "para siempre".
- **Portuguese (Brazil) and Indonesian:** no specific notes. Review the whole page.
- **Hindi**
  - H1 word order puts "Twitter (X)" first.
  - Interface labels are in curly quotes.
  - "Follows you" is written as “आपको फ़ॉलो करता है”, which isn't in the glossary, so check it against X's Hindi interface.
  - "Rolling 24 hours" is phrased as "पिछले 24 घंटों के हिसाब से".
  - Baseline is "शुरुआती स्नैपशॉट", because "आधार" reads as Aadhaar.
  - Titles are shortened to fit the length limit.
  - The footer says "निर्माता:" before Unique Labs.
- **Turkish**
  - "Twitter (X)" comes first in H1s and titles.
  - "20.000" uses the Turkish separator.
  - Terms: "kontrollü hızda" (paced), "anlık görüntü" (snapshot), "premium paket" (premium tier), "takip döngüsü" (follow churn).
  - The footer says "Yayıncı:" before Unique Labs.
  - Apostrophes are straight (X'te), but the older Turkish strings in `lib/i18n.js` use ’. Pick one style.
- **Arabic**
  - «تدوير المتابعة» for follow churn; compare it with X's Arabic help center.
  - «لقطة» for snapshot can suggest a screenshot.
  - «باقة مميزة» for premium plan.
  - «ديسمبر» for December; readers in the Levant and Iraq expect «كانون الأول».
  - Some lines are worded to avoid number agreement.
  - Arabic «تويتر» isn't used anywhere. Adding it could help Arabic search.
- **Known gap in every language:** pace units come from code as "s" and "min", for example "8–20 s" and "6 min". They are standard symbols, but Turkish readers expect "sn" and "dk", and Hindi, Indonesian and Arabic readers may expect local words too. A reviewer can choose the wording; then add a units entry to each `_common.json`.
- **Not translated yet:** the analytics consent banner (`components/Analytics.jsx`) is English on every page, including the localized ones. It is a privacy notice, so translate it together with a reviewer.

### Added 2026-12-22: the extension 7.4 features

Each tool page gained a three-card section about the 7.4 features and one FAQ question, in all six languages:

- `/mass-unfollow-twitter` and `/twitter-non-followers-checker`: Suggested, mute instead of unfollowing, and keep reading.
- `/x-follower-tracker`: the weekly check-in, removing spam and bot followers, and backups.

The interface labels come from the extension's own translations in `shared/i18n/<lang>.js`. The translators asked a reviewer to check:

- **Spanish:** the titles "No todas las cuentas que no te siguen sobran" and "Empieza por las mejores candidatas…". Also "cronología" for timeline, and «te dejaron de seguir» (plural) next to the existing singular.
- **Portuguese (Brazil):** "Comece pelas contas certas ou nem deixe de seguir", "tirar o silêncio" for unmute, and "unfollow" used as a noun.
- **Hindi:** "X की एक प्राइवेट लिस्ट" (the site says "सूची" elsewhere), and the extension's "शांत हो गए हैं" for gone quiet. Both "नोटिफ़िकेशन" and "सूचनाएँ" appear in one answer, because the settings label is fixed.
- **Indonesian:** "kandidat terbaik" may read as "the best people". The extension's label "Tetap baca akun yang Anda berhenti ikuti" reads a little awkwardly; if a reviewer changes it, change `id.js` too.
- **Turkish:** "Seçilenleri sessize al" is the button's tooltip, while the visible label is "Sessize al". "gizli bir X listesi" for private list ("gizli" also means private accounts). Check that "net durumlar" reads naturally.
- **Arabic:** the settings path is written without an arrow, which doesn't flip in right-to-left text. Also check «متابعيّ» with a shadda, «سبام» and «المتابعين الوهميين», and the use of نفسها after a list of mixed gender.

## Not done, and why

### P2-2: pages for tools that shut down

The brief allows these pages only once the shutdown is confirmed from the vendor's own announcement or another reliable source. This environment could not open any of those sites: the network policy refused every request. Search results gave these leads. Open each source, confirm it, then build the page from the structure of `/alternatives/circleboom`.

| Page | What search results say | Source to open |
| --- | --- | --- |
| `/alternatives/tweepi` | A post by Amer Kawar on Tweepi's blog, dated 7 April 2023: losing free API access on 6 April 2023 made the service unviable, and pro-rated refunds followed on 14 April 2023 | https://tweepi.com/blog/ |
| `/alternatives/manageflitter` | Its own post says the service was permanently shut down (February 2022 update) after it lost its API features | https://manageflitter.com/blog/manageflitter-2021-update |
| `/alternatives/crowdfire` | Crowdfire announced it was closing, with an offline date of 15 May 2025. That is earlier than the brief's "2026" note, and it covers the whole service, not only the unfollow tool. It had dropped its Twitter features in April 2023 | https://read.crowdfireapp.com/2025/05/05/crowdfire-is-saying-goodbye/ and https://read.crowdfireapp.com/2023/04/27/an-update-on-your-crowdfire-twitter-integration/ |
| `/alternatives/unfollower-stats` | A pinned post on its X account, dated 7 April 2023, says it stopped because of Twitter API changes after almost 10 years | https://x.com/unfollowerstats and https://unfollowerstats.com/faq |

Once a page exists, wire it up:

- add it to `OG_SEGMENTS`, the sitemap, `llms.txt`, the `/alternatives` cards, and both SEO maps;
- add it to the "Tools that no longer work" table in the best-tools guide (a `TODO(owner)` marks the spot).

### P2-3: tools left out of the comparison

Only tools verified on their own pages are named. These were not, because their pages could not be opened. They are listed in a `TODO(owner)` comment in the article:

- the Chrome extensions "X (Twitter) Mass Unfollow" (`eilkgadngbcjchnpmndgafhaihmohfho`), "Mass Unfollow for X" (`lbneajgnfmdlikdjogldpfjnmmmddlnk`) and PlugMonkey's "X Unfollow Pro" (`ghpldehdhfmcolcnfekolkbhjdmdflcl`);
- the web apps Fedica, Audiense and SocialDog. Tweetbinder looked like an analytics tool, not an unfollow tool;
- the iOS app "unfollow for X aka Twitter".

### P3-4: Japanese

Nothing is published while `JA_READY` is false. To add Japanese:

1. Ship a reviewed Japanese interface in the extension, so labels, screenshots and a glossary exist.
2. Write the Japanese store listing text; it is the source for `/ja`, as the other locale homepages are.
3. Add `ja` to `LOCALES` in `lib/i18n.js` and create `content/tool-pages/ja/` from the English files.
4. Add a CJK font such as Noto Sans JP (SIL OFL) to `lib/og-fonts/` and to `scripts/render-locale-og.mjs`. Then run `npm run og:locales`.
5. Have a native speaker review it before it goes live.

### Pages below 700 words

`/changelog` has about 450 words in its main content, and `/alternatives` about 680. The changelog is a list of real releases and grows with each one. Padding either page would go against the brief's "real substance" rule.

### Facts this environment could not re-check

- **X help center.** These facts are used as you verified them on 2 December 2026 and show "checked December 2026": the follow limit of 400 per day, the ratio limits above 5,000 follows, and the automation rules. `TODO(owner)` comments ask for a quarterly re-check on `/blog/x-twitter-unfollow-limit-per-day`, `/mass-unfollow-twitter` and the script article.
- **Chrome Web Store numbers.** Taken from the brief.
- **Chrome's self-XSS console warning.** The primary source isn't linked yet; a `TODO(owner)` comment marks the spot in the script article.
- **Circleboom.** The help center facts from November 2026 are kept.

To let a future session check these, allow these hosts in the environment's network settings:

- `help.x.com`, `x.com` and `chromewebstore.google.com`;
- `tweepi.com`, `manageflitter.com`, `read.crowdfireapp.com` and `unfollowerstats.com`;
- `help.circleboom.com`, `developer.chrome.com` and `apps.apple.com`;
- the Fedica, Audiense and SocialDog sites.

## Keeping it current

- **New extension release**
  - Add it to the top of `content/changelog.json`.
  - Run `npm run store:stats -- --write`, or edit `STORE_STATS` in `lib/site.js`.
  - `seo:check` warns when `checkedAt` is over 30 days old, or when the changelog's newest version differs from `STORE_STATS.version`.
- **Localized titles or leads changed:** run `npm run og:locales`.
- **Owner inputs:** edit `lib/owner-inputs.js`. Nothing else needs to change.
- **IndexNow:** check GitHub → Actions → IndexNow after the next production deploy (see `SEO/launch-checklist.md`).

## Security

`npm audit` reports no vulnerabilities in production dependencies. It reports 1 critical in a development-only dependency of the lint toolchain: cross-spawn, command injection on Windows when spawning batch files. It never reaches the deployed site. Run `npm audit fix` when convenient.

## Owner checklist

From the brief (not done by Claude):

- [ ] **Google Search Console:** add a Domain property for unfollowx.com, submit the sitemap (55 URLs), request indexing for the top 10 URLs, then check Manual actions and the Pages report.
- [ ] **Bing Webmaster Tools:** import from Search Console and submit the sitemap.
- [ ] **GitHub:** make this repo private (Vercel keeps deploying), so public copies of the articles stop competing with the site.
- [ ] **Chrome Web Store dashboard:** set the Support URL to https://www.unfollowx.com/faq#support, review the category, and add new languages when ready.
- [ ] **Extension repo:** change the review prompt so it asks for an honest review, not a 5-star one.
- [ ] **Vercel Firewall** (and Cloudflare, if used): make sure nothing blocks or challenges AI crawlers.
- [ ] **Off-site:**
  - a Product Hunt launch and an AlternativeTo listing;
  - pitches to "best X unfollow tools" articles;
  - YouTube description and links;
  - honest answers on Reddit and Quora;
  - links from shahriarahmed.net, uniquelabs.org, growxapp.org and LinkedIn;
  - a Microsoft Edge Add-ons listing.

Added by this pass:

- [ ] **Review the branch preview, then merge `seo-geo-2026-12` into `main`.**
- [ ] **AI referrals in GA4:**
  - re-import `docs/gtm/unfollowx-ga4-container.json` into GTM (Merge, overwrite conflicts) and publish, so `ai_referral` reaches GA4;
  - register `ai_source` as a custom dimension;
  - create the "AI assistants" channel group (`docs/google-analytics-setup.md`).
- [ ] **Owner inputs:** fill the missing values in `lib/owner-inputs.js` (table above) and decide on 7.2.0.
- [ ] **Translations:** have native speakers review the six translations (list above).
- [ ] **Shutdown pages:** confirm the four P2-2 shutdowns and add the pages, or ask Claude to build them from a session that can open those sites.
- [ ] **Store stats:** run `npm run store:stats` from a machine with internet access before the next deploy.
