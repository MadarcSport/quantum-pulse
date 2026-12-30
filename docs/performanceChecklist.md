# Stocks performance checklist: Chrome DevTools after a Vercel deployment

**Main question:** After clicking **Stocks** on Home, how long does it take to
see useful stock data? Measure the click, not just a reload of `/stocks`.
The page streams cards separately, so the first card can appear while the
network request is still running.

Use sections 1–3 for a no-code check. Section 4 adds a repeatable timer for
all ten cards, including the ones below the visible screen.

## 1. Open the production site and Inspect panel

- [ ] In Vercel, open the project → **Deployments**. Confirm the intended
  deployment is **Ready** and serving **Production**. Record the commit and time.
- [ ] Open a new Chrome Incognito window (`Ctrl+Shift+N` on Windows/Linux,
  `Cmd+Shift+N` on Mac). Visit [Home](https://www.quantum-sector.com/).
  Check the address bar: use the production domain, not `localhost` or a preview.
- [ ] Right-click a blank area of the page → **Inspect**. This opens Chrome
  DevTools, usually on the right or bottom. The first tab is often **Elements**.

| Where to go | How to find it |
| --- | --- |
| DevTools | Chrome menu **⋮ → More tools → Developer tools**, or `Ctrl+Shift+I` / `Cmd+Option+I` |
| Network | Top tab strip in DevTools → **Network**. If hidden, click **»** at the end of the strip. |
| Performance | Same tab strip → **Performance**, not **Performance monitor** |
| Console | Top strip → **Console**, or `Ctrl+Shift+J` / `Cmd+Option+J`. Press `Esc` in Network or Performance to toggle the bottom drawer, then select **Console**. |
| Any missing panel | With DevTools focused, press `Ctrl+Shift+P` / `Cmd+Shift+P`, type `Show Network`, `Show Performance` or `Show Console`, and press Enter. |

For the baseline, keep the tab in front, use **No throttling**, and leave
**Disable cache** unchecked. Use the same window size and connection for all
runs. Wait for the three Home preview cards to load before clicking Stocks.
Home already requests those symbols, so a fresh browser is **not** a guaranteed
cold server cache.

## 2. Measure what the visitor sees (Performance)

1. On Home, select **Performance**. In the panel toolbar, enable **Screenshots**
   (open **Capture settings** using the gear inside the panel if needed).
2. Click the round **Record** button, **not** the circular-arrow reload button.
3. Click **Stocks** in the site's top navigation once. Wait until real numbers
   appear, then click **Stop** in DevTools.
4. Find the click in the **Interactions** track. If needed, expand **Main**
   and look for the `click` event. Drag across the overview above the tracks
   to zoom into the transition.
5. Hover over the screenshot strip. Use the timeline ruler to note the click,
   the first Stocks heading or loading placeholder, and the first card with
   a **Last** price. Subtract the click time from each screenshot time.
   For example, click at `1.20 s`, price at `1.58 s` → **380 ms**.
6. If the card is below the fold, the screenshot cannot show its arrival.
   Use section 4 rather than including time spent scrolling. Screenshots are
   sampled, so a fast transition may skip the placeholder entirely.

**Do not use the duration of the click interaction alone.** Chrome may count
the first paint of a placeholder as feedback even though prices are still loading.
Likewise, Lighthouse navigation scores measure a page load, not this menu click.

## 3. Find where the time went (Network)

1. Return to **Home**. Open **Network**. The round record icon at top left
   should be red. Click it if gray. Select **All**, check **Preserve log**,
   and click **Clear** (crossed circle) to empty the list.
2. In the **Filter** box, type `stocks`. If the box is hidden, click the
   funnel icon. Click **Stocks** on the site.
3. In the **Name** column look for `stocks` or `stocks?_rsc=...`. Click the
   row → **Headers → General → Request URL**. The path should be `/stocks`,
   not `/api/stocks/segment-pulse` (a separate widget). A Next.js navigation
   may use **Fetch/XHR** rather than **Doc**.
4. Select **Timing** in the request details. If hidden, use **»** next to
   **Headers**. Hover over the row's **Waterfall** bar for a quick breakdown.

| What you see | How to interpret it |
| --- | --- |
| Waiting for server response (TTFB) | Time waiting for the first byte after sending the request, including network latency. It is not the time to the first price. |
| Content Download | Time from first to last response byte. A long bar can include waiting for streamed cards, not just transferring bytes. |
| Time column | Whole request duration. Right-click the column headings to enable **Time** or **Waterfall** if missing. |
| No new `/stocks` row | Next.js may have prefetched or reused the route. Clear the filter, verify recording, then repeat with Network open **before** loading Home. Record “reused/no request”, not `0 ms`. |
| Short request but late cards | In **Performance → Main**, inspect long tasks around the click and check **Console** for errors. |
| Red request or `4xx`/`5xx` | Check **Headers → General → Status Code** and the request URL. Record whether a card actually failed. A canceled request when leaving a page is not automatically a failure. |

**Cache limits:** **Disable cache** only affects Chrome's HTTP cache with
DevTools open. It does not clear Next.js server data or Vercel caches.
`x-vercel-cache` under **Headers → Response Headers**, if present, describes
the response cache, not each symbol's snapshot. Yahoo and Nasdaq requests
run on the server and won't appear as individual requests here.

## 4. Optional: time ten populated cards in Console

On **Home**, open **Console**. Select the `top` page context, clear any text
filter, and ensure **Default levels → Info** is enabled. At the `>` prompt,
run the following once, then click the **Stocks** navigation link normally
in the same tab. Only run code you understand; if Chrome blocks pasting, use
the no-code checks above. The snippet only observes the current page.

```js
(() => {
  if (location.pathname !== "/") {
    console.warn("Start on Home, then run the timer again.");
    return;
  }
  function start(event) {
    if (!event.target.closest('a[href="/stocks"]')) return;
    document.removeEventListener("click", start, true);
    const click = event.timeStamp;
    let first;
    function check() {
      const elapsed = Math.round(performance.now() - click);
      const count = location.pathname === "/stocks"
        ? document.querySelectorAll('main [aria-label="Money Flow Snapshot"] time').length
        : 0;
      if (count && first === undefined) first = elapsed;
      if (count >= 10) {
        console.table({ firstCardMs: first, tenCardsMs: elapsed });
      } else if (elapsed >= 15000) {
        console.warn("Stopped after 15 s. Dated cards found:", count);
      } else {
        requestAnimationFrame(check);
      }
    }
    requestAnimationFrame(check);
  }
  document.addEventListener("click", start, true);
  console.info("Ready. Click Stocks in the top navigation.");
})();
```

Look below the prompt for **Ready**, then a table with times in milliseconds.
`firstCardMs` is the first dated money-flow card in the page; `tenCardsMs`
is the tenth. These are **DOM readiness estimates**, not exact pixel paint
times. The timer assumes the default ten-card page and a client-side navigation.
It ends on reload. Run it again on Home for each attempt.

If it times out, check for missing dates or unavailable stocks before calling
it a speed problem. In **Elements**, press `Ctrl+F` / `Cmd+F` and search for
`main [aria-label="Money Flow Snapshot"] time` to check the number of matches.
In **Console**, select **Errors** and expand red messages for details.
Development-only `[stocks]` server timings are not expected in Chrome production logs.

## 5. Repeat and record

- [ ] **First visit:** record the first Home → Stocks click in a fresh browser session.
- [ ] **Repeat visits:** use the Home link, then Stocks again three times
  within 60 seconds. Report the middle value after sorting the three results.
- [ ] **After 60 seconds:** stay on Home for 65 seconds, then click Stocks.
  The next server read can serve saved data while refreshing in the background.
  There is no automatic refresh of an open page. Other visitors may have
  refreshed the cache already. See [how snapshots work](./Performance.md).
- [ ] **Direct load:** open [Stocks](https://www.quantum-sector.com/stocks)
  and reload with Network open. Select **Doc → stocks → Timing**. Record
  separately; a full document load is not a menu click.
- [ ] **Mobile simulation:** toggle the phone/tablet icon in DevTools
  (`Ctrl+Shift+M` / `Cmd+Shift+M`), choose a phone, then **Network → No throttling**
  → choose a slower preset. Note the preset, repeat, and restore **No throttling**.
- [ ] **Correctness:** compare a Home preview price and date with Stocks.
  Try **Filter → % Change**, check descending order, and open page 2.
  Confirm no loading placeholders remain stuck.

Suggested desktop goals, **not measured production results**: feedback within
100 ms, ten dated cards within 1,500 ms on the first visit, and a repeat
median under 500 ms. Investigate consistent misses, not just one slow sample.

Deployment / date: ______ · Chrome / device: ______ · Network / region: ______

| Run | Feedback ms | First card ms | Ten cards ms | Route TTFB ms | Notes / errors |
| --- | ---: | ---: | ---: | ---: | --- |
| First visit | | | | | |
| Repeat 1 | | | | | |
| Repeat 2 | | | | | |
| Repeat 3 | | | | | |
| After 65 s | | | | | |
| Direct reload | | | | | |
| Mobile | | | | | |

If reporting a slowdown, include the deployment, filled table, and a cropped
screenshot of **Performance** or **Network → Timing**. Hide private information;
do not share cookies, authorization headers, or raw network exports.
