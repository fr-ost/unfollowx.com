# Keyword research — UnfollowX Pro

_Last updated: 2026-12-25 (first written 2026-11-06). The newest targets are in [Round 2](#round-2-2026-12-25); where they differ from the tables above, Round 2 counts._

## Method and evidence

- **No paid keyword tool was available** for this project, so this document contains **no search-volume, keyword-difficulty or traffic numbers**. Priorities are editorial judgements, labelled with a confidence level.
- **Search intent** was assessed from live Google-style web searches run on 2026-11-06 for each seed cluster: which page types rank (how-to articles, tool landing pages, Chrome Web Store listings, vendor blogs), and what those pages answer.
- **Product facts** come from the extension source (`fr-ost/UNFOLLOWX`, v7.3.4: README, CHANGELOG, `STORE_LISTING.md`, `shared/config.js`, `shared/telemetry.js`, `dashboard.js`).
- **X platform facts** (follow limits, archive, multiple accounts) come from X Help Center pages as surfaced in search results. The help.x.com pages themselves could not be fetched from the build environment (network policy), so quotes were taken from search snippets; re-verify before quoting verbatim.

### What the SERPs showed (2026-11-06)

| Query family | What ranks | Implication |
| --- | --- | --- |
| how to see who doesn’t follow you back on X | Vendor blogs (Circleboom, Unfollr, Postory, SuperX) with 2–3 methods: manual “Follows you” check, third-party tool | Informational how-to with a tool CTA. Must answer the manual method too. |
| how to see who unfollowed you on Twitter/X | Vendor blogs + Chrome/Firefox extension listings; all state X has no unfollow notification; snapshot comparison is the only method | Informational + tool intent. Honesty about “no history before first snapshot” differentiates. |
| free X/Twitter mass unfollow tool | Chrome Web Store listings, Product Hunt, comparison blogs; many “free” tools have caps (e.g. 10/day free) or trials | Commercial/transactional. Homepage + “what to look for” guide. Free-forever positioning is a real differentiator. |
| unfollow everyone on X | Console scripts (GitHub), extensions, vendor guides | Informational/transactional. Safety + backup angle is under-served. |
| export X following list CSV | Extensions with free-tier caps, scraping services; X archive rarely explained well | Informational. Two-method guide (archive + CSV) fills a gap. |
| find inactive accounts on X | Vendor blogs (Fedica, Circleboom, TweetEraser) | Informational. Explaining what “inactive” can’t measure is a differentiator. |

Confidence legend: **High** = intent clearly visible in SERPs and product fully supports it. **Medium** = intent visible, product partially or indirectly relevant. **Low** = speculative or thin.

## Primary keyword per page (no cannibalisation)

Each indexable URL owns **one** primary intent. Secondary keywords support the same intent.

| URL | Primary keyword | Secondary keywords | Intent | Content type | Audience | Priority | Confidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | free X unfollow tool | free Twitter unfollow tool, X unfollow tool, unlimited Twitter unfollow tool, X unfollower extension, Twitter unfollow Chrome extension | Commercial / transactional | Product landing page | Anyone cleaning up an X following list | P0 | High |
| `/features` | Twitter following list manager | X unfollow extension features, whitelist before unfollowing, Twitter unfollow history | Commercial investigation | Feature hub | Evaluators comparing tools | P1 | Medium |
| `/twitter-non-followers-checker` | Twitter non-followers checker | free X non-followers checker, find non-followers on X, who doesn’t follow me back on Twitter (tool) | Transactional (tool) | Tool landing page | People wanting a tool, not a tutorial | P0 | High |
| `/x-follower-tracker` | X follower tracker | Twitter unfollower tracker, see lost followers on X, track Twitter followers | Transactional (tool) | Tool landing page | People who want ongoing tracking | P0 | High |
| `/setup` | how to use UnfollowX Pro | UnfollowX Pro setup, install Chrome extension for X | Navigational | Setup guide | New users | P1 | High |
| `/guides` | X following management guides | how-to X unfollow guides | Navigational / hub | Task hub | Visitors browsing by task | P2 | Medium |
| `/faq` | UnfollowX Pro FAQ | is UnfollowX Pro free, does X rate limit unfollows | Navigational / informational | FAQ | Evaluators, users | P1 | High |
| `/blog/how-to-see-who-doesnt-follow-you-back-on-x` | how to see who doesn’t follow you back on X | who doesn’t follow me back on Twitter, find accounts that don’t follow you back on Twitter, Follows you label | Informational | How-to (3 methods) | Casual and power users | P0 | High |
| `/blog/how-to-find-out-who-unfollowed-you-on-x` | how to see who unfollowed you on X | can you see who unfollowed you on Twitter, who unfollowed me on Twitter | Informational | How-to | Curious users | P0 | High |
| `/blog/what-an-x-follower-tracker-can-and-cannot-tell-you` | track new and lost followers on X | how follower trackers work, lost followers X | Informational (explainer) | Explainer | Users reading tracker results | P1 | Medium |
| `/blog/how-to-mass-unfollow-accounts-on-x` | how to mass unfollow on X | Twitter mass unfollow, bulk unfollow X safely, X unfollow limit | Informational → transactional | Step-by-step guide | Bulk cleaners | P0 | High |
| `/blog/how-to-unfollow-everyone-on-x` | how to unfollow everyone on X | unfollow all Twitter, reset X following list | Informational | Guide | Account resetters, brand handovers | P1 | High |
| `/blog/how-to-find-inactive-accounts-on-x` | find inactive accounts on X | find inactive Twitter accounts, remove inactive accounts on X, identify inactive Twitter accounts | Informational | Guide | Cleaners | P1 | High |
| `/blog/a-thoughtful-guide-to-cleaning-up-your-x-following-list` | clean up Twitter following list | clean up X following, manage X following list efficiently | Informational | Process guide | Everyone | P1 | Medium |
| `/blog/how-to-whitelist-accounts-before-unfollowing-on-x` | whitelist before unfollowing | protect accounts when mass unfollowing, keep list | Informational | Tutorial | Bulk cleaners | P2 | Medium |
| `/blog/how-to-export-your-x-following-list-to-csv` | export X following list to CSV | Twitter following list exporter, download following list X | Informational | Tutorial (2 methods) | Analysts, brand teams | P1 | High |
| `/blog/how-to-recover-from-an-accidental-unfollow-on-x` | accidentally unfollowed someone on X | refollow after unfollow, undo unfollow Twitter | Informational | Short how-to | Anyone | P2 | Medium |
| `/blog/best-free-x-unfollow-tools-what-to-look-for` | best free X unfollow tools | free Twitter unfollow tool comparison, safe unfollow tool | Commercial investigation | Checklist guide | Evaluators | P1 | Medium |
| `/blog/x-following-vs-followers-explained` | X following vs followers | difference between following and followers on Twitter, X follow limit, follow ratio | Informational | Explainer | Beginners | P2 | Medium |
| `/blog/how-to-manage-multiple-x-accounts-in-chrome` | manage multiple X accounts in Chrome | multiple Twitter accounts Chrome, X account switcher | Informational | Guide | Social managers | P2 | Medium |

### Deliberate cannibalisation decisions

- **“X follower tracker”** belongs to `/x-follower-tracker` (tool intent). The older article at `/blog/what-an-x-follower-tracker-can-and-cannot-tell-you` was retitled to target the informational query “track new and lost followers on X” and links to the tool page. Its URL was kept to preserve existing links.
- **“Non-followers checker”** (tool) vs **“how to see who doesn’t follow you back”** (how-to): separate pages, cross-linked.
- **“Mass unfollow”** vs **“unfollow everyone”**: selective bulk cleanup vs full reset are different intents with different risks.
- **“Unfollow non-followers”** (proposed topic 13) and **“find accounts that don’t follow you back on Twitter”** (topic 14) were **not** given separate pages — they duplicate the non-follower how-to and the mass-unfollow guide. They are covered as sections.
- **`/free-x-unfollow-tool`**, **`/twitter-following-list-manager`** and **`/how-to-mass-unfollow-on-x`** landing pages were **not created**: they would duplicate the homepage, `/features` and the existing mass-unfollow article respectively (doorway-page risk).

## Cluster map

| Cluster | Pillar | Supporting pages |
| --- | --- | --- |
| A — X unfollow tools | `/` | `/features`, `/blog/best-free-x-unfollow-tools-what-to-look-for`, `/blog/how-to-mass-unfollow-accounts-on-x` |
| B — Non-followers | `/twitter-non-followers-checker` | `/blog/how-to-see-who-doesnt-follow-you-back-on-x`, `/blog/x-following-vs-followers-explained` |
| C — Follower tracking | `/x-follower-tracker` | `/blog/how-to-find-out-who-unfollowed-you-on-x`, `/blog/what-an-x-follower-tracker-can-and-cannot-tell-you` |
| D — Following cleanup | `/blog/a-thoughtful-guide-to-cleaning-up-your-x-following-list` | mass unfollow, unfollow everyone, inactive accounts, whitelist, accidental unfollow |
| E — Product features | `/features` | CSV export, whitelist, multiple accounts, setup |

## Related topics and future keyword ideas (unvalidated)

These surfaced in SERPs or the product but need validation before writing:

- “X unfollow limit per day” — partially answered in the mass-unfollow guide and FAQ; a dedicated page risks thin content unless X publishes clearer numbers.
- “Twitter follow ratio” — covered in the following-vs-followers explainer.
- “Ghost followers on X” / “fake followers check” — the extension tracks *your following*, not follower quality; **do not target** unless the product adds it.
- “Mute vs unfollow on X” — reasonable future explainer (no product feature needed).
- “Twitter lists vs following” — future explainer.
- Localised content (es, pt-BR, hi, id, tr, ar) — the extension ships in 7 languages; the website is English-only. A future opportunity with hreflang.

## Re-validation plan

After launch, replace judgement with data:

1. Google Search Console → Performance → Queries, filtered per page, after 4–8 weeks.
2. Check for two URLs ranking for the same query (cannibalisation) and merge or re-scope.
3. Use a keyword tool (e.g. Google Keyword Planner) for relative volume before writing new articles.

## Localized pages (added 2026-11-18)

Each language page targets the store listing’s own phrasing — the terms the developer chose for that market — with no search-volume claims:

| URL | Primary phrase (from the official title) |
| --- | --- |
| `/es` | dejar de seguir en masa en X (Twitter) |
| `/pt-br` | unfollow em massa no X (Twitter) |
| `/hi` | X (Twitter) के लिए मुफ़्त मास अनफ़ॉलो |
| `/id` | unfollow massal di X (Twitter) |
| `/tr` | X (Twitter) toplu takipten çıkma |
| `/ar` | إلغاء المتابعة الجماعي على X (تويتر) |

New English article: `/blog/mute-vs-unfollow-vs-block-on-x` — primary “mute vs unfollow on X”, secondary “mute vs block twitter”, “remove follower without blocking”. Informational; distinct from every existing page.

## Re-targeting (2026-11-22)

After an external audit showed no page-1 rankings for the “Twitter” variants, primary targets were moved to the phrasing people search with (“Twitter (X)”, “mass unfollow”, “bulk unfollow”):

| URL | Primary keyword | Notes |
| --- | --- | --- |
| `/` | mass unfollow twitter | title, H1, first 100 words, H2, alt text, 150–250-word keyword section |
| `/mass-unfollow-twitter` (new) | mass unfollow on twitter (x) / bulk unfollow twitter | the tool landing page; the blog guide is the how-to |
| `/twitter-non-followers-checker` | unfollow non followers twitter | was “twitter non-followers checker” |
| `/x-follower-tracker` | see who unfollowed you on twitter | |
| `/blog/how-to-unfollow-on-twitter` (new) | how to unfollow someone on twitter | single-account intent; links to the tool for bulk |
| `/blog/how-to-unfollow-everyone-on-x` | unfollow everyone on twitter at once | URL kept |
| `/blog/best-free-x-unfollow-tools-what-to-look-for` | best mass unfollow tools twitter | URL kept; now a comparison |
| `/alternatives/circleboom` (new) | circleboom alternative | competitor facts marked TODO in code |

Cannibalisation guard: the homepage owns the head term, `/mass-unfollow-twitter` the tool-intent long form, and `/blog/how-to-mass-unfollow-accounts-on-x` the “how to” intent; each links to the others with different anchors.

## SEO/GEO pass (2026-12-02)

| URL | Primary keyword | Secondary | Intent | Notes |
| --- | --- | --- | --- | --- |
| `/blog/x-twitter-unfollow-limit-per-day` (new) | twitter unfollow limit per day | x follow limit; how many people can I unfollow a day on twitter | Informational | See the note below |
| `/blog/twitter-mass-unfollow-script-vs-extension` (new) | twitter mass unfollow script | unfollow script twitter console; is it safe to use an unfollow script | Informational / commercial investigation | No runnable code on the page |
| `/blog/best-free-x-unfollow-tools-what-to-look-for` | best x (twitter) unfollow tools | best mass unfollow tool twitter; free vs paid unfollow tools | Commercial investigation | URL kept; now grouped by type with a methodology section. Only tools verified on their own pages are named |
| `/alternatives` (new) | twitter unfollow tool alternatives | unfollow app alternative; alternative to [tool] for unfollowing | Commercial investigation | Hub; links the Circleboom page and the comparison guides |
| `/changelog` (new) | unfollowx pro changelog | unfollowx pro update; latest version | Navigational | Freshness and maintenance signal for people and AI tools |

**Why the unfollow-limit page exists now.** The 2026-11-06 plan advised against a dedicated “X unfollow limit per day” page because it risked being thin unless X published clearer numbers. Two things changed: the question is one of the most common follow-ups in AI assistants and search for this topic, and the page can now give real, sourced substance without inventing a number: what X publishes (a follow limit, not an unfollow limit), what a limit looks like and what to do about it, the presets table generated from `EXTENSION.presets`, how a rolling 24-hour limit works, and a worked pacing example. It links to the mass-unfollow guide and tool page instead of competing with them: the guide owns “how to mass unfollow”, the tool page owns the tool intent, and this page owns the limits question.

**Not created (P2-2):** `/alternatives/tweepi`, `/alternatives/manageflitter`, `/alternatives/crowdfire` and `/alternatives/unfollower-stats`. Each needs the shutdown confirmed from the vendor’s own announcement, and none of those pages could be opened from the build environment on 2026-12-02 (network policy). Leads and source URLs are in `SEO/2026-12-seo-geo-implementation.md`. Note: search results indicate Crowdfire shut down as a whole on 2025-05-15, not only its unfollow tool in 2026.

### Localized tool pages (2026-12-02)

Each localized page targets the same intent as its English page:

- `/mass-unfollow-twitter`: "mass unfollow on twitter (x)" or "bulk unfollow twitter";
- `/twitter-non-followers-checker`: "unfollow non followers twitter";
- `/x-follower-tracker`: "see who unfollowed you on twitter".

These are the re-targeted keywords from 2026-11-22 (see above).

The phrases below are the translated titles, written by the translators to match how people search in each language. Local search volume has **not** been checked, because no keyword tool was available. Check them in Search Console (Performance → filter by page) once the pages are indexed, and adjust after native review. The English page stays the `x-default` for each cluster.

| URL | Language | Title phrase (brand removed) |
| --- | --- | --- |
| `/es/mass-unfollow-twitter` | Spanish | Dejar de seguir en masa en Twitter (X), gratis |
| `/es/twitter-non-followers-checker` | Spanish | Dejar de seguir a quien no te sigue en Twitter (X) |
| `/es/x-follower-tracker` | Spanish | Mira quién te dejó de seguir en Twitter (X) |
| `/pt-br/mass-unfollow-twitter` | Portuguese (Brazil) | Unfollow em massa no Twitter (X), grátis |
| `/pt-br/twitter-non-followers-checker` | Portuguese (Brazil) | Deixe de seguir quem não segue você no Twitter (X) |
| `/pt-br/x-follower-tracker` | Portuguese (Brazil) | Veja quem deixou de seguir você no Twitter (X) |
| `/hi/mass-unfollow-twitter` | Hindi | Twitter (X) पर मास अनफ़ॉलो: मुफ़्त बल्क अनफ़ॉलो |
| `/hi/twitter-non-followers-checker` | Hindi | Twitter (X) पर नॉन-फ़ॉलोअर्स अनफ़ॉलो: मुफ़्त चेकर |
| `/hi/x-follower-tracker` | Hindi | Twitter (X) पर देखें किसने आपको अनफ़ॉलो किया |
| `/id/mass-unfollow-twitter` | Indonesian | Unfollow Massal di Twitter (X), Gratis |
| `/id/twitter-non-followers-checker` | Indonesian | Unfollow yang Tidak Mengikuti Balik di Twitter (X) |
| `/id/x-follower-tracker` | Indonesian | Lihat Siapa yang Unfollow Anda di Twitter (X) |
| `/tr/mass-unfollow-twitter` | Turkish | Twitter (X) Toplu Takipten Çıkma – Ücretsiz |
| `/tr/twitter-non-followers-checker` | Turkish | Twitter (X) Takip Etmeyenleri Ücretsiz Takipten Çık |
| `/tr/x-follower-tracker` | Turkish | Twitter (X) Hesabını Takipten Çıkanları Gör |
| `/ar/mass-unfollow-twitter` | Arabic | إلغاء المتابعة الجماعي في Twitter (X) مجانًا |
| `/ar/twitter-non-followers-checker` | Arabic | إلغاء متابعة من لا يتابعونك على Twitter (X) مجانًا |
| `/ar/x-follower-tracker` | Arabic | اعرف من ألغى متابعتك على Twitter (X) |

## Round 2 (2026-12-25)

The changes to existing pages are based on Search Console data for the first time (26 November to 23 December 2026; the baseline table is in `SEO/2026-12-round-2-report.md`). The keywords of the new pages are editorial choices, still to be checked there. Main keywords for new and changed pages:

| URL | Primary keyword | Secondary | Intent | Notes |
| --- | --- | --- | --- | --- |
| `/mass-unfollow-twitter` | mass unfollow twitter | twitter mass unfollow, bulk unfollow twitter, twitter unfollow tool | Transactional | The tool. Links once to the guide |
| `/blog/how-to-mass-unfollow-accounts-on-x` | how to mass unfollow on x | how to bulk unfollow on twitter | How-to | The steps. Links to the tool in its first lines |
| `/blog/how-to-recover-from-an-accidental-unfollow-on-x` | accidentally followed someone on twitter | accidentally unfollowed someone on x | Informational | Now covers both cases |
| `/blog/mute-vs-unfollow-vs-block-on-x` | mute vs block twitter | what does mute do on x | Informational | Unfollow is the second part |
| `/blog/how-to-unfollow-on-twitter` | how to unfollow on x | how to unfollow someone on twitter | How-to | Single accounts, with a section for profiles that show Subscribe |
| `/blog/how-to-find-out-who-unfollowed-you-on-x` | who unfollowed me on x | who unfollowed me on twitter | Informational | `/x-follower-tracker` keeps the tool intent |
| `/blog/how-to-find-inactive-accounts-on-x` | find inactive accounts on x | claim an inactive twitter username | Informational | One short section on usernames |
| `/blog/how-to-manage-multiple-x-accounts-in-chrome` | manage multiple x accounts | multiple twitter accounts on one computer | Informational | General answer first, then Chrome profiles |
| `/alternatives/circleboom` | circleboom alternatives | circleboom alternative for unfollowing | Commercial investigation | Was the singular form |
| `/alternatives/tweepi` (new) | tweepi alternative | what happened to tweepi | Commercial investigation | |
| `/alternatives/manageflitter` (new) | manageflitter alternative | what happened to manageflitter | Commercial investigation | |
| `/alternatives/crowdfire` (new) | crowdfire alternative | justunfollow alternative | Commercial investigation | For unfollowing only |
| `/blog/mass-unfollow-on-x-from-phone` (new) | mass unfollow on x from phone | can you mass unfollow on iphone or android | Informational | Search Console shows people ask AI chat whether it works on a phone |
| `/video` (new) | how to mass unfollow on x video | unfollowx pro video | Informational | Watch page. The only page with video markup |

`/alternatives/tweepi`, `/alternatives/manageflitter` and `/alternatives/crowdfire` were held back on 2026-12-02. They exist now because each shutdown has a source.

### Languages

The Turkish titles use the phrases people search for: "takip etmeyenler", "takibi bırakanlar" and "toplu takipten çıkma". The other phrases below are the translated titles. Local search volume has **not** been checked.

| URL | Language | Title phrase (brand removed) |
| --- | --- | --- |
| `/tr` | Turkish | Twitter Takip Etmeyenler ve Toplu Takipten Çıkma |
| `/tr/twitter-non-followers-checker` | Turkish | Twitter (X) Takip Etmeyenleri Bulma ve Çıkarma: Ücretsiz |
| `/tr/x-follower-tracker` | Turkish | Twitter Takibi Bırakanlar: Seni Kim Takipten Çıktı? |
| `/tr/blog/how-to-see-who-doesnt-follow-you-back-on-x` | Turkish | Twitter (X) Takip Etmeyenleri Bulma: 3 Yöntem |
| `/tr/blog/how-to-find-out-who-unfollowed-you-on-x` | Turkish | Twitter (X) Takibi Bırakanlar: Beni Kim Takipten Çıktı? |
| `/tr/blog/how-to-mass-unfollow-accounts-on-x` | Turkish | Twitter (X) Toplu Takipten Çıkma: Güvenle Nasıl Yapılır? |
| `/pt-br/blog/how-to-see-who-doesnt-follow-you-back-on-x` | Portuguese (Brazil) | Como ver quem não me segue de volta no X (Twitter) |
| `/pt-br/blog/how-to-find-out-who-unfollowed-you-on-x` | Portuguese (Brazil) | Quem deixou de me seguir no X (Twitter)? Como descobrir |
| `/pt-br/blog/how-to-mass-unfollow-accounts-on-x` | Portuguese (Brazil) | Como dar unfollow em massa no Twitter (X) com segurança |
| `/ja` | Japanese | X（Twitter）の一括フォロー解除を無料で |
| `/ja/mass-unfollow-twitter` | Japanese | Twitter（X）の一括フォロー解除を無料で |
| `/ja/twitter-non-followers-checker` | Japanese | Twitter（X）でフォロバしてくれない人を確認・一括解除（無料） |
| `/ja/x-follower-tracker` | Japanese | Twitter（X）で自分をフォロー解除した人を確認 |
| `/fr` | French | unfollow en masse sur X (Twitter), gratuit |
| `/fr/mass-unfollow-twitter` | French | Unfollow en masse sur Twitter (X), gratuit |
| `/fr/twitter-non-followers-checker` | French | Qui ne me suit pas en retour sur Twitter (X) ? |
| `/fr/x-follower-tracker` | French | Qui s’est désabonné de moi sur Twitter (X) ? |
| `/de` | German | Massen-Entfolgen auf X (Twitter), kostenlos |
| `/de/mass-unfollow-twitter` | German | Massen-Entfolgen auf Twitter (X), kostenlos |
| `/de/twitter-non-followers-checker` | German | Nicht-Followern auf Twitter (X) entfolgen |
| `/de/x-follower-tracker` | German | Sehen, wer dir auf Twitter (X) entfolgt ist |
