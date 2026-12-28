# Session: Pulse, the large name on load only

**Date:** 2026-12-28
**Agent:** Grim (Claude Opus 5.6)
**Summary:** The large name in Pulse shows only while it loads, and kol-pulse 0.3.1 is published.

## Changes Made

- `packages/pulse/src/program.js`, `src/frame.js`: the name is on the load screen for a second at least, and a key or a click ends it. It does not come back on refresh, resize or a screen change. The chart and the lists take its rows.
- `packages/pulse/src/run.js`: `--once` prints without the name.
- `packages/pulse/src/screens.check.mjs`: a check that the name shows, then goes.
- README, changelog, `docs/documentation/10-products/07-pulse/01-overview.md` and the shipped-packages table.

## Current State

### Working
- `@kolkrabbi/kol-pulse` 0.3.1 is live on npm. Before the publish, Pulse's screens and pulse tests passed, and a script run against the live feed showed the name, then the numbers after 1 second.

### Known Issues
- Published with `--ignore-scripts` and no checks, on his word. The change was not looked at in a browser.

## Next Steps
1. pulse.kolkrabbi.io and the showcase draw it after their next deploy.
2. Left from a closed ticket (`lobby/outbox/DocsPageScrapingAndDataset.md`): add General to chess's row in the Users table of `docs/documentation/10-products/08-docs/01-overview.md`.
