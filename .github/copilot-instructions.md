# Quantum Pulse editorial standard

Apply these instructions only to news article work. For a request to "create the
next Quantum Pulse Market Intelligence article" or "create the next Quantum
Pulse Science & Technology article", research, write, integrate and verify the
article in this repository. If no topic is specified, choose a timely, verified
story not already covered. For ideas or a draft only, respect that scope.
Do not publish or deploy unless asked.

## Reporting and voice

- Use [Article 25](../app/news/article25.md) as the market analysis model and
  [Article 24](../app/news/article24.md) as the science model. Follow their
  structure, not their dates, claims, figures or artwork.
- Write natural English for curious readers. Aim for 800-1,500 words without
  padding. Use a searchable headline naming the subject and a concrete opening
  fact, question or contrast. The opening also supplies the news card summary.
- Check current primary sources: filings, earnings releases, original papers
  and technical reports. Identify sources by author or organization, title,
  date and a verifiable reference such as a DOI, arXiv ID or filing number.
  Distinguish reported facts, company claims and editorial calculations.
- Explain unfamiliar terms through the story. Link to relevant previous
  reporting. End with a conclusion and a specific development readers can
  check next, followed by sources and image credits. Avoid hype and invented
  quotes, data or citations.

## Market Intelligence

1. Compare recent business developments with actual readings from the site's
   `/stocks` dashboard. Verify quote and indicator dates for each ticker.
   Use a common completed trading session, name the date and data source,
   and distinguish it from the publication date. If readings are missing
   or stale, disclose the gap and request a dated snapshot when necessary.
   Never substitute sample figures or present old readings as current.
2. Include a comparison table with ticker, daily price change, average volume
   over 7 vs 90 sessions, 7-session Chaikin Money Flow (CMF), its spread from
   the 90-session average, MF Velocity and Stock Weather. Check the current
   [dashboard](../app/stocks/page.tsx), [calculations](../app/lib/stock-quote.ts)
   and [weather rules](../app/lib/stock-forecast.ts). Round only for display.
3. Explain where indicators support or contradict the price action. Money
   flow is a price-and-volume indicator, not measured cash transfers or
   proof of institutional activity. A snapshot cannot establish correlation
   or causation. For statistical correlations, specify the sample dates,
   aligned observations, return definition and method. Give no investment advice.
4. Link to `[Quantum Pulse stock dashboard](/stocks)` in a section paragraph.
   Include the styled dashboard button above the disclaimer. Check the
   [reader](../app/news/%5Bslug%5D/article-reader.tsx): the original button
   is limited to Article 25. For the next market article, use a shared opt-in
   mechanism rather than adding more slug checks. Verify the button renders.

## Science & Technology

Explain what changed, how the experiment or simulation worked, what it was
compared with and why it matters. Distinguish preprints from peer-reviewed
work, simulations from hardware tests, and demonstrations from commercial
availability. Describe limitations and what would independently confirm the
result. Do not force a stock comparison or dashboard button into science news.

## Website integration

- Find the highest numeric `articleN.md` in [app/news](../app/news/) and use
  the next unused number. Never overwrite another story. Follow the existing
  [parser](../app/lib/news.ts): image frontmatter, plain title, publication
  date like `December 30, 2026 |`, intro, then `##` headings and paragraphs
  separated by blank lines. Use at least two sections for inline image display.
- Use Markdown internal links in section paragraphs, not the intro. Place a
  pipe table in its own block at the end of a section, with a `---` separator
  for each column. Do not assume the reader supports arbitrary Markdown.
- Include at least two distinct original illustrations: a hero and a relevant
  inline image after section two. The thumbnail may reuse this article's hero,
  never another article's artwork. When explicitly asked to generate images,
  create new ones; otherwise use supplied originals or request the assets or
  permission needed. Do not silently reuse old pictures.
- Save optimized 1600 x 900 WebP files in [public/news](../public/news/).
  Set `thumbnailImageUrl`, `heroImageUrl`, `inlineImageUrl` to `/news/...`
  paths and provide matching `thumbnailImageAlt`, `heroImageAlt` and
  `inlineImageAlt` descriptions. Disclose AI-generated illustrations and
  clearly distinguish decorative market graphics from real data.
- Verify the news listing and article page: date, summary, unique thumbnail,
  both images, links, mobile table layout and applicable button. Recheck facts
  and calculations. If code changed, run targeted ESLint and TypeScript checks.
  Report the article path, checks performed and any unresolved limitations.
