# Internal linking map

_Last updated: 2026-12-25 (first written 2026-11-06). Later sections replace earlier ones where they differ._

Principles: every page is reachable from the global header or footer; pillars link to their supporting guides and back; anchor text describes the destination and varies (no repeated exact-match anchors); every article ends with related articles and next steps.

## Global links (every page)

- **Header:** Features · How It Works (`/#how-it-works`) · How-to Guides (`/guides`) · Blog · FAQ · Privacy · Add to Chrome (store)
- **Mobile menu:** the same + Setup guide
- **Footer:** Features, How it works, Setup guide, Non-followers checker, Follower tracker, Chrome Web Store · How-to guides, Blog, FAQ, Free forever promise · Privacy policy, Contact, Telegram support, Analytics settings

## Homepage `/`

| Section | Links to |
| --- | --- |
| Hero | Store (install), `/features` |
| Free forever footnote | `/faq#faq-rate-limits` |
| Features bento + grid | `/features#<feature-id>` (17 anchors), `/features` |
| How it works | Store, `/setup` |
| Privacy | `/privacy` |
| Comparison | `/blog/best-free-x-unfollow-tools-what-to-look-for` |
| Blog preview | 4 core guides (non-followers, unfollowers, mass unfollow, inactive), `/blog` |
| FAQ | `/faq`, inline links to non-follower and unfollower guides |

## Features `/features`

Each of the 17 feature cards links to the guide that explains it:

| Feature | Guide |
| --- | --- |
| Non-followers | how-to-see-who-doesnt-follow-you-back-on-x |
| Follower changes | how-to-find-out-who-unfollowed-you-on-x |
| Inactive | how-to-find-inactive-accounts-on-x |
| Not blue, filters, groups | a-thoughtful-guide-to-cleaning-up-your-x-following-list |
| Whitelist, Keep rules | how-to-whitelist-accounts-before-unfollowing-on-x |
| CSV | how-to-export-your-x-following-list-to-csv |
| History, follow again | how-to-recover-from-an-accidental-unfollow-on-x |
| Follow back | what-an-x-follower-tracker-can-and-cannot-tell-you |
| Multiple accounts | how-to-manage-multiple-x-accounts-in-chrome |
| Pacing, run controls | how-to-mass-unfollow-accounts-on-x |

Plus “Focused tools”: `/twitter-non-followers-checker`, `/x-follower-tracker`, `/guides`.

## Landing pages

- `/twitter-non-followers-checker` → non-follower how-to, whitelist guide, mass unfollow guide, `/features`, X data archive (external).
- `/x-follower-tracker` → unfollower how-to, follower tracking explainer, following-vs-followers explainer, `/features`, X follow limits (external).

## Hubs

- `/guides`: 8 tasks → 13 guides + both tool pages + `/setup`.
- `/blog`: category anchors (`#unfollow-guides`, `#followers`, `#account-management`, `#tutorials`, `#tips`) → every article.
- `/setup` → non-follower guide, whitelist guide, unfollower guide, mass unfollow guide, `/privacy`, `/guides`.

## Article cluster links (in-body)

| Article | Links out to |
| --- | --- |
| see-who-doesnt-follow-back | checker, setup, inactive, whitelist, mass unfollow, unfollowed-you |
| find-out-who-unfollowed | tracker, setup, whitelist, tracking explainer |
| mass-unfollow | features, non-followers, inactive, unfollow-everyone, setup, whitelist, accidental unfollow |
| unfollow-everyone | cleanup, CSV export, setup, unfollowed-you |
| inactive | setup, whitelist, mass unfollow, cleanup |
| cleanup | features, whitelist, inactive, mass unfollow, accidental unfollow, following-vs-followers |
| whitelist | features, setup, accidental unfollow, mass unfollow |
| CSV export | unfollow-everyone, features, setup, privacy |
| tracking explainer | tracker, setup, privacy, unfollowed-you |
| accidental unfollow | features, whitelist |
| best free tools | privacy, mass unfollow |
| following vs followers | non-followers, inactive, unfollowed-you, cleanup |
| multiple accounts | features, CSV export |

Every article also has: breadcrumbs (Home → Blog → Article), a category link, a table of contents, 3 related articles (`related` in `lib/blog.js`, topped up from the same category), next-step links to `/setup`, `/features`, `/faq`, and install CTAs (inline, sidebar, footer).

## Orphan check

`npm run seo:check` crawls every sitemap URL and fails if an internal link returns a non-200 status. On 2026-11-06: 22 sitemap URLs, 22 distinct internal link targets, 0 broken.

## Added 2026-11-18

- **Footer (every page):** “Also available in” links to `/es`, `/pt-br`, `/hi`, `/id`, `/tr`, `/ar`.
- **Language pages:** a language switcher (English + 6) at the top, links to `/privacy` and back to the English homepage, store CTAs.
- **New article** `mute-vs-unfollow-vs-block-on-x`: linked from `/guides` (Clean up task); links out to mass unfollow, non-followers, inactive accounts, cleanup and `/features`.

## Added 2026-11-22 (on-page SEO overhaul)

Hub structure: **homepage → tool pages → posts**, and posts link back up.

