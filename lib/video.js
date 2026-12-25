import { YOUTUBE_VIDEO } from '@/lib/owner-inputs';
import { SITE_URL } from '@/lib/site';
import { isoDateTime } from '@/lib/dates';

// The 3:57 UnfollowX Pro showcase video. Nothing renders and no VideoObject is
// emitted until the owner sets YOUTUBE_VIDEO.id and .uploadDate in
// lib/owner-inputs.js. Title, description and chapters come from the owner's
// upload kit (extension repo: design/video/YOUTUBE.md); if the published
// YouTube title differs, change VIDEO_TITLE to match it exactly.

export const VIDEO_TITLE = 'How to Mass Unfollow on X (Twitter) for Free: Unfollow Everyone Who Doesn’t Follow You Back';
export const VIDEO_DESCRIPTION = 'Learn how to mass unfollow on X (Twitter) for free. UnfollowX Pro is a free Chrome extension that shows everyone who doesn’t follow you back, who unfollowed you and which accounts have gone inactive, then unfollows the ones you choose at a safe, human pace.';
export const VIDEO_DURATION_SECONDS = 237; // 3:57
const WATCH_PAGE = `${SITE_URL}/video`;
export const VIDEO_ID_REF = `${WATCH_PAGE}#video`;

// Chapter start times in seconds, from the video's scene timings.
export const VIDEO_CHAPTERS = [
  [0, 'Who doesn’t follow you back on X?'],
  [12, 'Why unfollowing by hand is slow and risky'],
  [26, 'Meet UnfollowX Pro, a free Chrome extension'],
  [42, 'Setup: open x.com and start a scan'],
  [58, 'Scan and see who doesn’t follow you back'],
  [80, 'Mass unfollow non-followers at a safe pace'],
  [112, 'Dashboard: search, filters, groups and CSV'],
  [141, 'Inactive accounts and who unfollowed you'],
  [163, 'Whitelist, keep rules and Follow again'],
  [176, 'Settings: speed, daily limit and notifications'],
  [188, 'Overview and followers chart'],
  [200, 'Privacy, 7 languages and dark mode'],
  [216, 'All features and how to get it free']
].map(([start, label], index, all) => ({ start, end: all[index + 1]?.[0] ?? VIDEO_DURATION_SECONDS, label }));

export const hasVideo = () => Boolean(YOUTUBE_VIDEO?.id && YOUTUBE_VIDEO?.uploadDate);

export const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export const videoUrls = (id = YOUTUBE_VIDEO.id) => ({
  watch: `https://www.youtube.com/watch?v=${id}`,
  embed: `https://www.youtube-nocookie.com/embed/${id}`,
  // Our own copies, shown before play, so pages never contact YouTube on their own.
  poster: `/images/video/${id}-480.webp`,
  posterLarge: `/images/video/${id}-960.webp`,
  thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  thumbnailLarge: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
});

/** VideoObject (with chapter clips) for JSON-LD: /video only. Call when hasVideo(). */
export function videoSchema() {
  const urls = videoUrls();
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': VIDEO_ID_REF,
    name: VIDEO_TITLE,
    description: VIDEO_DESCRIPTION,
    thumbnailUrl: [urls.thumbnailLarge, urls.thumbnail],
    uploadDate: isoDateTime(YOUTUBE_VIDEO.uploadDate),
    duration: 'PT3M57S',
    embedUrl: urls.embed,
    url: WATCH_PAGE,
    inLanguage: 'en',
    hasPart: VIDEO_CHAPTERS.map((chapter) => ({
      '@type': 'Clip',
      name: chapter.label,
      startOffset: chapter.start,
      endOffset: chapter.end,
      url: `${WATCH_PAGE}?t=${chapter.start}`
    }))
  };
}
