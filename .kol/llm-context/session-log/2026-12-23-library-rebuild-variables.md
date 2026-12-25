# Session: The library rebuilt in a new file, variables first

**Date:** 2026-12-23
**Agent:** Grim (Opus 5.5, then Fable 5.2)
**Summary:** The old library's 39 variable collections were given up on; a new file holds five collections and 166 variables, agreed with him name by name, with 16 text styles and 5 shadow styles.

## Changes Made

### Files Modified
- `docs/documentation/06-research/13-figma-variable-collections.md` — new: what Figma and eight libraries say about collections, groups and modes.
- `docs/operations/10-figma/08-variables.md` — new: every collection, group, variable and value in the new file, as built.
- `.kol/llm-context/plan-2026-12-23-library-rebuild.md` — new plan; W1 and W2 built, W3 and W4 open.
- `packages/theme/kol-color-bases.css`, `kol-type-ui-classes.css`, `CHANGELOG.md`, `package.json` — kol-theme 0.303.0, unpublished: kolbox dark inverse surface `#e6e6e6` (was cream `#ebdbb2`), `.kol-ui-document` 14 (was 13), `.kol-ui-brand` 16 (was 15).
- `_local/tmp/479-library-rebuild/` — `variables.md` (first build's list, superseded by the doc), `map.json` (old variable to new), `style-map.json`.

### Features Added/Removed
- New Figma file `pkH8n7uJB7rIZltD92GtFk` (❖ kol-ds-ui--library-rebuild): `primitives` 13 (hidden), `color` 59 (dark, light), `size` 6 (xs, sm, md, lg), `type` 50 (two fonts, the 48 ramp sizes), `spacing` 38. Text styles `ui/*` and `hw/*` sized from ramp steps; effect styles `shadow/*` follow the mode.
- His rulings, all in the doc: kolbox only; no grey primitives; greys and see-through steps hold their own value in `color`; hues in hundreds; ramp is size only, line height, weight and tracking live in the text style; spacing named by pixel; no weight group (450 shows as Regular, 550 as Medium); a `shadow` group of four.

## Current State

### Working
- The new file's variables and styles, read back against the doc.

### Known Issues
- `map.json`: 423 of 580 old variables the old masters read have no new variable (13,929 readers), and 66 of 74 old text styles. Its target names predate the last edits (see-through primitives gone, `ctl/icon`, `ctl/icon-with-label`).
- The plan's phases 1.3 and 1.4 still describe see-through steps as primitives; the doc is the truth.
- I made two Figma edits before he had clearly approved them (opacity steps into `color`, the icon renames); he let them stand.

## Next Steps
1. His ruling on the 423 unmapped variables, group by group (plan 1.7), before any master moves.
2. He duplicates the old library as the archive, then the Iconset test move (plan 3.1).
3. Masters tier by tier, tone and icon size as properties, the 54 screens (plan W3); then the other files and the docs (W4).
4. Publish kol-theme 0.303.0 on his word.
