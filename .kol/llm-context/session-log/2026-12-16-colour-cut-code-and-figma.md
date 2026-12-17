# Session: colour cut, code and Figma

**Date:** 2026-12-16
**Agent:** Claude (Fable 5.2, then Opus 5.5)
**Summary:** One accent per theme, brand colours out of KOL, colour names 675 to 399 in code, Figma colours 412 to 193; all published except the Figma library.

## Changes Made

- plan-2026-12-16-colour-tokens: one accent per theme, base colours, one tile-ink formula, brand colours to kol-branding's `kol-brand`. Brand files in `_local/retired/234-brand-colour-files/`.
- Starred colour (`--kol-status-starred`, `IconToggle tone="starred"`), from kol-fxr's ticket.
- plan-2026-12-16-colour-cut: 675 to 399 colour names, 117 to 102 hexes, 12 greys merged; `scan-theme-unused.mjs` now fails on unread or repeating names; Divider `inverse` gone. Published kol-theme 0.295.0, kol-component 0.455.0, kol-framework 0.89.0. Originals in `_local/retired/235-…`, `236-…`.
- Tickets `OldColourNames-{fxr,website,branding,mirror,monitor}` filed; branding closed, fxr and website moved to done.
- plan-2026-12-16-figma-colour-cut: library colours 412 to 193, styles 72 to 45, 802 layers moved, Sets page to `_trash`, Colors page redrawn. Record in `_local/retired/237-figma-colours/`; Figma version "before colour cut".
- 86 component colours hidden from Figma's picker (scopes emptied); 107 stay visible.
- Chess ship plan written and parked: `plan-2026-12-16-chess-ship.md`.

## Current State

### Working
- Code and Figma carry the same colours; invalid assets 0.

### Known Issues
- Figma 3.2: about 30 values the code sets only inside a part or as `color-mix`, listed in the plan.
- float--kol-ds-ui: 6 pages the script can't read.
- The `➤　Collection` chapter page is empty.
- 71 code part names stay because default and kolbox colour the same part differently: a design talk.

## Next Steps
1. He publishes the Figma library.
2. Receipts from kol-mirror, kol-monitor, kol-fxr, kol-website on the old colour names; then the deprecated aliases leave kol-theme.
3. Parked: mono text styles, chess ship plan, metric on kolbox, the 651-components talk.
