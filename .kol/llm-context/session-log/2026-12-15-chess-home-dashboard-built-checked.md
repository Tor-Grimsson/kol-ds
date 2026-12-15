# Session: Chess, A is Kolbox, B is the live site, Home is a dashboard

**Date:** 2026-12-15
**Agent:** Claude (Grim)
**Summary:** plan-2026-12-14-chess-home-dashboard built in a goal loop, then checked in the browser on his word and four breakages fixed.

## Changes Made

### Files Modified
- `apps/chess/src/main.jsx` — `/a` Kolbox frame with Games; `/b` restored live site on its own Shell; `installPointerFocus()`.
- `apps/chess/src/b/` — the live site's pages (Landing, Board, Database, Stats, Insights, Play, Bot, Settings).
- `apps/chess/src/screens/Home.jsx` — dashboard (Play card, tiles, Your games, Game history, Stats); `Games.jsx` the list; `ChessHomeRail.jsx` shared.
- `apps/chess/src/screens/Analysis.jsx` — tabs Controls (record block), Engine (with folded openings), Review; left rail Games only; Paste game off the dock.
- `apps/chess/src/index.css` — `kol-color-handback.css` (Kolbox blue beats the brand yellow), overscroll none.
- `packages/chess` 0.19.0 — playback runs to the end, board unselectable, `GamePaste trigger={false} anchor`.
- `packages/component` 0.449.0 — `defaultOpen` on rail/editor sections, RailSwitcher 4px corners.
- `packages/theme` 0.287.0 and `packages/shell` 0.167.0 — TG Rot Mono the one mono, mono switch retired (`_local/retired/220-kol-shell-mono-switch/`).
- `docs/operations/07-apps-tier/13-chess-review.md` (his review), `12-chess-sitemap.md` updated.

## Current State

### Working
- Checked in Playwright: all 16 A and B pages load with 0 errors; A blue, B yellow; playback to 8/8; no click focus ring, Tab ring blue; no text selection; Paste game from File; Settings has no Mono row. Pictures: `_local/tmp/220-chess-check/`.

### Known Issues
- Four packages bumped, not published. MonoToggleNotWanted is addressed, closes on publish.
- "Play an engine" opens Play, same as "Play the bot". W2.3 (daily puzzle) is TALK.

## Next Steps
1. Publish kol-theme 0.287.0, kol-shell 0.167.0, kol-component 0.449.0, kol-chess 0.19.0; close MonoToggleNotWanted.
2. Lobby ticket FolioHostPages (kol-website) is queued.
