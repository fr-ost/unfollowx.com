import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Twitter (X) unfollow tool alternatives';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: 'Alternatives', title: 'Twitter (X) unfollow tool alternatives', subtitle: 'Free options for finding non-followers and bulk unfollowing at a safe pace, compared honestly.' });
}
