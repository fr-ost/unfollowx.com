// Facts only the site owner can provide. Everything here is empty by default,
// and every feature that depends on a value renders nothing while it is empty.
// Never fill these with guesses: each value must come from the owner.
// (SEO/GEO brief, Dec 2026, section 4.)

// Showcase video on YouTube (3:57 long). Needs both the video ID (the part
// after v= in the URL) and the upload date (YYYY-MM-DD) before the player and
// the watch page /video work. The player also shows on /, /setup and
// /mass-unfollow-twitter; the VideoObject markup is on /video only.
// From the owner on 2026-12-22: https://youtu.be/WU-xQ6n5P-w, public since
// Nov 6, 2026. uploadDate may be a day (YYYY-MM-DD, written to the markup as
// the start of that day in UTC) or a full ISO date-time with a timezone if
// the exact publish time is known. Title, description and chapters come from the upload kit
// (lib/video.js); keep them in step with the video on YouTube. A new id also
// needs its preview image: public/images/video/<id>-480.webp and <id>-960.webp.
export const YOUTUBE_VIDEO = { id: 'WU-xQ6n5P-w', uploadDate: '2026-11-06' };

// Website of Unique Labs, the publisher. Confirmed by the owner on 2026-12-25.
export const PUBLISHER_URL = 'https://www.uniquelabs.org';

// Official UnfollowX Pro pages besides the Chrome listing and Telegram. They
// become Organization sameAs links. From the owner on 2026-12-25.
export const PRODUCT_PROFILES = [
  'https://microsoftedge.microsoft.com/addons/detail/unfollowx-pro-%E2%80%93-free-un/icecikdoceikcpchfljkfdmekflndgme',
  'https://www.uniquelabs.org/products/unfollowx-pro'
];

// Shahriar Ahmed's public profiles. They become Person sameAs links. From the
// owner on 2026-12-25.
export const AUTHOR_PROFILES = [
  'https://www.linkedin.com/in/shahriar-bmb/',
  'https://x.com/0x_nation',
  'https://github.com/fr-ost',
  'https://orcid.org/0009-0005-3432-7559',
  'https://scholar.google.com/citations?user=Z7z7L_kAAAAJ'
];

// Real Chrome Web Store reviews, exactly as shown on the store (do not fix
// spelling). Pasted by the owner on 2026-12-02 without the reviewer's name,
// date or star rating; add them here when known (name: string,
// date: 'YYYY-MM-DD', rating: 1-5). Missing fields are simply not shown.
// Shown on / and /mass-unfollow-twitter with no Review or AggregateRating markup.
export const REVIEWS = [
  { name: null, date: null, rating: null, text: 'Excellent app with a full suite of tools. And at thh emoment it\'s 100% free of charge. I highly reccomend this valuable, time-saving tool.' },
  { name: null, date: null, rating: null, text: 'This is an incredible tool and my experience on it has been seamless so far' },
  { name: null, date: null, rating: null, text: 'nice tool save lots of clicking' },
  { name: null, date: null, rating: null, text: 'SO POWERFUL AND EASY TO USE!' },
  { name: null, date: null, rating: null, text: 'this is just easy mode on' }
  // Held back: this review names "growxapp" (a different product), which would
  // confuse readers and AI tools about which app it describes. Uncomment to show it.
  // { name: null, date: null, rating: null, text: 'I was profoundly shocked to find this app. I have been stuck for months not able to add a single follow on X unless I would tediously find every person that I was following who wasn\'t following me back. I could do it, but as I said, it was very time consuming and tedious. So, I just learned to live with the problem until I found growxapp. It followed all the rules quietly without my monitoring it and viola! I got rid of 2600 dead weight. I can follow others again. Great app!' }
];

// The extension ships a reviewed Japanese interface, and the owner approved
// Japanese, French and German pages on 25 December 2026 (lib/i18n.js).
export const JA_READY = true;
