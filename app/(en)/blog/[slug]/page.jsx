import { notFound } from 'next/navigation';
import ArticleView from '@/components/ArticleView';
import { articleAlternates, articleSlugs, getArticle } from '@/lib/blog';
import { buildMetadata } from '@/lib/seo';
import { DEVELOPER } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.seoTitle,
    absoluteTitle: Boolean(article.seoTitleAbsolute),
    description: article.description,
    path: `/blog/${article.slug}`,
    languages: articleAlternates(article.slug),
    type: 'article',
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

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
