"use client";

import { Suspense, use, useEffect, useState, useTransition } from "react";
import { StockSkeleton } from "./stock-skeleton";
import { StockSnapshotSection } from "../components/stock-snapshot-section";
import {
  ImmersiveExplorer,
  matchesIndustrySelection,
} from "../immersive/immersive-explorer";
import type { IndustrySelection } from "../immersive/immersive-explorer";
import styles from "./stocks-page-client.module.css";

import type { StockCmfMetrics, StockQuote } from "../lib/stock-quote";

import type { StockConfig } from "../lib/stocks-config";

type Snapshot = {
  quote: StockQuote | null;
  avgVolume7d: number | null;
  avgVolume90d: number | null;
  cmfMetrics: StockCmfMetrics;
  metrics: {
    dayChangePct: number | null;
    volumeDeltaPct: number | null;
    cmfDelta: number | null;
    mfVelocity: number | null;
  };
};

type StocksPageStock = StockConfig & {
  originalIndex: number;
  snapshot: Promise<Snapshot>;
};

function StockCard({ stock }: { stock: StocksPageStock }) {
  const snapshot = use(stock.snapshot);
  return (
    <StockSnapshotSection
      title={stock.symbol}
      stockName={stock.name}
      logoUrl={stock.logoUrl}
      quote={snapshot.quote}
      avgVolume7d={snapshot.avgVolume7d}
      avgVolume90d={snapshot.avgVolume90d}
      cmfMetrics={snapshot.cmfMetrics}
      showChart={stock.showChart}
    />
  );
}

type FilterKey = "dayChangePct" | "volumeDeltaPct" | "cmfDelta" | "mfVelocity";

type FilterOption = {
  key: FilterKey;
  label: string;
};

const FILTER_OPTIONS: FilterOption[] = [
  { key: "dayChangePct", label: "% Change" },
  { key: "volumeDeltaPct", label: "Volume 7d vs 90d Avg" },
  { key: "cmfDelta", label: "CMF (7d) vs 90d Avg" },
  { key: "mfVelocity", label: "MF Velocity" },
];

const STOCKS_PER_PAGE = 10;

function compareNullableDesc(a: number | null, b: number | null): number {
  if (a === null && b === null) {
    return 0;
  }

  if (a === null) {
    return 1;
  }

  if (b === null) {
    return -1;
  }

  return b - a;
}

export function StocksPageClient({ stocks }: { stocks: StocksPageStock[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [industrySelection, setIndustrySelection] = useState<IndustrySelection>({
    categoryId: "",
    modality: "",
  });

  const [sorting, startSorting] = useTransition();
  const sortedStocks = stocks.filter((stock) =>
    matchesIndustrySelection(stock.symbol, industrySelection),
  );
  // Only a global ranking needs to wait for every matching symbol.
  if (activeFilter !== null) {
    const values = new Map<string, number | null>();
    for (const stock of sortedStocks) {
      values.set(stock.symbol, use(stock.snapshot).metrics[activeFilter]);
    }
    sortedStocks.sort((left, right) => {
      const metricOrder = compareNullableDesc(
        values.get(left.symbol) ?? null,
        values.get(right.symbol) ?? null,
      );

      if (metricOrder !== 0) {
        return metricOrder;
      }

      return left.originalIndex - right.originalIndex;
    });
  }

  const activeLabel = FILTER_OPTIONS.find(
    (option) => option.key === activeFilter,
  )?.label;

  const totalPages = Math.max(
    1,
    Math.ceil(sortedStocks.length / STOCKS_PER_PAGE),
  );
  const paginatedStocks = sortedStocks.slice(
    (currentPage - 1) * STOCKS_PER_PAGE,
    currentPage * STOCKS_PER_PAGE,
  );
  const pageStart =
    sortedStocks.length === 0 ? 0 : (currentPage - 1) * STOCKS_PER_PAGE + 1;
  const pageEnd = Math.min(currentPage * STOCKS_PER_PAGE, sortedStocks.length);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (!isFilterOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterOpen]);

  return (
    <section style={{ display: "grid", gap: 8 }}>
      <section className={styles.industrySection} aria-label="Industry sector filter">
        <ImmersiveExplorer
          selection={industrySelection}
          onSelectionChange={(selection) => {
            setIndustrySelection(selection);
            setCurrentPage(1);
          }}
          stocks={stocks}
          showStockList={false}
        />
      </section>
      <section className={styles.filterCard} aria-label="Stock filters">
        <div className={styles.filterHeader}>
          <div className={styles.filterHeadlineRow}>
            <button
              type="button"
              className={styles.openFilterButton}
              onClick={() => setIsFilterOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isFilterOpen}
            >
              Filter
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className={styles.filterButtonIcon}
              >
                <path
                  d="M4 7h5m6 0h5M9 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM4 17h9m6 0h1m-5 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className={styles.filterState}>
            {sorting ? "Sorting..." : activeLabel ? `Sorted by ${activeLabel}` : "Default order"}
          </div>
        </div>
      </section>

      {isFilterOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Stock filters"
          className={styles.filterOverlay}
          onClick={() => setIsFilterOpen(false)}
        >
          <div
            className={styles.filterModal}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.filterModalHeader}>
              <h2 className={styles.filterTitle}>Choose a sort metric</h2>

              <button
                type="button"
                className={styles.modalCloseButton}
                onClick={() => setIsFilterOpen(false)}
              >
                Close
              </button>
            </div>

            <p className={styles.filterDescription}>
              Sort the stock cards by any of these metrics.
            </p>

            <div className={styles.filterButtonRow}>
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  className={`${styles.filterButton} ${activeFilter === option.key ? styles.filterButtonActive : ""}`}
                  aria-pressed={activeFilter === option.key}
                  onClick={() => {
                    startSorting(() => setActiveFilter(option.key));
                    setCurrentPage(1);
                    setIsFilterOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ))}

              <button
                type="button"
                className={styles.clearButton}
                onClick={() => {
                  setActiveFilter(null);
                  setCurrentPage(1);
                  setIsFilterOpen(false);
                }}
                disabled={activeFilter === null}
              >
                Clear filter
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div style={{ display: "grid", gap: 28 }}>
        {sortedStocks.length === 0 && (
          <p className={styles.emptyState} role="status">
            No stocks match this industry selection. Choose another sector or
            select All segments.
          </p>
        )}
        {paginatedStocks.map((stock) => (
          <Suspense key={stock.symbol} fallback={<StockSkeleton name={stock.name} />}>
            <StockCard stock={stock} />
          </Suspense>
        ))}
      </div>

      {totalPages > 1 ? (
        <nav className={styles.pagination} aria-label="Stock pages">
          <p className={styles.paginationSummary}>
            Showing {pageStart}-{pageEnd} of {sortedStocks.length} stocks
          </p>

          <div className={styles.paginationControls}>
            <button
              type="button"
              className={styles.paginationArrow}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              aria-label="Go to previous stock page"
            >
              ←
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  className={`${styles.paginationPage} ${currentPage === page ? styles.paginationPageActive : ""}`}
                  onClick={() => setCurrentPage(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                  aria-label={`Go to stock page ${page}`}
                >
                  {page}
                </button>
              ),
            )}

            <button
              type="button"
              className={styles.paginationArrow}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              disabled={currentPage === totalPages}
              aria-label="Go to next stock page"
            >
              →
            </button>
          </div>
        </nav>
      ) : null}
    </section>
  );
}
