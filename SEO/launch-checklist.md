# Launch checklist

> **Not showing up on Google?** Start with `SEO/indexing-action-plan.md` (Search Console, Chrome Web Store official URL, GitHub repo visibility, Bing + IndexNow, owned links).

## Before deploying

- [ ] `npm ci && npm run build` succeeds (no errors).
- [ ] `npm run start` and, in another terminal, `npm run seo:check` → “All technical SEO checks passed.”
- [ ] Spot-check `/`, `/features`, `/blog`, one article, `/faq`, `/privacy` in light and dark mode, desktop and phone.
- [ ] Privacy policy “Last updated” date and extension version (`lib/site.js` → `STORE_STATS.version`) are current.
- [ ] `npm run lint` passes.
- [ ] Store facts are current: `npm run store:stats` prints the live listing values next to `STORE_STATS`; `npm run store:stats -- --write` saves them. `seo:check` warns when `STORE_STATS.checkedAt` is more than 30 days old.
- [ ] New extension release: add it to the top of `content/changelog.json` (`seo:check` warns when its newest version differs from `STORE_STATS.version`).
- [ ] Changed a localized title or lead? Run `npm run og:locales` and commit `public/og/` so the share images match.

## Vercel

- [ ] Project root = repository root, framework = Next.js, default build command.
- [ ] Domains: `www.unfollowx.com` is the **primary** domain; `unfollowx.com` redirects to it (or is attached without a redirect — the app redirects it). Never configure www → apex: the app’s apex → www redirect would loop.
- [ ] After deploy: `curl -I https://unfollowx.com/features` → `308` to `https://www.unfollowx.com/features`.
- [ ] `curl -I https://unfollowx-com.vercel.app/features` → `308` to `https://www.unfollowx.com/features`.
- [ ] `curl -I https://www.unfollowx.com/features/` → `308` to `/features`.
- [ ] `curl -I https://www.unfollowx.com/features.html` → `308` to `/features`.
- [ ] `https://www.unfollowx.com/robots.txt` and `/sitemap.xml` load.
- [ ] `https://www.unfollowx.com/opengraph-image` returns a PNG.

## Analytics (see `docs/google-analytics-setup.md`)

- [ ] On the live site, accept the banner → GA4 Realtime shows your visit; DebugView (with Tag Assistant) shows `page_view` and a `chrome_install_click` after clicking a store link.
- [ ] View source shows `gtm.js?id=GTM-M4QHPXQV`; in GTM / the Google tag screen, “Test your website” now detects the tag.
- [ ] Decline → `window['ga-disable-G-DEEP3H3Q83']` is `true` in the console and no further `collect` requests appear (DevTools → Network).
- [ ] GA4 Admin → Events → mark `chrome_install_click` as a **key event**.
- [ ] GA4 Admin → Data streams → Enhanced measurement: “Page changes based on browser history events” is **on** (the app relies on it for client-side page views).
- [x] **GTM container GTM-M4QHPXQV: import `docs/gtm/unfollowx-ga4-container.json` (Merge) and publish.** (Done 2026-11-06, confirmed working.) GA4 runs only through GTM (`GA4_DELIVERY = 'gtm'`); without this, GA4 receives nothing. Remove any older duplicate GA4 tags for G-DEEP3H3Q83.
- [ ] GA4 Admin → Data retention set to the period stated in the privacy policy (2 or 14 months).
- [ ] **AI referrals (added 2026-12-02):** re-import `docs/gtm/unfollowx-ga4-container.json` (Merge, overwrite conflicts) and publish so `ai_referral` reaches GA4; register `ai_source` as an event-scoped custom dimension; create the “AI assistants” channel group (`docs/google-analytics-setup.md` → AI assistant traffic).

## Social previews

- [ ] Paste a few URLs into the X post composer, LinkedIn Post Inspector and Facebook Sharing Debugger; confirm title, description and image.

## Google Search Console — post-launch

1. [ ] Add a **Domain property** for `unfollowx.com` (DNS TXT verification) so both hosts are covered.
2. [ ] **Sitemaps** → submit `https://www.unfollowx.com/sitemap.xml`; status should become “Success” with 55 discovered URLs (2026-12-02).
3. [ ] **URL Inspection** → inspect `/`, `/twitter-non-followers-checker`, `/x-follower-tracker` and two articles → “Request indexing”.
4. [ ] Confirm the **Google-selected canonical** equals the user-declared canonical (www, no trailing slash).
5. [ ] **Pages** report after 1–2 weeks: investigate “Duplicate without user-selected canonical”, “Crawled – currently not indexed”, “Page with redirect” (expected for legacy `.html` and apex URLs).
6. [ ] **Enhancements**: Breadcrumbs should validate; FAQ/HowTo rich results may not appear (Google restricts them) — that’s expected.
7. [ ] **Core Web Vitals** (field data needs traffic; may take 28+ days): LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 on mobile.
8. [ ] **Performance → Queries** after 4–8 weeks: check each article ranks for its intended primary keyword (`keyword-research.md`); look for two URLs competing for one query.
9. [ ] **Links** report: confirm internal links distribute to pillars (home, checker, tracker).
10. [ ] Link GSC to GA4 (GA4 Admin → Product links → Search Console) for organic landing-page reports.
11. [ ] Optional: verify in **Bing Webmaster Tools** (import from GSC) and submit the sitemap.

## IndexNow (automatic, added 2026-12-02)

`.github/workflows/indexnow.yml` runs `node scripts/indexnow.mjs` after every **successful production deploy**. It submits every URL in the live sitemap to IndexNow (Bing, Yandex, Naver, Seznam). Google does not use IndexNow.

How the trigger works:

- Vercel reports each deploy as a **commit status** named `Vercel` on the commit. On this repository it doesn't create GitHub deployments, so the first version of the workflow, which waited for a `deployment_status` event, never ran. It was fixed on 2026-12-02.
- GitHub sends a `status` event every time a commit status changes. The job runs when Vercel's status is `success` and the commit is on `main`, which Vercel deploys to production.
- Preview deploys of other branches are skipped.
- Every Vercel status change creates a run, so **skipped runs in the Actions tab are normal**.

- [ ] After the next production deploy, open **GitHub → Actions → IndexNow** and check the run says `IndexNow: submitted N URLs → HTTP 200` (or `202`).
- [ ] To submit by hand: Actions → IndexNow → **Run workflow** (`workflow_dispatch`), or run `npm run indexnow` locally.
- [ ] If no run ever does the work:
  - Check that the Vercel GitHub integration is connected, because it sets the commit statuses.
  - Check that Actions are enabled for the repository.
  - Check that the status on a `main` commit is still called `Vercel`; the workflow matches any name that starts with `Vercel`.

## Ongoing

- Monthly: GSC queries/coverage review; refresh facts if X changes its UI, rules or limits.
- Each extension release: update features, screenshots and privacy policy if data handling changes.
- Each extension release: add it to `content/changelog.json` and refresh `STORE_STATS` (`npm run store:stats -- --write`).
- Quarterly: re-check the X help-center facts (follow limit, automation rules) and update the “checked” month where they are quoted.
- After native-speaker edits to `content/tool-pages/<lang>/`: `npm run og:locales`, then `npm run seo:check`.
