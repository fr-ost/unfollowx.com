'use client';

import { useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { VIDEO_CHAPTERS, formatTime } from '@/lib/video';

// Lightweight YouTube facade: a thumbnail and a play button. The
// youtube-nocookie.com player loads only after a click (or Enter/Space), so the
// page stays fast and no YouTube player runs until the visitor asks for it.
// The 16:9 box is sized before anything loads, so nothing shifts.
export default function VideoFacade({ id, title, location }) {
  const [start, setStart] = useState(null);
  const frameRef = useRef(null);

  const play = (seconds = 0) => {
    setStart(seconds);
    requestAnimationFrame(() => frameRef.current?.focus());
  };

  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1${start ? `&start=${start}` : ''}`;

  return (
    <div className="video-embed">
      <div className="video-frame">
        {start === null ? (
          <button
            type="button"
            className="video-facade"
            onClick={() => play(0)}
            aria-label={`Play video: ${title}`}
            data-cta="video_play"
            data-cta-location={location}
          >
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" decoding="async" />
            <span className="video-play" aria-hidden="true"><Icon name="play" /></span>
            <span className="video-badge" aria-hidden="true">3:57</span>
          </button>
        ) : (
          <iframe
            ref={frameRef}
            key={start}
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
      <div className="video-chapters">
        <p className="video-chapters-title">Chapters</p>
        <ol>
          {VIDEO_CHAPTERS.map((chapter) => (
            <li key={chapter.start}>
              <button type="button" onClick={() => play(chapter.start)} data-cta="video_chapter" data-cta-location={location}>
                <time dateTime={`PT${Math.floor(chapter.start / 60)}M${chapter.start % 60}S`}>{formatTime(chapter.start)}</time>
                <span>{chapter.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
