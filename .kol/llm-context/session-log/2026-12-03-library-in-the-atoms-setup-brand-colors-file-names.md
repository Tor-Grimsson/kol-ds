# Session: The library in the Atoms setup, brand colors in, Figma files renamed

**Date:** 2026-12-03
**Agent:** Claude Fable 5.2 (main thread, kol-figma-agent runs on Opus)
**Summary:** Every page of `❖ kol-ds-ui--library` now follows the Atoms page setup, the 50 KOL brand colors and a Themes frame are in, the doc colors come from util, and he published it. The Figma files got one naming rule. A color styles plan is written and parked.

## Changes Made

### Files Modified
- `docs/operations/10-figma/06-page-setup.md` — row d: usage examples sit inside Specimen (no In use layer); the one width exception, a single master wider than 2400 (Styleguide Weights, 3145 in code)
- `.kol/llm-context/plan-2026-12-03-util-off-kolbox.md` — W2 built; 5.1 and 5.2 rewritten to the code's names (`ui`, `reader`)
- `.kol/llm-context/plan-2026-12-03-library-widths.md` — W3 built; new W7 (library pages on the ladder, tree and labels) built; 7.2 closed, the Weights master is right
- `.kol/llm-context/plan-2026-11-29-figma-files.md` — the ruled file table (new names, keys, published or not), float sorting closed unbuilt, 3.2 (docs to the new names, not built), W5 brand as its own entity (parked)
- `.kol/llm-context/plan-2026-12-03-color-styles-and-ladders.md` — new, PARKED on his word: color styles for `fg`, `oq`, `ab` and the ink roles; the `fg`, `oq`, `ink-roles` collections go; the four inverse ladders leave the code

### Figma (library, n48kE2bJtrFjl7wxst30xH)
- `primitives`: the 50 colors of `packages/framework/kol-brand-color.css`; nine swatch rows on ↳ Colors; new section `Themes` with one column per theme mode
- Doc colors bound to util's `doc`; he removed the local `doc` collection and the six dead collections
- Every page except `_trash`: one ladder width per section, Header, Specimen, Footer in every doc frame, Annotation labels on every variant group, In use examples inside their Specimens
- Published by him 2026-12-03

### Figma files
- Naming rule: `<mark> <repo>--<name>`, marks ❖ library, ○ build file, ◇ file. Renamed and sorted by him; kolbox, editor, style-minimal, typelab, type and the old metric file retired to `ds-styles--out`

## Current State

### Working
- The library reads 0 on `doc-frame-tree`, `doc-no-labels`, `section-style` and `set-gap` on every page; `doc-frame-too-wide` reads 2, the named Weights exception
- 22 variable collections in the library, text styles unchanged

### Known Issues
- The library still uses `◇ kol-ds-ui--brand` in two places (↳ Sets, Styleguide section, five instances; ↳ Organisms, `markdown-page/document/<style>`, 12 `Contents/row`), so brand stays published
- `LibraryWebsiteMetricsBehindCode` is not closed yet: the close was previewed, not run. `LibraryKolboxBehindCode` has no per-row resolution written

## Next Steps
1. Close `LibraryWebsiteMetricsBehindCode` (published); give `LibraryKolboxBehindCode` a per-row resolution, then close it.
2. W3 of `plan-2026-12-03-util-off-kolbox.md`: util's Cover relinks to the library's brand primitives, then his util publish.
3. His go: 5.1 text styles (kolbox to `ui`, folio renamed `reader`), 3.2 docs to the new Figma names, the parked color styles plan, the float fold in code (TALK).
