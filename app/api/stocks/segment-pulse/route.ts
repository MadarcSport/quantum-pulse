import { fetchPulseHistory } from "../../../lib/stock-quote";
import { getEnabledStocks } from "../../../lib/stocks-config";

export async function GET() {
  try {
    const start = new Date();
    start.setUTCDate(start.getUTCDate() - 89);
    const since = start.toISOString().slice(0, 10);
    const histories = await Promise.all(getEnabledStocks().map(({ symbol }) =>
      fetchPulseHistory(symbol.toUpperCase(), since),
    ));
    const data = histories.flat();
    if (!data.length) throw new Error("No daily history available");
    return Response.json(data, {
      headers: {
        "Cache-Control": process.env.NODE_ENV === "development"
          ? "no-store"
          : "public, max-age=300, s-maxage=900",
      },
    });
  } catch (error) {
    console.error("[segment-pulse] Failed to load market history", error);
    return Response.json({ error: "Market history unavailable" }, { status: 503 });
  }
}
