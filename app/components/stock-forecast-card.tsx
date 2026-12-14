"use client";

import { useEffect, useState } from "react";
import { calculateStockWeather } from "../lib/stock-forecast";
import styles from "./stock-forecast-card.module.css";

type StockForecastCardProps = {
  cmfSpread: number | null;
  mfVelocity: number | null;
  dataThrough: string | null;
};

export function StockForecastCard({
  cmfSpread,
  mfVelocity,
  dataThrough,
}: StockForecastCardProps) {
  const [isVelocityHelpOpen, setIsVelocityHelpOpen] = useState(false);

  useEffect(() => {
    if (!isVelocityHelpOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsVelocityHelpOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVelocityHelpOpen]);

  const snapshot = cmfSpread !== null && mfVelocity !== null
    ? calculateStockWeather(cmfSpread, mfVelocity)
    : { weather: "cloudy", headline: "Insufficient money-flow data" } as const;
  const WeatherIcon = { sunny: SunnyIcon, rainy: RainyIcon, cloudy: CloudyIcon }[snapshot.weather];

  return (
    <section className={styles.card} aria-label="Money Flow Snapshot">
      <div className={styles.header}>
        <span className={`${styles.iconWrap} ${styles[snapshot.weather]}`}>
          <WeatherIcon className={styles.icon} />
        </span>
        <div className={styles.titleBlock}>
          <p className={styles.tag}>Money Flow Snapshot</p>
          <p className={styles.title}>{snapshot.headline}</p>
          {dataThrough ? (
            <p className={styles.tag}>
              Daily data through <time dateTime={dataThrough}>{dataThrough}</time>
            </p>
          ) : null}
        </div>
      </div>
      <p className={styles.disclaimer}>
        This experimental indicator summarizes recent buying and selling pressure
        using historical price and volume data. For educational use only. It
        does not predict future prices or provide a trade recommendation.
      </p>
      <div className={styles.velocityWrap}>
        <span className={styles.velocityBadge}>
          Change in money-flow indicator {mfVelocity === null ? "N/A" : `${toSigned(mfVelocity, 1)}%`}
        </span>
        <button
          type="button"
          className={styles.helpIconButton}
          onClick={() => setIsVelocityHelpOpen(true)}
          aria-label="Explain change in money-flow indicator"
        >
          ?
        </button>
      </div>

      {isVelocityHelpOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Change in money-flow indicator explanation"
          className={styles.helpOverlay}
          onClick={() => setIsVelocityHelpOpen(false)}
        >
          <div
            className={styles.helpDialog}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.helpHeader}>
              <h3 className={styles.helpTitle}>Change in money-flow indicator</h3>
              <button
                type="button"
                className={styles.helpCloseButton}
                onClick={() => setIsVelocityHelpOpen(false)}
              >
                Close
              </button>
            </div>

            <p className={styles.helpText}>
              We compare Chaikin Money Flow over the latest 14 trading days
              with a 14-day window that ended five trading days earlier.
            </p>
            <p className={styles.helpText}>
              Positive values indicate strengthening money flow and negative
              values indicate weakening money flow. A small earlier reading
              can produce a large percentage change in the indicator.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function toSigned(value: number, decimals: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(decimals)}`;
}

type IconProps = {
  className?: string;
};

function SunnyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="4.5" fill="currentColor" opacity="0.9" />
      <path
        d="M12 2.5v2.7M12 18.8v2.7M2.5 12h2.7M18.8 12h2.7M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M16.8 7.2l1.9-1.9M5.3 18.7l1.9-1.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloudyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M7.6 18.5h8.8c2.6 0 4.6-1.8 4.6-4.2 0-2.2-1.8-4.1-4.2-4.2-.7-2.3-2.8-3.8-5.4-3.8-3.1 0-5.6 2.3-5.8 5.2-2 0-3.6 1.6-3.6 3.5s1.6 3.5 3.6 3.5h2z"
        fill="currentColor"
        opacity="0.92"
      />
    </svg>
  );
}

function RainyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M7.6 14.6h8.8c2.6 0 4.6-1.8 4.6-4.2 0-2.2-1.8-4.1-4.2-4.2-.7-2.3-2.8-3.8-5.4-3.8-3.1 0-5.6 2.3-5.8 5.2-2 0-3.6 1.6-3.6 3.5s1.6 3.5 3.6 3.5h2z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M8.2 17.6l-1.3 3M12.2 17.6l-1.3 3M16.2 17.6l-1.3 3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
