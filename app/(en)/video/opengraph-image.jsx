import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Video: how to mass unfollow on X (Twitter) with UnfollowX Pro';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: 'Video · 3:57', title: 'How to mass unfollow on X (Twitter)', subtitle: 'From the first scan to a paced bulk unfollow. With chapters and a full transcript.' });
}
