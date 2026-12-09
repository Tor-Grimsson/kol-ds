# Session: DS-owns-the-UI plan closed

**Date:** 2026-12-09
**Agent:** Claude (kol-ds-ui session, guiding kol-fxr-79)
**Summary:** The last of plan-2026-12-08-ds-owns-the-ui was built and the plan closed on his word: fxr draws no part of its own that KOL has, the article set exists, and the markdown page left for kol-branding.

## Changes Made

- **The 48 fxr-drawn parts** are in KOL and swapped in kol-fxr; defects found on the way fixed (the randomiser over the phone tab bar, hugging tab tracks, field sizes, the ruler, folio reading the host at load, menu height and flyout shift, selection styling in the writer).
- **The three forks** went back: `LayerRow` (rename, drag markers, menu, shared hover, tint, chevron, pinned eye and lock) and `ColorInputRow` (the picker with refs and Theme/None, hex commits on blur or Enter, the swatch in the field) in kol-component 0.429.0; `ReaderPage` (`leftOpen`, `onLeftClose`, `bare`, `crumbs`, `aside` in the bar under 1024) and `DocsRail` (`filterRef`, `isIndex`, scroll into view) in kol-shell 0.149.0 and 0.150.0. kol-fxr's docs page now runs on `ReaderPage`.
- **kol-theme 0.272.0 and 0.272.1:** the On this page bar's rows take the interface type, the lit row its weight.
- **Article set:** `showcase/src/sets/article.jsx` and `docs/documentation/04-compositions/28-article-set.md`.
- **Research and site:** `MarkdownPage` and `.kol-sheet` copied into kol-branding's kol-styleguide 0.34.0, done in that repo from here on his word (its own session log there). Tickets `MarkdownPageComesToBranding` and `MarkdownPageFromStyleguide` filed.
- **Folio's own text style** retired to `_local/retired/191-folio-markdown-style/`; folio reads in docs (kol-folio 0.3.2, kol-framework 0.82.0).
- **Parked on his word:** a phone layout for Write (he called fxr's walk "an absolute abomination"; picture first next time), the reader in fxr, Monitor and Type on a phone (plan-2026-12-09-writer-phone-tools).

## Current State

### Working
- Gates clean at every publish (43 of 43). kol-fxr reports 0 page errors on each swap; the layer row is 0 px against its old one.

### Known Issues
- kol-website's record still imports `MarkdownPage` from kol-framework. He said not to touch the website; my six edits there were reverted. Until it moves, `MarkdownPage`, the research and site styles and `.kol-sheet` stay in kol-ds-ui.
- He has not looked at `_local/screenshots/087` to `094` (article set, the three forks, fxr's docs before and after).
- Not seen in a browser by me: `ReaderPage bare` and `crumbs` outside fxr's pictures; a document opened through kol-branding's library page; the folio style retirement.
- `ColorInputRow` now commits per blur or Enter for every default row; the showcase's color-picker block comment still says per keystroke.
- fxr's `ColorField` is swapped but no screen draws it.

## Next Steps
1. Push is due: kol-ds-ui, kol-branding, kol-fxr.
2. Figma, his plan: a page for everything built from screenshots first, to map what exists and what is needed.
