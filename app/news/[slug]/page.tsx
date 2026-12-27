import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getAllArticleSlugs, getArticleBySlug } from "@/app/lib/news";
import { getBaseUrl } from "@/app/lib/site-url";
import { ArticleReader } from "./article-reader";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

const loadArticle = cache(async (slug: string) => {
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/news/${encodeURIComponent(article.slug)}`;
  const image = article.heroImageUrl || article.thumbnailImageUrl;
  const timestamp = article.date ? Date.parse(`${article.date} UTC`) : NaN;
  const datePublished = Number.isFinite(timestamp)
    ? new Date(timestamp).toISOString().slice(0, 10)
    : undefined;

  return {
    article,
    url,
    datePublished,
    imageUrl: image ? new URL(image, baseUrl).href : undefined,
  };
});

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { article, url, datePublished, imageUrl } = await loadArticle(slug);
  const images = imageUrl
    ? [{
        url: imageUrl,
        alt: article.heroImageAlt || article.thumbnailImageAlt || article.title,
      }]
    : undefined;

  return {
    title: `${article.title} | Quantum Sector`,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url,
      publishedTime: datePublished,
      images,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: article.title,
      description: article.summary,
      images,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const { article, url, datePublished, imageUrl } = await loadArticle(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    mainEntityOfPage: url,
    image: imageUrl,
    datePublished,
    publisher: { "@type": "Organization", name: "Quantum Sector" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleReader article={article} />
    </>
  );
}
