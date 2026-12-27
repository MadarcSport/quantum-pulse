"use client";

import { useEffect, useId, useRef, useState } from "react";
import { segmentPulse, type PulseRows } from "../lib/segment-pulse";
import styles from "./immersive.module.css";

type Pulse = NonNullable<ReturnType<typeof segmentPulse>>;

function PulseHelp() {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  return (
    <>
      <button type="button" className={styles.help} aria-label="Explain Segment Pulse"
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>?</button>
      <dialog ref={dialog} aria-labelledby={title} className={styles.guide}
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.close();
        }}>
        <div className={styles.heading}>
          <h3 id={title}>Reading Segment Pulse</h3>
          <form method="dialog"><button>Close</button></form>
        </div>
        <p>Choose a segment or QPU technology to see the matching stocks. All
          segments counts each stock once, even if it belongs to several industries.</p>
        <h4>What does the typical stock look like?</h4>
        <p>We use the median: the middle value after sorting, or the average
          of the two middle values. Each stock has equal weight. For example,
          changes of +5%, +10% and +200% give a median of +10%.</p>
        <h4>Relative volume: is trading unusually active?</h4>
        <p>For each stock, divide its 7-session average volume by its 90-session
          average, subtract 1 and multiply by 100. A rise from 2 million to
          3 million shares per session gives +50%. Higher activity alone does
          not tell you whether buyers or sellers are stronger.</p>
        <h4>Chaikin Money Flow (CMF): who has the upper hand?</h4>
        <p>Over 7 trading sessions, CMF weights each close by volume and its
          position in the daily range: +1 at the high, 0 halfway and -1 at the
          low. Positive CMF suggests buying pressure; negative suggests selling
          pressure. It does not measure dollars moving in or out.</p>
        <h4>Money flow velocity: is pressure changing?</h4>
        <p>Compare 14-session CMF with its value 5 sessions earlier. Divide the
          difference by the larger of 0.01 and the absolute earlier value, then
          multiply by 100. A move from -0.20 to -0.10 gives +50%: selling pressure
          eased, but CMF is still negative. Changes near zero can look large.</p>
        <h4>CMF breadth: how widespread is buying pressure?</h4>
        <p>If 9 of 12 stocks with valid CMF are above zero, breadth is 75%.
          Zero counts toward the total but not as positive. Compare 3 of 4 with
          30 of 40: both are 75%, but one stock matters more in the smaller group.</p>
        <h4>Dates, coverage and the chart</h4>
        <p>Cards use the latest trading date in your selection. Counts show
          how many selected stocks reported each metric. Missing values are
          excluded, not set to zero. A dash means no reading.</p>
        <p>Each dot shows the median 7-session CMF on a reporting date in the
          last 90 calendar days. The dashed line marks zero. Gaps mean no
          readings. Coverage can change, so the trend may reflect different
          stocks reporting as well as changes in pressure.</p>
      </dialog>
    </>
  );
}

function Trend({ history }: { history: Pulse["history"] }) {
  if (!history.length) return <p>No CMF history available.</p>;
  const scale = Math.max(0.01, ...history.map(({ value }) => Math.abs(value)));
  const first = Date.parse(history[0].day);
  const last = Date.parse(history[history.length - 1].day);
  return (
    <figure className={styles.trend}>
      <figcaption>Median CMF · last 90 days</figcaption>
      <svg viewBox="0 0 260 72" role="img" aria-label={`CMF on ${history.length} reporting dates, scale plus or minus ${scale.toFixed(3)}`}>
        <path d="M0 36H260" stroke="#8294ac" strokeDasharray="4 4" />
        {history.map(({ day, value, count }) => (
          <circle key={day} cx={first === last ? 130 : 4 + 252 * (Date.parse(day) - first) / (last - first)}
            cy={36 - 32 * value / scale} r="2.3" fill={value < 0 ? "#fda4af" : "#67e8f9"}>
            <title>{day}: {value.toFixed(3)} ({count} reporting)</title>
          </circle>
        ))}
      </svg>
      <div className={styles.heading}>
        <span>{history[0].day}</span>
        {history.length > 1 && <span>{history.at(-1)?.day}</span>}
      </div>
    </figure>
  );
}

function Readings({ pulse, total }: { pulse: Pulse; total: number }) {
  function signed(value: number | null, digits = 1) {
    if (value === null) return "—";
    return `${value > 0 ? "+" : ""}${value.toFixed(digits)}${digits === 1 ? "%" : ""}`;
  }
  const metrics = [
    { label: "Relative volume", value: signed(pulse.volume), count: pulse.volumeCount, period: "7D vs 90D" },
    { label: "Median CMF", value: signed(pulse.cmf, 3), count: pulse.cmfCount, period: "7D" },
    { label: "MF velocity", value: signed(pulse.velocity), count: pulse.velocityCount, period: "5D change" },
    { label: "CMF breadth", value: pulse.breadth === null ? "—" : `${pulse.breadth.toFixed(1)}%`, count: pulse.cmfCount, period: `${pulse.positive} positive` },
  ];
  return (
    <>
      <small>As of {pulse.date}</small>
      <dl className={styles.metrics}>
        {metrics.map(({ label, value, count, period }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <strong>{value}</strong>
              {period}<br />{count}/{total} reporting
            </dd>
          </div>
        ))}
      </dl>
      <Trend history={pulse.history} />
    </>
  );
}

export function SegmentPulse({ symbols }: { symbols: string[] }) {
  const [rows, setRows] = useState<PulseRows | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/stocks/segment-pulse", {
      signal: controller.signal,
      cache: process.env.NODE_ENV === "development" ? "no-store" : "default",
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Market history request failed: ${response.status}`);
        return response.json();
      })
      .then(setRows)
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const pulse = rows && segmentPulse(rows, symbols);
  return (
    <section className={styles.pulse} aria-label="Segment Pulse">
      <div className={styles.heading}><h3>Segment Pulse</h3><PulseHelp /></div>
      {pulse ? <Readings pulse={pulse} total={symbols.length} /> : (
        <p role="status">{failed ? "Unable to load market history. Refresh to retry." : rows
          ? "No trading history available for this selection in the last 90 days." : "Loading market history…"}</p>
      )}
    </section>
  );
}
