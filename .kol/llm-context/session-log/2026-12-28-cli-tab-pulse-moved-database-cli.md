# Session: the CLI tab, Pulse's page moved here, the database viewer in a terminal

**Date:** 2026-12-28
**Agent:** Claude (Opus 5.6)
**Summary:** `plan-2026-12-28-cli-tab.md` W1 to W4 are built, checked and published.

## Changes Made

- kol-terminal: `TerminalWindow`, `./screen`, `./keys`, `./run`. A program is written once and runs in a terminal and on a page.
- kol-pulse: its dashboard is such a program (`./program`). 144 frames compared byte for byte with the old drawing.
- kol-database: `createSession` holds the state, `useDatabase` stands on it; the boats sample moved from the showcase to `./sample`; React and the KOL parts are optional peers.
- New package `packages/database-cli`, command `kol-database`: SQLite, DuckDB, Parquet, CSV, read only unless `--write`.
- Showcase: the CLI tab with Pulse and Database, both running.
- `apps/pulse` moved here from kol-website, with its docs and its landing plan (`plan-2026-12-21-pulse-landing.md`). kol-website has the matching log and the Vercel ticket.
- kol-theme: the display sizes and the wordmark are TG Rot Condensed again under Kolbox.

## Known

- DuckDB's `-readonly` still runs dot commands and `COPY ... TO`. The reader opens databases with `-safe`, and refuses COPY and EXPORT over a Parquet or CSV file.
- In the web viewer a sort sends the lit cell back to the first column, so S twice sorts two columns. The terminal program keeps the column; the web viewer was left as it was.

## Next Steps

1. The first Vercel build of `apps/pulse` from this repo; then the ticket `PulseVercelToKolDsUi` in kol-website closes.

## Amended: 2026-12-28

- Published: kol-theme 0.310.1, kol-terminal 0.7.0, kol-database 0.3.0, kol-pulse 0.2.0, kol-database-cli 0.1.0. `npx` of both commands was run from npm.
- `pnpm validate`: 53 gates clean. `validate:render`: 52 findings, all mono type in the terminal window and on the Pulse page; both are on its lists now with the reason. It was not run again, on his word.
- `ShowcaseCliTab` closed. The Vercel project `kol-pulse` builds from this repo; `apps/pulse` writes its own robots.txt and sitemap.

## Amended: 2026-12-28, at the close

- Not run: `validate:render` with the two new allowed entries in `scripts/validate-render.mjs` (`.kol-terminal *`, and the `pulse` app). The next full run is their first test; the first took 18 minutes.
- Live sites still draw the old version: ui.kolkrabbi.io (the CLI tab, the Rot headline) and pulse.kolkrabbi.io (the running window) change when this repo's work is on GitHub.
- Left from boot, not asked for: General in chess's row of the Users table, `docs/documentation/10-products/08-docs/01-overview.md`.
