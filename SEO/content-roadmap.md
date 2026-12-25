# Content roadmap

_Last updated: 2026-12-25 (first written 2026-11-06)_

## Status of the 20 proposed topics

Each proposal was checked against search intent (see `keyword-research.md`), existing content and what the product can truthfully support.

| # | Proposed topic | Decision | URL | Status |
| --- | --- | --- | --- | --- |
| 1 | How to See Who Doesn’t Follow You Back on X | Kept existing URL, fully rewritten (3 methods, result reading, FAQ) | `/blog/how-to-see-who-doesnt-follow-you-back-on-x` | Published (1,124 words) |
| 2 | How to Find Out Who Unfollowed You on X | Kept URL, rewritten | `/blog/how-to-find-out-who-unfollowed-you-on-x` | Published (961) |
| 3 | How to Mass Unfollow on X | Kept URL, rewritten with X limits, presets, timing tables | `/blog/how-to-mass-unfollow-accounts-on-x` | Published (1,241) |
| 4 | Best Free X Unfollow Tools: What to Look For | New — vendor-neutral checklist, no competitor prices | `/blog/best-free-x-unfollow-tools-what-to-look-for` | Published (923) |
| 5 | How to Unfollow Everyone on X | New — full-reset guide (backup, staging, timing) | `/blog/how-to-unfollow-everyone-on-x` | Published (925) |
| 6 | How to Find Inactive Accounts on X | Kept URL, rewritten | `/blog/how-to-find-inactive-accounts-on-x` | Published (906) |
| 7 | How to Clean Up Your Twitter Following List | Kept URL (`a-thoughtful-guide-…`), retitled and rewritten | `/blog/a-thoughtful-guide-to-cleaning-up-your-x-following-list` | Published (933) |
| 8 | How to Export Your X Following List to CSV | Kept URL, rewritten (X archive + CSV, real column list) | `/blog/how-to-export-your-x-following-list-to-csv` | Published (778) |
| 9 | How to Whitelist Accounts Before Unfollowing | Kept URL, rewritten | `/blog/how-to-whitelist-accounts-before-unfollowing-on-x` | Published (786) |
| 10 | How to Manage Your X Following List More Efficiently | **Merged into #7** — same intent as cleanup | — | Covered |
| 11 | How to Track New and Lost Followers on X | **Retargeted existing article** (`what-an-x-follower-tracker-…`) | `/blog/what-an-x-follower-tracker-can-and-cannot-tell-you` | Published (855) |
| 12 | How to Use a Twitter Non-Followers Checker | **Became a tool landing page** (tool intent) | `/twitter-non-followers-checker` | Published |
| 13 | How to Unfollow Non-Followers on X | **Not created** — duplicates #1 + #3; covered as sections | — | Covered |
| 14 | How to Find Accounts That Don’t Follow You Back on Twitter | **Not created** — same intent as #1 | — | Covered by #1 |
| 15 | X Following vs Followers | New explainer, includes X follow limits | `/blog/x-following-vs-followers-explained` | Published (768) |
| 16 | How to Recover From an Accidental Unfollow | Kept URL, rewritten | `/blog/how-to-recover-from-an-accidental-unfollow-on-x` | Published (615) |
| 17 | How to Identify Inactive Twitter Accounts | **Not created** — same intent as #6 | — | Covered by #6 |
| 18 | How to Review Your X Following List Safely | **Not created** — overlaps #3, #7, #9 | — | Covered |
| 19 | Can You See Who Unfollowed You on Twitter? | **Not created** — answered at the top of #2 and in its FAQ | — | Covered by #2 |
| 20 | How to Manage Multiple X Accounts in Chrome | New | `/blog/how-to-manage-multiple-x-accounts-in-chrome` | Published (729) |

**Result:** 13 substantive articles (9 rewritten at their existing URLs, 4 new) instead of 20 thin ones. No existing URL was removed or renamed.

## Editorial standards (apply to every new article)

- Answer the query in the first paragraph; add a “Quick answer” callout when a tool answers it.
- Cover the non-product method too (manual, X’s own features) — the article must help people who never install the extension.
- Explain limitations honestly (X limits, what data can’t show, no guarantees).
- Verify every product claim against the extension source or changelog; verify every X claim against help.x.com and link it.
- One `[[cta]]` install box per article, placed after the main how-to — not at the top.
- End with a short “bottom line” and links to 1–2 related guides.
- Update `updatedAt` in `lib/blog.js` only for material changes.
- Avoid: “In today’s digital landscape”, “unlock the power”, “game-changing”, “revolutionize”, padded intros, keyword stuffing.

## Next candidates (validate in Search Console first)

