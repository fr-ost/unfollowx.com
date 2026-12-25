# SEO and GEO round 2, December 2026

Branch `seo-geo-round-2`, based on `main` at `9d84582`. Work done on 25 December 2026. Each task has its own commit, with the task ID in the message.

## Summary

- **Phone visitors (59% of clicks) can now act.** They see "Send to my computer" in place of an install button that cannot work on a phone.
- **Edge has its own install button.** Desktop Edge visitors go to the Edge Add-ons listing.
- **Pages that get impressions but few clicks were rewritten** to match what people search for: eight articles and pages have a new title, a direct first answer, or both.
- **New pages:** `/video`, three alternatives pages, a phone guide, six translated articles, and Japanese, French and German versions of the homepage and tool pages. The sitemap grew from 55 to 78 URLs.
- **Identity is confirmed.** Unique Labs and Shahriar Ahmed now use the IDs of their own websites in the structured data.
- **Checks:** lint passes, `npm run seo:check` has 0 failures, and all 78 pages pass the accessibility check in light and dark mode. Details are in [Checks](#checks).
- **Waiting on you:** the [owner checklist](#owner-checklist), and a native-speaker read of the [translations](#translations-to-review).

## Tasks

All 25 tasks are done. Notes on what was changed or left out are in [Skipped, changed or worth knowing](#skipped-changed-or-worth-knowing).

| Task | Status | What changed | Main files |
| --- | --- | --- | --- |
| P1-1 | Done | "Send to my computer" on touch-only devices, in every language. It opens the share sheet, or offers "Copy link" and "Email it to me". New `send_to_computer` event | `components/SendToComputer.jsx`, `components/InstallLink.jsx`, `components.css`, `docs/gtm/unfollowx-ga4-container.json` |
| P1-2 | Done | Edge install button in desktop Edge, an "Also on Microsoft Edge Add-ons" link, and Edge in the setup guide, Key facts, Official facts, FAQ, footer, privacy policy and `llms.txt` | `components/InstallLink.jsx`, `lib/site.js`, `lib/seo.js`, `lib/faq.js` |
| P1-3 | Done | "Is it free" and "does it work on my phone" are answered in the first paragraphs of the homepage, tool pages, translations and five articles | `app/(en)/page.jsx`, `content/tool-pages/**`, `content/articles/*` |
| P2-1 | Done | Links from page text to the pages Google has not crawled. "Who Unfollowed Me" replaces "Privacy" in the header (Privacy stays in the footer) | `components/SiteHeader.jsx`, `content/articles/*`, `lib/faq.js`, `scripts/seo-check.mjs` |
| P2-2 | Done | Real dates for every sitemap entry | `app/sitemap.js`, `lib/blog.js` |
| P3-1 | Done | Accidental follow or unfollow: new title, both cases answered first | `how-to-recover-from-an-accidental-unfollow-on-x.md` |
| P3-2 | Done | Mute vs block: new title, comparison table right after the quick answer | `mute-vs-unfollow-vs-block-on-x.md` |
| P3-3 | Done | How to unfollow: new title, and a section for profiles that show Subscribe | `how-to-unfollow-on-twitter.md` |
| P3-4 | Done | Short section on claiming an inactive username | `how-to-find-inactive-accounts-on-x.md` |
| P3-5 | Done | Who unfollowed me: new title and first paragraph | `how-to-find-out-who-unfollowed-you-on-x.md` |
| P3-6 | Done | One job each: the tool page owns "mass unfollow twitter", the article owns "how to mass unfollow" | `ToolPageViews.jsx`, `mass-unfollow-twitter.json`, `how-to-mass-unfollow-accounts-on-x.md` |
| P3-7 | Done | Circleboom alternatives: new title, direct answer, table of four extensions, corrected Circleboom facts | `app/(en)/alternatives/circleboom/`, `lib/competitors.js`, `components/ExtensionTable.jsx` |
| P3-8 | Done | Multiple accounts: new title, general answer first | `how-to-manage-multiple-x-accounts-in-chrome.md` |
| P4-1 | Done | `/alternatives/tweepi`, `/alternatives/manageflitter`, `/alternatives/crowdfire` | `lib/closed-tools.js`, `app/(en)/alternatives/[tool]/` |
| P4-2 | Done | Best tools guide compares four extensions, with what was checked and when | `best-free-x-unfollow-tools-what-to-look-for.md` |
| P4-3 | Done | New guide: Can You Mass Unfollow on X From Your Phone? | `mass-unfollow-on-x-from-phone.md` |
| P4-4 | Done | `/video` watch page with chapters and transcript. It is now the only page with VideoObject markup | `app/(en)/video/`, `lib/video.js`, `lib/video-transcript.js`, `components/VideoFacade.jsx` |
| P5-1 | Done | Turkish titles use the phrases people search for. Three guides in Turkish and Brazilian Portuguese | `content/articles/tr/`, `content/articles/pt-br/`, `components/ArticleView.jsx` |
| P5-2 | Done | Japanese, French and German: homepage and three tool pages each | `content/i18n/{ja,fr,de}.json`, `content/tool-pages/{ja,fr,de}/`, `lib/i18n.js` |
| P5-3 | Done | Consent banner in all ten languages | `components/Analytics.jsx`, `content/tool-pages/*/_frame.json` |
| P6-1 | Done | Confirmed identity for the publisher, author and product. "by Unique Labs" in the footer | `lib/owner-inputs.js`, `lib/seo.js`, `components/SiteFooter.jsx` |
| P6-2 | Done | The number of languages is always read from one place | `lib/seo.js`, `lib/faq.js`, `scripts/seo-check.mjs` |
| P6-3 | Done | Store numbers as the listing showed them on 25 December 2026 | `lib/site.js`, `scripts/update-store-stats.mjs`, `components/StoreRating.jsx` |
| P6-4 | Done | No dashes as punctuation. Homepage heading is "Mass unfollow on Twitter (X): free, safe and in bulk" | All text files, `scripts/seo-check.mjs` |
| P7 | Done | Final checks and this report. Two problems found on the way were fixed, see [Checks](#checks) | `SEO/*.md`, `lib/markdown.js`, `components/VideoFacade.jsx` |

### New titles

| Page | Before | After |
| --- | --- | --- |
| `/blog/how-to-recover-from-an-accidental-unfollow-on-x` | Accidentally Unfollowed Someone on X? Fix It | Accidentally Followed or Unfollowed on X? How to Undo It |
| `/blog/mute-vs-unfollow-vs-block-on-x` | Mute vs Unfollow vs Block on X: Differences | Mute vs Block on X (Twitter): What Each One Does |
| `/blog/how-to-unfollow-on-twitter` | How to Unfollow Someone on Twitter (X), Web, iPhone & Android | How to Unfollow on X (Twitter): Web, iPhone and Android |
| `/blog/how-to-find-out-who-unfollowed-you-on-x` | How to Find Out Who Unfollowed You on X | Who Unfollowed Me on X (Twitter)? How to Find Out |
| `/blog/how-to-manage-multiple-x-accounts-in-chrome` | How to Manage Multiple X Accounts in Chrome | How to Manage Multiple X (Twitter) Accounts on One Computer |
| `/alternatives/circleboom` | Free Circleboom Alternative for Mass Unfollow on Twitter (X) | Circleboom Alternatives for Unfollowing on X (Twitter) |
| `/tr` | UnfollowX Pro: X (Twitter) Toplu Takipten Çıkma, Ücretsiz | Twitter Takip Etmeyenler ve Toplu Takipten Çıkma |
| `/tr/twitter-non-followers-checker` | Twitter (X) Takip Etmeyenleri Ücretsiz Takipten Çık | Twitter (X) Takip Etmeyenleri Bulma ve Çıkarma: Ücretsiz |
| `/tr/x-follower-tracker` | Twitter (X) Hesabını Takipten Çıkanları Gör | Twitter Takibi Bırakanlar: Seni Kim Takipten Çıktı? |

Other titles changed only in punctuation (a dash became a colon).

## Baseline and follow-up

Search Console, 26 November to 23 December 2026. Fill in the two empty columns from the same report, using the 28 days before each date.

| Measure | Baseline | 22 January 2027 | 19 February 2027 |
| --- | --- | --- | --- |
| Clicks | 374 | | |
| Impressions | 5,850 | | |
| CTR | 6.4% | | |
| Average position | 13.2 | | |
| Clicks from generative AI features | 124 | | |
| Phone clicks | 221 | | |
| Indexed pages | 48 | | |
| Linking domains | 21 | | |

| Page | Baseline: impressions, CTR, position | 22 January 2027 | 19 February 2027 |
| --- | --- | --- | --- |
| `/blog/how-to-recover-from-an-accidental-unfollow-on-x` | 666, 1.7%, 7.0 | | |
| `/blog/how-to-find-inactive-accounts-on-x` | 391, 5.1%, 17.4 | | |
| `/blog/mute-vs-unfollow-vs-block-on-x` | 358, 0.3%, 9.1 | | |
| `/blog/how-to-unfollow-on-twitter` | 341, 0.3%, 23.6 | | |
| `/mass-unfollow-twitter` | 314, 3.8%, 15.8 | | |
| `/blog/how-to-find-out-who-unfollowed-you-on-x` | 310, 2.6%, 19.5 | | |
| `/blog/how-to-mass-unfollow-accounts-on-x` | 260, 1.9%, 31.1 | | |
| `/blog/best-free-x-unfollow-tools-what-to-look-for` | 233, 2.1%, 15.9 | | |
| `/alternatives/circleboom` | 77, 1.3%, 34.3 | | |
| `/blog/how-to-manage-multiple-x-accounts-in-chrome` | 76, 0%, 7.9 | | |

New events to watch in GA4 are `send_to_computer` (phone visitors who sent the link) and `chrome_install_click` with `store` = `chrome` or `edge`. Both need the GTM import in the owner checklist first.

## Owner checklist

- [ ] **Search Console.** After the merge, use URL Inspection and "Request indexing" for `/x-follower-tracker`, `/alternatives`, `/video`, `/blog/x-twitter-unfollow-limit-per-day`, `/alternatives/tweepi`, `/alternatives/manageflitter` and `/alternatives/crowdfire`. An attempt on 25 December failed with a Google error, so try again later.
- [ ] **Bing Webmaster Tools.** Sign in, import the site from Search Console and submit the sitemap. Bing also feeds Copilot.
- [ ] **AlternativeTo.** Add UnfollowX Pro. PlugMonkey's tool is already listed there.
- [ ] **theguidex.com.** Ask to be added to its "Best X (Twitter) Unfollow Tools" list.
- [ ] **Edge reviews.** Ask happy Edge users for an honest review. The Edge listing has none.
- [ ] **GitHub.** Make this repository private.
- [ ] **Extension prompt.** Run the separate prompt for the review wording, the Edge link and the listing text.
- [ ] **Google Tag Manager.** Import `docs/gtm/unfollowx-ga4-container.json` again (Merge, then Overwrite) and publish. In GA4, register the custom dimensions `method`, `location` and `store`. Without this, the new events are not recorded.

## Skipped, changed or worth knowing

**Please confirm**

1. **Store numbers.** On 25 December the Chrome Web Store listing showed 5.0, 95 ratings and "1K users", updated 5 December 2026. You had earlier given 4.9, 87 ratings and 1,500 users. The site now shows what the listing shows. If your dashboard has more exact numbers, change `STORE_STATS` in `lib/site.js`.
2. **Privacy policy.** The YouTube paragraph changed. It now says nothing is loaded from YouTube until play is pressed, because the preview image is stored on our site.
3. **Video title.** The site writes the video title with a colon where YouTube has a dash, because of the dash rule. Rename it on YouTube if you want both to match.
4. **Extension listing text.** The Japanese, French and German listing texts still say Edge needs "extensions from other stores". That is out of date now that there is an Edge listing. The site leaves it out.

**Different from the brief**

- The brief's name for the extension with ID `eilkgadngbcjchnpmndgafhaihmohfho` did not match its store title. The site uses the store title, "Twitter Unfollower".
- P3-4 also names X's Handle Marketplace. Without it, the answer would be wrong for people who pay for X.
- Circleboom's own help center could be opened this time, so old statements were corrected: its whitelist, X sign-in, free tier, pacing and phone app.
- "Send to my computer" shares the English homepage link in every language.

**Could not be checked, so left out or limited**

- Tweepi's website did not open. Its shutdown post is named without a link, and Fedica's article is linked as a second source.
- `help.x.com` refuses automated visits (error 403). Its facts were read through search results. The links are X's own pages, but open them once in a browser.
- The YouTube link answered with a "too many requests" page here. It worked on 22 December.
- No keyword tool was available, so local search volume for the new languages has not been checked.

**Sources beyond the brief** (closed tools): manageflitter.com, read.crowdfireapp.com, fedica.com, ilovefreesoftware.com, theamericangenius.com and pageonepower.com.

**Mistakes on the live site that were fixed on the way**

- Six localized homepages said X publishes an unfollow limit. X publishes a follow limit only.
- 44 pages pointed to a product node in the structured data that was not described on the page.
- The unfollower guide said "Following tracking is on by default". It is follower tracking.
- `npm run store:stats` read "5.0 Ratings" as 50 ratings.

**Small gaps**

- Three English links on `/mass-unfollow-twitter` are missing from its Turkish, Spanish and Portuguese versions.
- Speed preset units ("8–20 s") are in English in every language.

## Translations to review

Claude wrote these. A native speaker should read them, most visited languages first (Portuguese, Turkish, Indonesian).

| Language | What is new | Phrases to check |
| --- | --- | --- |
| All ten | "Send to my computer" texts, the Edge link, the "where it works" line, the header label for the tracker, the consent banner | |
| Spanish, Hindi, Indonesian, Arabic | The corrected FAQ answer about limits | |
| Portuguese (Brazil) | Three articles, limit FAQ answer | "Configurações e privacidade → Sua conta → Baixe um arquivo com seus dados", "Conta de spam ou de troca de follows", "escaneamento" or "varredura" |
| Turkish | Three articles, titles, headings and first paragraphs, limit FAQ answer | "Ayarlar ve gizlilik → Hesabın → Verilerinin bir arşivini indir", "takipten çıkmak" with a direct object, "takibe takip hesabı", "takip döngüsü", the mass unfollow heading |
| Japanese | Homepage and three tool pages | "片思いチェッカー", "フォロワー増減チェッカー", "フォローバックしてくれない人", "誤報を出さない増減チェッカー", "フォロー解除ツールの代替", "フォローチャーン" |
| French | Homepage and three tool pages | "unfollow en masse" or "désabonnement", "Ajouter à Chrome, gratuit", "non-abonnés", titles in the first person, "Autres outils d’unfollow", "Envoyer au PC", "follow churn", "Alt + Maj + S" |
| German | Homepage and three tool pages | "Für Chrome holen", "Wer entfolgt mir?", "Wissen", "gleitenden Zeitraum", "Momentaufnahme", "Nicht-Follower-Check" |

## Checks

Run on 25 December 2026 on a production build of the branch.

| Check | Result |
| --- | --- |
| `npm run lint` | Passes |
| `npm run seo:check` | 0 failures on 78 URLs. It also lists length suggestions for titles and descriptions, which do not fail the check |
| Accessibility (axe, WCAG 2.1 A and AA) | No serious or critical problems on all 78 pages, at 1440 px in light mode and 390 px in dark mode |
| Sideways scrolling | None on all 78 pages at six widths |
| Phone at 390 px and 320 px | The send button, share sheet, copy and email fallbacks and events work. No install button is shown. Layout shift stays under 0.02 on the 20 pages tested |
| Edge | Every install button switches to the Edge listing within 0.1 seconds of loading, at the same size (9 pages, three times each) |
| Keyboard | Tab order, focus rings, the phone menu and the send options work in English, Arabic, Japanese, German and Turkish |
| Languages | Translated menus fit the header at nine widths in all ten languages. The Arabic layout is mirrored correctly |
| Video | 45 of 45 checks pass, including chapter links and play from a given second |
| JSON-LD | 223 blocks on 78 pages, all valid. No rating or review markup |
| External links | 46 links. 30 open. 15 are X's help pages, which refuse automated visits, and one is the YouTube link (see above) |

**Lighthouse, mobile** (middle value of several runs on the same machine; scores are performance, accessibility, best practices, SEO):

| Page | `main` | Branch | Largest paint, branch |
| --- | --- | --- | --- |
| `/` (5 runs) | 99, 100, 100, 100 | 98, 100, 100, 100 | 1.2 s (same as `main`) |
| `/tr` (3 runs) | 100, 100, 100, 100 | 100, 100, 100, 100 | 1.1 s |
| `/blog/x-twitter-unfollow-limit-per-day` (3 runs) | 98, 100, 100, 100 | 100, 100, 100, 100 | 1.1 s |
| `/blog/mass-unfollow-on-x-from-phone` (3 runs) | New page | 100, 100, 100, 100 | 1.1 s |
| `/ja` (3 runs) | New page | 96, 100, 100, 100 | 1.1 s |
| `/video` (3 runs) | New page | 99, 100, 100, 100 | 2.1 s |

The one point on `/` is within the normal spread: single runs gave 95 to 100 on `main` and 95 to 98 on the branch. Script work is 2% higher. Layout shift is 0 on every page. Google Tag Manager and Clarity were blocked in these runs.

**Two problems found and fixed during these checks**

1. On phones, wide tables that scroll sideways could not be reached with the keyboard. This was already so on the live site. They can now be focused, and each has a name for screen readers.
2. `/video` needed 3.1 seconds for its largest paint, because the preview image came from YouTube. The image is now stored on our site (2.1 seconds), so no page contacts YouTube until play is pressed.

## New rules in `npm run seo:check`

The check now also fails when:

- a page has fewer than three links from the main text of other pages (header, footer and breadcrumb links no longer count);
- VideoObject markup is missing on `/video` or appears anywhere else, or a page shows the player without linking to `/video`;
- a translated guide is not in one language group with its English guide;
- structured data points to something not described on the page;
- a language count is typed by hand;
- a dash is used as punctuation.

After changing a localized title or first paragraph, run `npm run og:locales` to redraw the share images. It now accepts paths, for example `npm run og:locales -- /ja /tr/blog`.
