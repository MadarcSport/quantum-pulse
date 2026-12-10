import Image from "next/image";
import Link from "next/link";
import { getAllArticles } from "@/app/lib/news";
import { HeroSection3 } from "../components/hero-section-3";
import paginationStyles from "../stocks/stocks-page-client.module.css";
import styles from "./page.module.css";

const ARTICLES_PER_PAGE = 6;

type NewsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

function pageHref(page: number) {
  return page === 1 ? "/news#articles" : `/news?page=${page}#articles`;
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const [articles, { page }] = await Promise.all([
    getAllArticles(),
    searchParams,
  ]);
  const totalPages = Math.max(
    1,
    Math.ceil(articles.length / ARTICLES_PER_PAGE),
  );
  const requestedPage =
    typeof page === "string" && /^\d+$/.test(page) ? Number(page) : 1;
  const currentPage = Math.min(totalPages, Math.max(1, requestedPage));
  const start = (currentPage - 1) * ARTICLES_PER_PAGE;
  const visibleArticles = articles.slice(start, start + ARTICLES_PER_PAGE);

  return (
    <main className={styles.pageRoot}>
      <section className={styles.pageShell}>
        <HeroSection3
          title="Quantum News"
          description="Latest news and articles about quantum computing markets, companies, and technology."
        />

        <header className={styles.pageHeader}>
          <div className={styles.bannerWrap}>
            <Image
              // src="https://res.cloudinary.com/db7i9febj/image/upload/v1781586843/topBannerFrame01_oj9vu2.png"
              src="https://res.cloudinary.com/db7i9febj/image/upload/v1784003902/TNtopBannerNew_StandardPulse_hxapun.png"
              alt="Quantum industry news banner"
              fill
              sizes="50vw"
              // sizes="100vw"
              preload
              className={styles.bannerImage}
              unoptimized
            />
          </div>
          <p className={styles.kicker}>Quantum Industry News</p>
          <h1 className={styles.heading}>Latest News In Quantum Computing</h1>
          <p className={styles.description}>
            Browse articles pages generated from markdown files. Try it.
          </p>
        </header>

        <div id="articles" className={styles.newsGrid}>
          {visibleArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className={styles.cardLink}
            >
              <article className={styles.card}>
                <div className={styles.thumbnailWrap}>
                  {article.thumbnailImageUrl || article.heroImageUrl ? (
                    <Image
                      src={
                        article.thumbnailImageUrl ?? article.heroImageUrl ?? ""
                      }
                      alt={
                        article.thumbnailImageAlt ??
                        article.heroImageAlt ??
                        `${article.title} thumbnail`
                      }
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      className={styles.thumbnailImage}
                      unoptimized
                    />
                  ) : (
                    <div className={styles.thumbnailFallback}>
                      {article.title}
                    </div>
                  )}
                </div>

                <div className={styles.cardHeader}>
                  <p className={styles.cardDate}>{article.date || "Undated"}</p>
                  <h2 className={styles.cardTitle}>{article.title}</h2>
                </div>

                <p className={styles.cardIntro}>{article.summary}</p>

                <p className={styles.cardCta}>Read article</p>
              </article>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className={paginationStyles.pagination} aria-label="News pages">
            <p className={paginationStyles.paginationSummary}>
              Showing {start + 1}-{start + visibleArticles.length} of{" "}
              {articles.length} articles
            </p>
            <div
              className={`${paginationStyles.paginationControls} ${styles.paginationLinks}`}
            >
              {currentPage > 1 && (
                <Link
                  href={pageHref(currentPage - 1)}
                  className={paginationStyles.paginationArrow}
                  aria-label="Go to previous news page"
                >
                  ←
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1;
                const isCurrent = pageNumber === currentPage;
                return (
                  <Link
                    key={pageNumber}
                    href={pageHref(pageNumber)}
                    className={`${paginationStyles.paginationPage} ${isCurrent ? paginationStyles.paginationPageActive : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                    aria-label={`Go to news page ${pageNumber}`}
                  >
                    {pageNumber}
                  </Link>
                );
              })}
              {currentPage < totalPages && (
                <Link
                  href={pageHref(currentPage + 1)}
                  className={paginationStyles.paginationArrow}
                  aria-label="Go to next news page"
                >
                  →
                </Link>
              )}
            </div>
          </nav>
        )}

        <p className={styles.disclaimer}>For informational purposes only.</p>
      </section>
    </main>
  );
}
