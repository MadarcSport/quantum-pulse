import styles from "../components/stock-snapshot-section.module.css";

export function StockSkeleton({ name = "stocks" }: { name?: string }) {
  return (
    <section className={styles.sectionCard} aria-busy="true" aria-label={`Loading ${name}`}>
      <span>Loading {name}...</span>
      <div className={styles.statsGrid} aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className={styles.statItem}
            style={{ height: 64, background: "rgba(148, 163, 184, 0.12)" }}
          />
        ))}
      </div>
    </section>
  );
}
