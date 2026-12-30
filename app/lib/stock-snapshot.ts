import { unstable_cache } from "next/cache";
import { fetchStockSnapshot } from "./stock-quote";

type Snapshot = Awaited<ReturnType<typeof fetchStockSnapshot>>;

class MissingQuote extends Error {
  constructor(readonly snapshot: Snapshot, symbol: string) {
    super(`Unable to refresh quote for ${symbol}`);
  }
}

const cachedSnapshot = unstable_cache(
  async (symbol: string) => {
    const start = performance.now();
    const snapshot = await fetchStockSnapshot(symbol);
    if (process.env.NODE_ENV === "development") {
      console.info(`[stocks] ${symbol} ${Math.round(performance.now() - start)}ms`);
    }
    // Reject failed refreshes so Next keeps the last successful snapshot.
    if (!snapshot.quote) throw new MissingQuote(snapshot, symbol);
    return snapshot;
  },
  ["stock-snapshot-v1"],
  { revalidate: 60 },
);

export async function getStockSnapshot(symbol: string) {
  try {
    return await cachedSnapshot(symbol);
  } catch (error) {
    if (!(error instanceof MissingQuote)) throw error;
    console.warn(error.message);
    return error.snapshot;
  }
}
