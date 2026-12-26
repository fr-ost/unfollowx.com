// FAQ content. Answers are short paragraphs; [text](/path) becomes a link.
// The same text feeds the visible accordion and the FAQPage JSON-LD on /faq,
// so structured data always matches what visitors can read.

import { EDGE_STORE_URL, EXTENSION } from '@/lib/site';

export const faqCategories = [
  { id: 'pricing', label: 'Free & limits' },
  { id: 'start', label: 'Getting started' },
  { id: 'extension', label: 'Twitter unfollow Chrome extension' },
  { id: 'features', label: 'Features' },
  { id: 'safety', label: 'Pacing & X limits' },
  { id: 'privacy', label: 'Privacy & data' }
];

export const faqs = [
  {
    id: 'is-it-free', category: 'pricing', home: true,
    q: 'Is UnfollowX Pro completely free?',
    a: ['Yes. Every feature in UnfollowX Pro is free to use. There is no paid tier, no trial period, no credit card and no separate sign-up. You install it from the Chrome Web Store and start.']
  },
  {
    id: 'free-forever', category: 'pricing', home: true,
    q: 'Is UnfollowX Pro free forever?',
    a: ['Yes. Being free is a core promise of the product, not a launch offer. There is no premium plan to upgrade to, and features are not moved behind a paywall.']
  },
  {
    id: 'usage-quotas', category: 'pricing', home: true,
    q: 'Are there any daily usage quotas imposed by UnfollowX Pro?',
    a: [
      'No. UnfollowX Pro does not cap how many accounts you can scan, review or act on, and nothing is reserved for paying users.',
      'You will see a daily limit in Settings: that is a pacing control you own (400 actions per rolling 24 hours by default, adjustable or switchable off). X also applies its own limits to every account, whatever tool you use. See [Can X rate-limit actions?](/faq#faq-rate-limits).'
    ]
  },
  {
    id: 'subscription', category: 'pricing', home: true,
    q: 'Do I need a subscription?',
    a: ['No. There is nothing to subscribe to and nothing to cancel. UnfollowX Pro never asks for payment details.']
  },
  {
    id: 'why-free', category: 'pricing',
    q: 'Why is it free? Is there a catch?',
    a: [
      'There is no paid tier to push you towards. Inside the extension you will find an optional Donate page if you want to support development, and a link to GrowX, a separate product from the same developer. Neither is required for any feature.',
      'From version 7.4.5, the popup and the dashboard in Chrome and Edge also show one small ad each, which helps pay for the work. Nothing is ever added to x.com, and the ad network never gets your X account, lists or history. The ads have no off switch. The privacy policy explains [what the ad network receives](/privacy#extension-ads).',
      'The extension also sends anonymous statistics (basic usage, and optionally feature usage), which you can turn off. The [privacy policy](/privacy#stats) lists exactly what they contain.'
    ]
  },
  {
    id: 'password', category: 'start', home: true,
    q: 'Do I need to give UnfollowX Pro my X password?',
    a: ['No. The extension works inside the X session you are already signed in to in Chrome. It never asks for, stores or sends your X password, and it never signs in for you.']
  },
  {
    id: 'see-non-followers', category: 'start', home: true,
    q: 'How do I see who doesn’t follow me back on X?',
    a: [
      'Install UnfollowX Pro, open x.com in Chrome while signed in, click the extension icon and press “Scan my following”. The scan is read-only and usually takes about a minute. Your results show how many accounts don’t follow you back, and the dashboard lets you search, filter and review them.',
      'Step-by-step: [How to see who doesn’t follow you back on X](/blog/how-to-see-who-doesnt-follow-you-back-on-x).'
    ]
  },
  {
    id: 'see-unfollowers', category: 'start', home: true,
    q: 'How do I see who unfollowed me?',
    a: [
      'After a scan, UnfollowX Pro reads your followers and saves a snapshot. On later checks it compares the new complete list with the previous one and shows who left, who is new and who you don’t follow back.',
      'X does not provide an unfollow history, so no tool can show changes from before your first snapshot. More detail: [How to find out who unfollowed you on X](/blog/how-to-find-out-who-unfollowed-you-on-x).'
    ]
  },
  {
    id: 'chrome-extension', category: 'extension',
    q: 'Is there a free Twitter unfollow Chrome extension?',
    a: ['Yes. UnfollowX Pro is a free Chrome extension for Twitter (X) with no paid tier. It finds accounts that don’t follow you back, filters inactive accounts and unfollows the ones you choose at a measured pace. See [how mass unfollow works](/mass-unfollow-twitter).']
  },
  {
    id: 'mass-unfollow-extension', category: 'extension',
    q: 'How do I mass unfollow on Twitter with a Chrome extension?',
    a: ['Install UnfollowX Pro, open x.com in Chrome while signed in, press “Scan my following”, whitelist anyone you want to keep, select the accounts to remove and start a run. The extension unfollows them in the background with random delays, breaks and a daily limit. Full walkthrough: [mass unfollow on Twitter (X)](/mass-unfollow-twitter).']
  },
  {
    id: 'unfollow-non-followers-extension', category: 'extension',
    q: 'Can a Chrome extension unfollow non-followers on Twitter?',
    a: ['Yes. After a read-only scan, UnfollowX Pro lists everyone who doesn’t follow you back. You can review and filter that list, then press “Unfollow N non-followers” or unfollow only the accounts you select. More on the [non-followers checker](/twitter-non-followers-checker).']
  },
  {
    id: 'circleboom', category: 'extension',
    q: 'How is UnfollowX Pro different from Circleboom?',
    a: ['UnfollowX Pro is a free Chrome extension focused on managing who you follow, and it works inside your existing X session. Circleboom is a wider web-based social media tool with free and paid plans. We compare them for unfollowing on our [Circleboom alternative](/alternatives/circleboom) page.']
  },
  {
    id: 'bulk', category: 'features', home: true,
    q: 'Can I unfollow multiple accounts at once?',
    a: ['Yes. You can unfollow all non-followers in one click, select specific accounts in the dashboard, import a list of handles, or, if you really want a fresh start, unfollow everyone. Every run is paced with random delays, breaks and your daily limit, and whitelisted accounts are always skipped.']
  },
  {
    id: 'protect', category: 'features', home: true,
    q: 'Can I protect important accounts?',
    a: ['Yes. Accounts on your whitelist are never unfollowed, in any mode. Keep rules can also protect verified accounts, private accounts, accounts above a follower count, accounts matching keywords in their name or bio, and accounts you followed in the last N days. Both are checked before every unfollow, even mid-run.']
  },
  {
    id: 'x-and-twitter', category: 'start', home: true,
    q: 'Does it work on X and Twitter?',
    a: ['Yes. UnfollowX Pro works on x.com and twitter.com, on both X’s new web layout and the classic one. Because X can change its website at any time, compatibility is maintained through extension updates.']
  },
  {
    id: 'edge', category: 'start',
    q: 'Does it work in Microsoft Edge?',
    a: [`Yes. UnfollowX Pro is on [Microsoft Edge Add-ons](${EDGE_STORE_URL}) as well as the Chrome Web Store. It is the same free extension with the same features, and there is no paid plan in either store. Edge must be running on a computer, not on a phone.`]
  },
  {
    id: 'mobile', category: 'start', home: true,
    q: 'Does it work on mobile?',
    a: ['No. UnfollowX Pro runs in Chrome (116 or newer) or Microsoft Edge on a computer, and Chrome on phones and tablets does not run extensions. Use it on a Windows, macOS, Linux or ChromeOS computer; changes you make apply to your X account everywhere. More in [mass unfollowing from a phone](/blog/mass-unfollow-on-x-from-phone).']
  },
  {
    id: 'rate-limits', category: 'safety', home: true,
    q: 'Can X rate-limit actions?',
    a: [
      'Yes. X sets its own limits for every account. Its help center describes a technical limit of 400 follows per day, additional ratio-based limits once you follow 5,000 accounts, and rules against aggressive or automated following behaviour. Limits can also be reduced temporarily.',
      'UnfollowX Pro’s delays, breaks and daily limit help you work at a measured pace; if X asks it to slow down, the run rests, and if X asks you to verify your account, it stops and waits for you. No tool can guarantee X will allow every action, so start conservatively and stop if X shows a warning. More detail: [the Twitter (X) unfollow limit per day](/blog/x-twitter-unfollow-limit-per-day).'
    ]
  },
  {
    id: 'pause', category: 'safety',
    q: 'Can I pause or stop a run?',
    a: ['Yes. Pause, resume or stop from the popup or the dashboard, or press Alt + Shift + S for an emergency stop. Runs keep going in the background when you switch tabs or close the popup.']
  },
  {
    id: 'undo', category: 'features',
    q: 'Can I undo an unfollow?',
    a: ['You can re-follow. History keeps a record of every account the extension unfollowed; select one and press Follow again. Follows use the same pacing as unfollows. Re-following restores the follow, not anything else about the previous connection. Guide: [How to recover from an accidental unfollow](/blog/how-to-recover-from-an-accidental-unfollow-on-x).']
  },
  {
    id: 'data-stored', category: 'privacy', home: true,
    q: 'Where is my data stored?',
    a: ['Your scans, follower snapshots, whitelist, Keep rules, groups, settings and action history are stored in Chrome extension storage on your computer. They are not uploaded to the developer. If you use several X accounts, each account’s data is kept separately.']
  },
  {
    id: 'telemetry', category: 'privacy',
    q: 'What do the anonymous usage statistics include?',
    a: [
      'There are two switches in Dashboard → Settings → Privacy. **Anonymous usage stats** (on by default) sends a random install ID created on your device, the extension version and the browser it runs in (Chrome, Edge or Firefox), install / update / once-a-day active / uninstall events, and with the daily event one number: how many follow and unfollow actions happened in the last 24 hours. The server derives a coarse country; the IP address is not stored or passed on.',
      '**Share anonymous feature usage** (on for new installs; off until you choose if you installed before version 7.3.5) adds which screens and features are used and whether they work: only counts, ranges and fixed values. Statistics go to the developer’s server, which forwards the allowed events to Google Analytics 4.',
      'Neither ever includes your X username, handle or account, your lists, whitelist, history, group names, keywords, or anything you type. Full details: [privacy policy](/privacy#stats).'
    ]
  },
  {
    id: 'delete-data', category: 'privacy',
    q: 'How do I delete my extension data?',
    a: ['Open Dashboard → Settings and choose “Delete all extension data”, or delete a single X account’s saved data from the accounts list in Settings. Removing the extension from Chrome also removes its local storage. Deleting data never changes anything on X.']
  },
  {
    id: 'notifications', category: 'privacy',
    q: 'Does the extension send notifications?',
    a: ['Only if you turn them on. Desktop notifications are off by default; when you enable them in Settings, Chrome asks for permission. They can tell you when a run finishes, reaches the daily limit or needs you, and when people unfollow you. They are shown on your computer. Nothing is sent anywhere.']
  },
  {
    id: 'website-analytics', category: 'privacy',
    q: 'Does this website use analytics?',
    a: ['Yes. This website uses Google Analytics 4 and Google Tag Manager with Google Consent Mode, and Microsoft Clarity for heatmaps and session replays. Until you choose in the banner, no analytics cookies are set and both only receive cookieless measurements. Accept allows analytics cookies; Decline (or a Global Privacy Control signal) turns Google Analytics off and stops Clarity from loading on this site. Change your choice any time from “Analytics settings” in the footer. Details are in the [privacy policy](/privacy#website).']
  },
  {
    id: 'export', category: 'features',
    q: 'Can I export my X following list?',
    a: ['Yes. After a scan you can export the current list, a selection, follower changes or your action history as CSV. You can also import a CSV or pasted list of handles to target specific accounts. Guide: [How to export your X following list to CSV](/blog/how-to-export-your-x-following-list-to-csv).']
  },
  {
    id: 'multi-account', category: 'features',
    q: 'Can I use it with more than one X account?',
    a: ['Yes. Each X account keeps its own scan, whitelist, history, groups and daily count. Switch accounts on X and that account’s data loads automatically, never in the middle of a run. See [how to manage multiple X accounts](/blog/how-to-manage-multiple-x-accounts-in-chrome).']
  },
  {
    id: 'languages', category: 'features',
    q: 'Which languages does the extension support?',
    a: [`${EXTENSION.languages.length} languages: ${EXTENSION.languages.slice(0, -1).join(', ')} and ${EXTENSION.languages.at(-1)}. Arabic is laid out right to left. The extension follows your browser language unless you choose one in Settings.`]
  }
];

export const homeFaqs = faqs.filter((item) => item.home);

/** Strips the [text](url) and **bold** markup for structured data. */
export const plainAnswer = (paragraphs) => paragraphs.map((p) => p.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1')).join(' ');

/**
 * FAQPage JSON-LD for a list of visible questions. Pass exactly the items the
 * page renders, so the structured data always matches the visible FAQ.
 */
export const faqPageSchema = (items, url) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  ...(url ? { '@id': `${url}#faq`, url } : {}),
  mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: plainAnswer(item.a) } }))
});
