// Facts about other unfollow tools: the ONE place they live. Used by
// components/ExtensionTable.jsx (Circleboom page and the [[extensions]] marker
// in the best tools guide).
//
// Rules: every fact comes from the tool's own page, never from a review or a
// list. Never print prices, ratings or user counts: they change and we make a
// competing tool. When you re-check, open each source again and update
// COMPETITORS_CHECKED.
import { STORE_STATS } from '@/lib/site';

export const COMPETITORS_CHECKED = 'December 2026';

const listing = (id) => `https://chromewebstore.google.com/detail/${id}`;

// Source: each extension's Chrome Web Store listing, opened 25 December 2026.
export const EXTENSIONS = [
  {
    name: 'UnfollowX Pro (ours)', href: '/', free: 'Everything', paid: 'No paid plan',
    protect: 'Yes, plus Keep rules', pacing: 'Random gaps, breaks and a daily limit you set', updated: STORE_STATS.updated
  },
  {
    name: 'Twitter Unfollower', href: listing('eilkgadngbcjchnpmndgafhaihmohfho'), free: '6 automatic unfollows per day', paid: '80 per day',
    protect: 'Yes', pacing: 'A 10-minute break after every 6, adjustable', updated: '2026-12-13'
  },
  {
    name: 'Unfollow Pro for X (Twitter), by PlugMonkey', href: listing('ghpldehdhfmcolcnfekolkbhjdmdflcl'), free: '10 accounts per week', paid: 'No weekly limit, CSV export',
    protect: 'Yes', pacing: 'Three speeds and automatic breaks', updated: '2026-12-23'
  },
  {
    name: 'Mass Unfollow for X', href: listing('lbneajgnfmdlikdjogldpfjnmmmddlnk'), free: '10 per day', paid: 'Unlimited',
    protect: 'Yes', pacing: 'Randomized delays', updated: '2026-03-19'
  }
];

// Source: help.circleboom.com, opened 25 December 2026 (pages updated by
// Circleboom in October 2026): plans and pricing, "What are the limitations of
// your app?", connecting your account, whitelisting, mobile app, bulk unfollow.
export const CIRCLEBOOM = {
  free: 'A free tier that previews the features for one X profile',
  paid: 'Five paid plans',
  connects: 'You create a Circleboom account and authorize it through X’s official sign-in',
  filters: 'Not following back, inactive, low-quality and spam accounts',
  protect: 'Yes, whitelisted accounts are left out of every bulk action',
  pacing: 'Up to 50 unfollows per 15 minutes and 800 per 24 hours, then it continues the next day',
  phone: 'Yes: an iPhone app, and a web app that also works on Android phones'
};
