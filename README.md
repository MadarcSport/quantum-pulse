# Stocks

A Next.js project using React and TypeScript.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - build for production
- `npm run start` - start the production server
- `npm run lint` - run lint checks

## Exploring stocks

On the Stocks page, select an industry sector on the 3D board or in the
industry menu to filter stock cards. The QPU sector also supports filtering by
technology. These filters work together with the existing metric sort; choose
All segments to see the full watchlist again.

Segment Pulse on Stocks and Immersive uses the same daily market history
as the stock CMF indicators. It shows median
relative volume, CMF, money flow velocity and positive CMF breadth for the
latest date in the selection, plus up to 90 calendar days of CMF history.
Use **?** for calculations, examples and reporting coverage.
In development, reloading the page bypasses the browser cache for Segment
Pulse. Switching segments reuses the history already loaded on the page.

## Clerk production setup

This app is prepared for Clerk with a custom production domain.

Recommended production setup:

1. Add the custom domain to Vercel.
2. Add the same root domain in the Clerk Production instance.
3. Complete Clerk's DNS records, including the Frontend API CNAME, for example `clerk.yourdomain.com`.
4. Add these Vercel Production environment variables from the same Clerk Production instance:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...`
   - `CLERK_SECRET_KEY=sk_live_...`
5. Do not set `NEXT_PUBLIC_CLERK_PROXY_URL` or `NEXT_PUBLIC_CLERK_DOMAIN` unless Clerk's dashboard specifically requires that setup.
6. Redeploy after changing Clerk or Vercel environment variables.

Optional proxy fallback:

- The Clerk Frontend API proxy is disabled by default.
- If Clerk proxying is intentionally configured in the Clerk Dashboard, set `ENABLE_CLERK_PROXY=1` in Vercel and set `NEXT_PUBLIC_CLERK_PROXY_URL` to the approved proxy URL.
