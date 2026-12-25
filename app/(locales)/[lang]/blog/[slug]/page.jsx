import { notFound } from 'next/navigation';
import ArticleView from '@/components/ArticleView';
import { articleAlternates, articlePath, getLocalArticle, localArticleSlugs } from '@/lib/blog';
import { LOCALES, getLocale } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { DEVELOPER } from '@/lib/site';
import { localeCard } from '@/lib/tool-pages';

// Translated guides: /tr/blog/<slug>, /pt-br/blog/<slug>… Only guides with a
// file in content/articles/<locale>/ exist here; anything else is a 404.
export const dynamicParams = false;

// Full { lang, slug } pairs: a list per parent locale would be empty for the
// locales without translated guides, and Next then prerenders none of them.
export function generateStaticParams() {
  return LOCALES.flatMap((l) => localArticleSlugs(l.slug).map((slug) => ({ lang: l.slug, slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const article = getLocalArticle(lang, slug);
  if (!article) return {};
  return buildMetadata({
    title: article.seoTitle,
    absoluteTitle: true,
    description: article.description,
    path: articlePath(slug, lang),
    type: 'article',
    locale: getLocale(lang).ogLocale,
    languages: articleAlternates(slug),
    image: localeCard(lang, slug),
    extra: {
      authors: [{ name: DEVELOPER.name, url: DEVELOPER.url }],
      openGraph: {
        publishedTime: `${article.publishedAt}T00:00:00.000Z`,
        modifiedTime: `${article.updatedAt}T00:00:00.000Z`,
        authors: [DEVELOPER.url],
        section: article.categoryName
      }
    }
  });
}

export default async function LocalArticlePage({ params }) {
  const { lang, slug } = await params;
  const article = getLocalArticle(lang, slug);
  if (!article) notFound();
  return <ArticleView article={article} lang={lang} />;
}
