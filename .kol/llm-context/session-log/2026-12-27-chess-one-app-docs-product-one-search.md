# Session: Chess as one app, Docs as a product, one search

**Date:** 2026-12-27
**Agent:** Claude (Grim), with build and docs agents
**Summary:** Built `plan-2026-12-27-chess-one-app.md` to its acceptance lines in one goal loop; nothing is published.

## Changes Made

### Files Modified
- `apps/chess` — stands at the root; old shell (`src/b`) retired to `_local/retired/377-chess-old-shell/`; one Docs slot; Docs pages are markdown in `src/docs/` (The bot, Insights, three database how-to pages, 22 how-tos); Games has one search, `board-solid`, no name fields; `/database` takes a query through the route's state.
- `packages/shell` — `ReaderPage` `top` and `railHeader`; `DocsArticle` puts the action in the right rail's head, nests `pages`, lists the pages in its phone rail; `CatalogSearch flow` draws on by itself.
- `packages/framework` — `MarkdownBody` reads `[[…]]`, `![[…]]` (`resolve`) and live blocks (`blocks`); `markdownForms.js` with a node check.
- `packages/search` — underscores and digits in a prefix; comparisons (`compare`, `compares`).
- `packages/database` — the Filter opens the search panel with the columns as rows (`DatabaseFilter.jsx`); `DatabaseScreen run`; `DatabaseLesson` retired (BREAKING, `_local/retired/381-database-lesson/`).
- `packages/component` — `CodeBlock` fold fades, `fold` as a number, `foldLabel`, line numbers in `--kol-fg-meta`; `SearchPopover` rows take `onPick`; `useSearch live`.
- `packages/chess` — `ChessHoverBoard` takes `anchor`, not `pointer` (BREAKING): a white card with a point at the row's end.
- `packages/icons` — `chess` tag on every chess icon; `board-solid` among the checkerboard's tags.
- `packages/theme` — the tooltip's side points read `--kol-tip-point`.
- `apps/showcase` — Icons page at `/icons`; the example's hand-drawn code fade is gone.
- `scripts/validate-app-pages.mjs` — fails on an unresolved form in an app's `src/docs/**/*.md`; `validate-render.mjs` routes; `tools/phone-check.js` and `phone-compare.js` take the address as an argument.
- Docs — `10-products/08-docs/` (new product), the product definition in `10-products/INDEX.md`, `27-docs-set`, `29-chassis`, `30-search-system`, `32-database-system`, `20-markdown-page` § Body forms, chess app pages, `02-icons`.

### Features Added/Removed
- Added: Docs as a product; markdown wikilinks, embeds and live blocks; the showcase's icon page; the column filter in the database.
- Removed (retired): chess's `/b` shell, the Games name fields, `DatabaseLesson`, the wrong hover reference picture.

## Current State

### Working
- Named gates 15 of 15 clean; `validate:render chess showcase folio` clean (240 page views); the three phone tools 0; chess tests 103 of 103; kol-search, kol-database core and kol-framework markdown checks pass.

### Known Issues
- Nothing published. The full `pnpm validate` has not run since the build.
- Peer ranges must rise at release: kol-database (kol-search with `compare`, kol-component with `onPick`), kol-folio (kol-shell with `top`).
- An agent removed `DatabaseLesson`'s row from `figma/sync-verdicts.json` (his file) and regenerated `15-sync-table.md` and `showcase/src/usage/figma-sync.json`.
- `apps/chess/package.json` still lists three unused `@codemirror/*` packages.
- `10-products/02-chassis/04-phone.md` says chess's Database on a phone is desk-only; the code reads it there.
- The two pictures in `10-products/08-docs/_assets/` predate the one Docs slot.
- A link into a late chapter of the bot's page can land about 120 low (no such link today).

## Next Steps
1. Release, on his word: kol-shell, kol-icons, kol-search, kol-database, kol-framework, kol-chess, kol-component, kol-theme, kol-folio, with the full `pnpm validate` once.
2. `plan-2026-12-27-product-folders.md` (the seven older product folders), then moving chess to the kol-chess repo.
