import Image from 'next/image';

// Real UnfollowX Pro screenshots (version 7.4.2, captured 2026-12-22) at 2×
// (device scale factor 2) from the actual extension UI using its own capture tool
// (fr-ost/UNFOLLOWX → design/store-assets.mjs) with fictional sample
// accounts. Intrinsic sizes are the 2× pixel sizes; `sizes` tells the
// browser the CSS display width so it picks a sharp variant for the
// screen's pixel density. Dimensions are always set, so nothing shifts.
export const SHOTS = {
  popup: { src: '/images/screenshots/unfollowx-pro-popup-scan-results-light-v7-4.webp', width: 760, height: 1018, alt: 'UnfollowX Pro popup after a scan: 1.8K following, 432 who don’t follow back, 1.4K mutuals, “23 people unfollowed you”, and Unfollow non-followers, Review & pick and Unfollow all buttons' },
  popupDark: { src: '/images/screenshots/unfollowx-pro-popup-scan-results-dark-v7-4.webp', width: 760, height: 1018, alt: 'UnfollowX Pro popup in dark mode showing scan results and “23 people unfollowed you · See who”' },
  run: { src: '/images/screenshots/unfollowx-pro-popup-paced-run-light-v7-4.webp', width: 760, height: 1044, alt: 'UnfollowX Pro popup during a paced run: 127 of 408 unfollowed, next account in 12 seconds, with Pause and Stop buttons' },
  followers: { src: '/images/screenshots/unfollowx-pro-dashboard-followers-unfollowed-you-v7-4.webp', width: 2720, height: 1360, alt: 'UnfollowX Pro dashboard Followers page with tabs for Unfollowed you (23), New followers (12), You don’t follow back (56) and Likely bots (8), three accounts selected' },
  inactive: { src: '/images/screenshots/unfollowx-pro-dashboard-inactive-accounts-dark-v7-4.webp', width: 2720, height: 1360, alt: 'UnfollowX Pro dashboard in dark mode: Following → Inactive tab with the last-active check, 30d+, 90d+, 180d+ and 1y+ filters, and accounts sorted by days since their last post' },
  following: { src: '/images/screenshots/unfollowx-pro-dashboard-following-review-v7-4.webp', width: 2720, height: 2000, alt: 'UnfollowX Pro dashboard Following page: Don’t follow back tab next to Suggested, quick filters, account list with followers, posts and join date, whitelist shields and a bar to save a group, keep, export, mute or unfollow the selected accounts' },
  overview: { src: '/images/screenshots/unfollowx-pro-dashboard-overview-light-v7-4.webp', width: 2720, height: 1720, alt: 'UnfollowX Pro dashboard Overview: following, followers, don’t follow back and actions today, a running unfollow run with progress, and recent activity' },
  suggested: { src: '/images/screenshots/unfollowx-pro-dashboard-suggested-light-v7-4.webp', width: 2720, height: 1360, alt: 'UnfollowX Pro dashboard Following page, Suggested tab: the accounts most worth unfollowing first, each with its reasons such as Doesn’t follow you back, Quiet for a year or more and No profile photo, three selected, and a bar to save a group, keep, export, mute or unfollow them' },
  bots: { src: '/images/screenshots/unfollowx-pro-dashboard-likely-bots-dark-v7-4.webp', width: 2720, height: 1360, alt: 'UnfollowX Pro dashboard in dark mode: Followers page, Likely bots tab (8) listing followers that look like spam or bots, each with its reasons such as No profile photo, Handle full of numbers and Joined in the last month, four selected, with Export, Remove and Follow back' },
  settingsSpeed: { src: '/images/screenshots/unfollowx-pro-settings-speed-presets-v7-4.webp', width: 2200, height: 1000, alt: 'UnfollowX Pro Settings: Safe, Balanced and Fast speed presets with minimum and maximum delay, breaks, break length and daily limit' },
  settingsKeep: { src: '/images/screenshots/unfollowx-pro-settings-keep-rules-v7-4.webp', width: 2200, height: 820, alt: 'UnfollowX Pro Settings: Keep rules for verified accounts, private accounts, a minimum follower count, recently followed accounts and keywords' }
};

export default function Screenshot({ shot, alt, caption = 'Real extension interface · sample accounts', preload = false, sizes = '(max-width: 768px) 100vw, 640px', className = '' }) {
  const s = SHOTS[shot];
  return (
    <figure className={`shot ${className}`.trim()}>
      <div className="shot-frame">
        <Image src={s.src} width={s.width} height={s.height} alt={alt || s.alt} sizes={sizes} preload={preload} quality={90} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