- **Header nav:** “Mass Unfollow” (`/mass-unfollow-twitter`) replaces “How It Works” (still in the footer).
- **Footer “Twitter (X) tools” column (every page):** Mass unfollow on Twitter, Unfollow non-followers, See who unfollowed you, Circleboom alternative, How to unfollow on Twitter. Company column adds About.
- **Homepage:** hero secondary CTA → `/mass-unfollow-twitter`; “Mass unfollow on Twitter” section → `/mass-unfollow-twitter`, `/features`, `/twitter-non-followers-checker`, `/faq#faq-rate-limits`; rating badge → store reviews.
- **`/mass-unfollow-twitter`** → checker, setup, FAQ, best-tools post, Circleboom alternative, whitelist guide, privacy; related posts: mass-unfollow guide, how-to-unfollow, whitelist; plus unfollow-everyone, inactive, follower tracker.
- **`/twitter-non-followers-checker`** → new “Unfollow them in bulk” section → `/mass-unfollow-twitter` + mass-unfollow guide.
- **`/alternatives/circleboom`** → mass unfollow tool, checker, features, best-tools post, mass-unfollow guide, non-followers guide.
- **`/about`** → checker, tracker, mass unfollow, features, privacy.
- **Every article:** at least 2 in-body links to money pages (`/`, `/mass-unfollow-twitter`, `/twitter-non-followers-checker`) with varied anchors, plus end-of-article next steps (mass unfollow tool, non-followers checker, setup).
- **`/blog/how-to-mass-unfollow-accounts-on-x`** opens with a TIP linking the tool page (blog = guide, landing page = tool).
- **`/faq`:** new “Twitter unfollow Chrome extension” category linking the tool pages and the Circleboom page.
- `npm run seo:check` now also fails on orphan sitemap pages (no internal link pointing to them).

## Added 2026-12-02 (SEO/GEO pass)

| New page | Linked from (3+ each, checked by `npm run seo:check`) |
| --- | --- |
| `/changelog` | Footer (Product), `/about` (official facts), `/features` (focused tools), best-tools guide (“Is it maintained?”), unfollow-limit article, script-vs-extension article, `/alternatives` |
| `/alternatives` | Footer (Twitter (X) tools), `/alternatives/circleboom` (breadcrumb and related links) |
| `/blog/x-twitter-unfollow-limit-per-day` | `/mass-unfollow-twitter` (FAQ), mass-unfollow guide, `/faq` (rate-limit answer), guides hub, best-tools guide, script-vs-extension article |
| `/blog/twitter-mass-unfollow-script-vs-extension` | Unfollow-limit article, unfollow-everyone guide, best-tools guide, `/alternatives`, guides hub |

Other changes: every article ends with an author box linking `/about`; the three tool pages link `/changelog` from their Key facts table; the Circleboom page’s breadcrumb now goes Home › Alternatives › Circleboom alternative.

`seo:check` now fails when a sitemap page has fewer than three other pages linking to it, and when a page with its own share image doesn’t answer at `<path>/opengraph-image`.

### Localized tool pages (P3-2, 2026-12-02)

| Link source | Links to |
| --- | --- |
| Header, mobile menu and footer on every page of a locale (`/es`, `/es/…`) | That locale’s three tool pages (`/es/mass-unfollow-twitter`, `/es/twitter-non-followers-checker`, `/es/x-follower-tracker`) |
| Language pills under the breadcrumbs of each tool page, in all 7 versions | Every language version of the same page, English included |
| In-text links inside a translated tool page | The other two tool pages in the same language. Every other link (articles, `/faq`, `/privacy`, `/setup`) goes to the English page |
| “Guides” section of a translated tool page | The English guides, with a note that they are in English |
| Footer language row on locale pages | The English homepage, and the other locale homepages |

The English tool pages keep their existing links. Their language pills are the only new links to the localized versions, so link equity mostly flows English → locale through those pills and the locale’s own frame. `seo:check` confirms each localized page has at least three inbound links from other pages.

## Added 2026-12-25 (round 2)

`seo:check` now counts only links from the main text of other pages. Header, footer and breadcrumb links no longer count toward the minimum of three.

**Header (every page):** "Who Unfollowed Me" (`/x-follower-tracker`, or the translated page) replaces "Privacy", which stays in the footer. The footer adds the video page and "by Unique Labs".

| Page | Pages that link to it from their text |
| --- | --- |
| `/x-follower-tracker` | 19, among them the homepage, `/guides`, the unfollower guide (first screen) and the how-to-unfollow guide |
| `/blog/x-twitter-unfollow-limit-per-day` | 19, among them the homepage, the FAQ, the mass unfollow tool page in every language and the mass unfollow guide |
| `/alternatives` | 10, among them the homepage, `/mass-unfollow-twitter`, the best tools guide and every alternatives page |
| `/blog/twitter-mass-unfollow-script-vs-extension` | 10 |
| `/blog/x-following-vs-followers-explained` | 20 |
| `/changelog` | 37 |
| `/video` (new) | `/`, `/setup`, `/mass-unfollow-twitter` (below the player on each) |
| `/alternatives/tweepi`, `/alternatives/manageflitter`, `/alternatives/crowdfire` (new) | `/alternatives`, the best tools guide, and the two other closed-tool pages |
| `/blog/mass-unfollow-on-x-from-phone` (new) | 8, among them the homepage, the guides hub, the FAQ, the mass unfollow guide and the how-to-unfollow guide |
| `/{tr,pt-br}/blog/<slug>` (new, 3 each) | 8 each: the locale homepage and tool pages, the two sister articles, and the language links on the other versions |
| `/{ja,fr,de}` and their tool pages (new) | 8 to 10 each: the pages of the same language, and the language links on every other version |

Links inside a translated page go to the translated version of the target when there is one. Otherwise they go to the English page.

Pages with the fewest links from text are `/video` (3), `/guides` (4), `/blog/how-to-manage-multiple-x-accounts-in-chrome` (4), the three closed-tool pages (4) and `/blog/mute-vs-unfollow-vs-block-on-x` (5). Link to them first when a new article fits.
