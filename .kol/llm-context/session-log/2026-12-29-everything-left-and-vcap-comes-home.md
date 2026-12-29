# Session: Everything left, built with no checks, and vcap comes home

**Date:** 2026-12-29
**Agent:** Claude Fable 5.2 (Grim)
**Summary:** The 15 lines of `plan-2026-12-29-everything-left.md` are built and published with no check run, on his word; then a dropdown fix, vcap moved here whole, and the cause of the Vercel CPU warning.

## Changes Made

- **Four kol-hq tickets, closed:** a wikilink reads the same in headings, tables and the body (`formsText`, `formTargets` in kol-framework); a long path breaks in a `DocsCards` card; a `keys` column in a markdown table is `Kbd`; Folio's writer makes one file of one new document.
- **Classic:** `AppClassic` with `step` frame, pages or studio. `AppShell`, `AppHub` and `AppStudio` are its old names, with Retirements rows. kol-branding and kol-mirror import the new name.
- **Interface board:** a loop family in fxr's Labs (`kol-fxr/src/loops/interface/`, `src/editor/labs/`). Never loaded.
- **vcap:** the extension, its landing page and its options page are all in `apps/vcap` (`pnpm vcap`, port 5198). kol-chrome-vcap is empty; its notes and `_local/` are in `_local/retired/419` and `420`. A page for it is in the showcase's Tools.
- **Dropdown:** the mobile Start menu button had a pressed state because it was not marked as a dropdown; the mobile nav lit a place whose menu was open. Both fixed in kol-shell 0.192.1.
- **Records:** four finished receipts moved to the history, nine old plan status lines corrected, phase log `docs/operations/09-phase-log/2026-12-29-everything-left.md`.
- **Vercel:** the CPU warning came from `/api/pulse` calling `/api/demo7` some 24 times per call. `kol-website/apps/metric/api/pulse.js` now asks Umami in its own function and `demo7.js` shares one login. Vercel holds 60 deploys in all, so nothing was deleted.

## Current State

### Working
- Published: kol-framework 0.98.0, kol-shell 0.192.1, kol-folio 0.24.2. Installed in fxr, chess, Monitor, Mirror, the brand apps and the website's apps.
- `pnpm --filter vcap build` builds the options page, the zip and the landing page from this repo.
- The mobile Start dropdown and the mobile nav were measured on the packages before 0.192.1 went out.

### Known Issues
- Nothing in the 15 lines was run or looked at. kol-branding and kol-mirror jumped from kol-shell 0.181.0 to 0.192.1 with no build.
- The metric feed change passed a syntax check only, and works once kol-metric is deployed.
- vcap.kolkrabbi.io's host still points at the old repo; it has to build from `apps/vcap`.
- `SelectionOverlay variant="corners"` has no handles sized for a finger; `AppLanding` draws its footer above `children`.

## Next Steps
1. His, under "His" in the plan: the iPhone look at chess's nav, the checks that never ran, chess's wishes.
2. The foundry's receipt `RotMonoAtTiny`: copy its two new web font files into `public/fonts/tg-typefaces/`.
3. He asked where a 10 GB storage limit is filling; it is not Vercel's deploys. Unanswered.
