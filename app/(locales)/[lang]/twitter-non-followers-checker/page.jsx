import { notFound } from 'next/navigation';
import { CheckerView } from '@/components/tool-pages/ToolPageViews';
import { getToolPage, hasToolPages, toolLocales, toolPageMetadata } from '@/lib/tool-pages';

// /{locale}/twitter-non-followers-checker: the translated page (content/tool-pages/<locale>/twitter-non-followers-checker.json),
// built only for locales that have a translation. Same markup and facts as
// the English page; hreflang links the whole cluster.
export const dynamicParams = false;

export function generateStaticParams() {
  return toolLocales().map((l) => ({ lang: l.slug }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return hasToolPages(lang) ? toolPageMetadata('twitter-non-followers-checker', lang) : {};
}

export default async function Page({ params }) {
  const { lang } = await params;
  if (!hasToolPages(lang)) notFound();
  return <CheckerView {...getToolPage('twitter-non-followers-checker', lang)} />;
}
