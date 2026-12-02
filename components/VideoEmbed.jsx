import JsonLd from '@/components/JsonLd';
import VideoFacade from '@/components/VideoFacade';
import { YOUTUBE_VIDEO } from '@/lib/owner-inputs';
import { VIDEO_TITLE, hasVideo, videoSchema } from '@/lib/video';

// The showcase video with its VideoObject markup and visible chapter list.
// Renders nothing until YOUTUBE_VIDEO (lib/owner-inputs.js) has an id and an
// upload date, so the live site never shows an empty player.
export default function VideoEmbed({ location, heading, headingId, intro }) {
  if (!hasVideo()) return null;
  return (
    <section className="video-section" aria-labelledby={heading ? headingId : undefined}>
      <JsonLd data={videoSchema()} />
      {heading ? <h2 id={headingId}>{heading}</h2> : null}
      {intro ? <p className="video-intro">{intro}</p> : null}
      <VideoFacade id={YOUTUBE_VIDEO.id} title={VIDEO_TITLE} location={location} />
    </section>
  );
}
