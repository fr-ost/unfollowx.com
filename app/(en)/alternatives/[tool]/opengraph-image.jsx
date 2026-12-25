import { closedToolSlugs, getClosedTool } from '@/lib/closed-tools';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const alt = 'What replaces an X (Twitter) unfollow tool that shut down';
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return closedToolSlugs.map((tool) => ({ tool }));
}

export default async function Image({ params }) {
  const { tool } = await params;
  const t = getClosedTool(tool);
  return renderOg({ eyebrow: `Closed ${t.closed}`, title: t.h1.join(''), subtitle: t.card });
}
