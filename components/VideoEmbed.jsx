import Link from 'next/link';
import VideoFacade from '@/components/VideoFacade';
import { YOUTUBE_VIDEO } from '@/lib/owner-inputs';
import { VIDEO_TITLE, hasVideo } from '@/lib/video';

// The showcase video inside another page (/, /setup, /mass-unfollow-twitter).
// No VideoObject markup here: that belongs to the watch page, /video, only.
// Renders nothing until YOUTUBE_VIDEO (lib/owner-inputs.js) has an id and an
// upload date, so the live site never shows an empty player.
export default function VideoEmbed({ location, intro }) {
  if (!hasVideo()) return null;
  return (
    <section className="video-section">
      {intro ? <p className="video-intro">{intro}</p> : null}
      <VideoFacade id={YOUTUBE_VIDEO.id} title={VIDEO_TITLE} location={location} />
      <p className="video-more"><Link href="/video">Open the video page with the full transcript</Link></p>
    </section>
  );
}