| Candidate | Why | Pre-requisite |
| --- | --- | --- |
| ~~Mute vs unfollow vs block on X~~ | Published 2026-11-18 | `/blog/mute-vs-unfollow-vs-block-on-x` |
| ~~X follow limits explained (deep dive)~~ | Published 2026-12-02 as `/blog/x-twitter-unfollow-limit-per-day`, sourced to X’s help center without inventing an unfollow number | Re-check help.x.com each quarter |
| Twitter lists vs following | Alternative to unfollowing | Verify list features on current X |
| Localised versions of top 3 articles | Published in Turkish and Portuguese (Brazil) on 2026-12-25 | Spanish and Indonesian next, if the first six get impressions |
| Case study: cleaning up a brand account | Real experience content | Needs a real, consented example — do not fabricate |

## Added 2026-12-02 (SEO/GEO pass)

| Page | Type | Status |
| --- | --- | --- |
| `/blog/x-twitter-unfollow-limit-per-day` | New article: what X publishes about follow limits, what a limit looks like, the presets table and rolling 24-hour pacing | Published (about 1,480 words) |
| `/blog/twitter-mass-unfollow-script-vs-extension` | New article: what console scripts do, their risks, when one is fine; no runnable code | Published (about 1,320 words) |
| `/blog/best-free-x-unfollow-tools-what-to-look-for` | Rewritten as “Best X (Twitter) Unfollow Tools in 2026: Free and Paid, Compared”, with a methodology section, tools verified on their own pages, and the checklist kept | Updated |
| `/alternatives` | Hub for alternatives pages | Published |
| `/changelog` | Every release, newest first | Published; add each release |
| `/{es,pt-br,hi,id,tr,ar}/{mass-unfollow-twitter,twitter-non-followers-checker,x-follower-tracker}` | 18 translated tool pages | Published; need native review |
| Mass-unfollow, unfollow-everyone and inactive-accounts guides | Quick-answer openings naming UnfollowX Pro | Updated |

### Next candidates from this pass

| Candidate | Pre-requisite |
| --- | --- |
| ~~`/alternatives/tweepi`, `/alternatives/manageflitter`, `/alternatives/crowdfire`~~ | Published 2026-12-25 |
| `/alternatives/unfollower-stats` | Confirm the shutdown from the vendor’s own announcement (leads in `SEO/2026-12-seo-geo-implementation.md`) |
| More named tools in the best-tools guide | Check each tool’s type, free plan, connection, whitelist, pacing and last update on its own page |
| ~~Japanese pages~~ | Published 2026-12-25 with French and German. All three need native review |

### Format rules added 2026-12-02 (for every new or updated page)

- The first 40 to 60 words answer the main question and name UnfollowX Pro factually where it fits.
- Question-style H2s where natural, short paragraphs, tables for comparisons, numbered steps for how-tos.
- Link primary sources (help.x.com, each vendor’s own page) and show “checked <Month Year>” for third-party facts. If a source can’t be opened, keep the claim out and leave a `TODO(owner)` comment.
- A visible “Updated” date.
- Plain English, short sentences, no em dashes, no hype words, and always the full name “UnfollowX Pro”.

## Added 2026-12-25 (round 2)

| Page | Type | Status |
| --- | --- | --- |
| `/video` | Watch page with chapters and transcript | Published |
| `/alternatives/tweepi`, `/alternatives/manageflitter`, `/alternatives/crowdfire` | What happened to each closed tool, and what does its jobs today | Published |
| `/blog/mass-unfollow-on-x-from-phone` | New article | Published |
| Eight articles and pages with many impressions and few clicks | New titles or first answers | Updated; compare on 22 January and 19 February 2027 |
| `/{tr,pt-br}/blog/…` | Three translated guides each | Published; need native review |
| `/{ja,fr,de}` and three tool pages each | New languages | Published; need native review |

### Next steps after round 2

| When | What |
| --- | --- |
| 22 January 2027 | Fill in the first empty column in `SEO/2026-12-round-2-report.md`. Check that the pages Google had not crawled are now indexed |
| 19 February 2027 | Fill in the second column. If a rewritten page still has a CTR below 2% at position 10 or better, rewrite its title again |
| When Search Console shows impressions for `/ja`, `/fr` or `/de` | Translate the three guides into that language |

## Maintenance cadence

- **Monthly:** check GSC queries per article; fix any cannibalisation; refresh facts if X changes rules or UI.
- **Every extension release:** update feature descriptions, screenshots and the privacy policy if data handling changes; add the release to `content/changelog.json` and refresh `STORE_STATS` in `lib/site.js` (`npm run store:stats`).
- **Quarterly:** review the 5 lowest-CTR pages’ titles and descriptions.
- **Quarterly:** re-check the X help-center facts quoted on `/mass-unfollow-twitter`, the unfollow-limit article and the script article, and update their “checked” month.
