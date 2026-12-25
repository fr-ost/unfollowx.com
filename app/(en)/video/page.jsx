import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/app/styles/pages.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import VideoFacade from '@/components/VideoFacade';
import { isoDateTime } from '@/lib/dates';
import { YOUTUBE_VIDEO } from '@/lib/owner-inputs';
import { WEBSITE_ID, buildMetadata } from '@/lib/seo';
import { EXTENSION, STORE_STATS, absoluteUrl } from '@/lib/site';
import { VIDEO_ID_REF, VIDEO_TITLE, hasVideo, videoSchema, videoUrls } from '@/lib/video';
import { VIDEO_TRANSCRIPT } from '@/lib/video-transcript';

// The watch page. The only page with VideoObject and Clip markup, because
// Google indexes a video on the page where it is the main content. Other pages
// show the player (components/VideoEmbed.jsx) and link here.
const TITLE = 'Video: How to Mass Unfollow on X (Twitter) for Free';
const DESCRIPTION = 'Watch how to mass unfollow on X (Twitter) in 3 minutes 57 seconds: scan your list, review it and unfollow at a safe pace. With chapters and a full transcript.';
const UPDATED = '2026-12-25';

export const metadata = buildMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/video' });

export default function VideoPage() {
  if (!hasVideo()) notFound();
  const url = absoluteUrl('/video');
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: TITLE,
    description: DESCRIPTION,
    dateModified: isoDateTime(UPDATED),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': VIDEO_ID_REF },
    inLanguage: 'en'
  };

  return (
    <>
      <JsonLd data={[webPage, videoSchema()]} />

      <article>
        <header className="video-hero container-watch">
          <Breadcrumbs items={[{ name: 'Video', path: '/video' }]} />
          <h1>How to Mass Unfollow on <span className="gradient-text">X (Twitter) for Free</span></h1>
          <p className="lead">See a full cleanup in under four minutes: scan the list, review it, then unfollow at a safe pace.</p>
        </header>

        <div className="container-watch">
          <VideoFacade id={YOUTUBE_VIDEO.id} title={VIDEO_TITLE} location="video_page" priority />
          <p className="video-note">This video was made in November 2026. UnfollowX Pro has {EXTENSION.languages.length} interface languages now, more than the video says. Some screens look a little different today, and newer features are listed in the <Link href="/changelog">changelog</Link> (current version: {STORE_STATS.version}). You can also <a href={videoUrls().watch} target="_blank" rel="noopener">watch it on YouTube</a>.</p>
        </div>

        <section className="container-narrow lp-section prose" aria-labelledby="transcript">
          <h2 id="transcript">Full transcript</h2>
          {VIDEO_TRANSCRIPT.map((p, i) => <p key={i}>{p}</p>)}

          <h2 id="next">Try the steps yourself</h2>
          <ul>
            <li><Link href="/setup">Set up UnfollowX Pro</Link>: every step in the video, with screenshots.</li>
            <li><Link href="/mass-unfollow-twitter">Mass unfollow on Twitter (X)</Link>: what the tool can select, protect and undo.</li>
            <li><Link href="/blog/how-to-mass-unfollow-accounts-on-x">How to mass unfollow accounts on X</Link>: the written guide, with advice on pace.</li>
          </ul>
        </section>
      </article>

      <CtaBand location="video_cta" title="Ready to try it?" text="Free, with no paid plan. It runs in Chrome or Edge on a computer." secondary={{ label: 'Read the setup guide', href: '/setup' }} />
    </>
  );
}
