import assert from "node:assert/strict";
import test from "node:test";
import {
  fetchAverageVolume7d,
  fetchAverageVolume90d,
  fetchCmfMetrics,
  fetchStockQuote,
  fetchStockSnapshot,
} from "../app/lib/stock-quote.ts";

test("one daily request preserves quote, volume and money flow calculations", async (t) => {
  const bars = Array.from({ length: 120 }, (_, index) => index + 1);
  const close = [...bars];
  close[115] = null; // This row still has valid volume.
  const request = t.mock.method(globalThis, "fetch", async () =>
    globalThis.Response.json({
      chart: {
        result: [{
          timestamp: bars.map((day) => 1600000000 + day * 86400),
          indicators: {
            quote: [{
              high: bars.map((n) => n + 2),
              low: bars.map((n) => n - 1),
              open: bars,
              close,
              volume: bars,
            }],
          },
        }],
      },
    }),
  );

  const snapshot = await fetchStockSnapshot("TEST");
  assert.equal(request.mock.callCount(), 1);
  assert.equal(snapshot.avgVolume7d, 117);
  assert.deepEqual(snapshot, {
    quote: await fetchStockQuote("TEST"),
    avgVolume7d: await fetchAverageVolume7d("TEST"),
    avgVolume90d: await fetchAverageVolume90d("TEST"),
    cmfMetrics: await fetchCmfMetrics("TEST"),
  });
});
