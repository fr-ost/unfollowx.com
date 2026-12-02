import { ogContentType, ogSize, renderOg } from '@/lib/og';
import { latestRelease, releaseDate } from '@/lib/changelog';

export const alt = 'UnfollowX Pro changelog';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: 'Changelog', title: 'UnfollowX Pro changelog', subtitle: `Latest: version ${latestRelease.version}, ${releaseDate(latestRelease.date)}. Every release, newest first.` });
}
