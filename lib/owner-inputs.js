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
// (lib/video.js); keep them in step with the video on YouTube.
export const YOUTUBE_VIDEO = { id: 'WU-xQ6n5P-w', uploadDate: '2026-11-06' };

// Website of Unique Labs, the publisher. Not confirmed yet (the extension's
// README links https://www.uniquelabs.org): set it once the owner confirms.
export const PUBLISHER_URL = null;

// Official UnfollowX Pro profiles (X, YouTube, GitHub, Product Hunt,
// AlternativeTo). Full URLs. They become Organization sameAs links.
export const PRODUCT_PROFILES = [];

// Shahriar Ahmed's public profiles (LinkedIn, X, GitHub). Full URLs. They
// become Person sameAs links. Not confirmed yet (the extension's README links
// https://x.com/0x_nation and https://github.com/fr-ost).
export const AUTHOR_PROFILES = [];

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

// Set to true only when the extension ships a reviewed Japanese interface.
// The extension has had a Japanese interface since 7.4.0 (with French and
// German); this stays false until the owner confirms it has been reviewed
// and wants Japanese pages on the site.
export const JA_READY = false;
