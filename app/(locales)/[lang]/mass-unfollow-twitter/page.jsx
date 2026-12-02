import { notFound } from 'next/navigation';
import { MassUnfollowView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, hasToolPages, toolLocales, toolPageMetadata } from '@/lib/tool-pages';

// /{locale}/mass-unfollow-twitter: the translated page (content/tool-pages/<locale>/mass-unfollow-twitter.json),
// built only for locales that have a translation. Same markup and facts as
// the English page; hreflang links the whole cluster.
export const dynamicParams = false;

export function generateStaticParams() {
  return toolLocales().map((l) => ({ lang: l.slug }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return hasToolPages(lang) ? toolPageMetadata('mass-unfollow-twitter', lang) : {};
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!hasToolPages(lang)) notFound();
  return <MassUnfollowView {...getToolPage('mass-unfollow-twitter', lang)} />;
}
