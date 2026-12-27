import type { fetchPulseHistory } from "./stock-quote";

export type PulseRows = Awaited<ReturnType<typeof fetchPulseHistory>>;

function median(values: number[]) {
  if (!values.length) return null;
  values.sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

export function segmentPulse(rows: PulseRows, symbols: string[]) {
  const selected = new Set(symbols.map((symbol) => symbol.toUpperCase()));
  const days = new Map<string, PulseRows>();
  for (const row of rows) {
    if (!selected.has(row.symbol)) continue;
    const group = days.get(row.tradingDate) ?? [];
    group.push(row);
    days.set(row.tradingDate, group);
  }
  const dates = [...days.keys()].sort();
  const date = dates.at(-1);
  if (!date) return null;

  function values(day: string, field: "cmf7d" | "volumeDeltaPct" | "mfVelocity") {
    return days.get(day)!.map((row) => row[field])
      .filter((n): n is number => n !== null && Number.isFinite(n));
  }
  const cmf = values(date, "cmf7d");
  const volume = values(date, "volumeDeltaPct");
  const velocity = values(date, "mfVelocity");
  const positive = cmf.filter((n) => n > 0).length;
  return {
    date,
    volume: median(volume), volumeCount: volume.length,
    velocity: median(velocity), velocityCount: velocity.length,
    cmf: median(cmf), cmfCount: cmf.length,
    positive,
    breadth: cmf.length ? 100 * positive / cmf.length : null,
    history: dates.flatMap((day) => {
      const samples = values(day, "cmf7d");
      const value = median(samples);
      return value === null ? [] : [{ day, value, count: samples.length }];
    }),
  };
}
