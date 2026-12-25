import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'Circleboom alternatives for unfollowing on X (Twitter)';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: 'Compared', title: 'Circleboom alternatives for unfollowing on X (Twitter)', subtitle: 'Four browser extensions side by side, and when Circleboom is the better choice.' });
}
