import { notFound } from 'next/navigation';
import { TrackerView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, hasToolPages, toolLocales, toolPageMetadata } from '@/lib/tool-pages';

// /{locale}/x-follower-tracker: the translated page (content/tool-pages/<locale>/x-follower-tracker.json),
// built only for locales that have a translation. Same markup and facts as
// the English page; hreflang links the whole cluster.
export const dynamicParams = false;

export function generateStaticParams() {
  return toolLocales().map((l) => ({ lang: l.slug }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return hasToolPages(lang) ? toolPageMetadata('x-follower-tracker', lang) : {};
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!hasToolPages(lang)) notFound();
  return <TrackerView {...getToolPage('x-follower-tracker', lang)} />;
}
