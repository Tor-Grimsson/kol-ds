# Session: Size tokens renamed; Default on roles closed (W9, W11, W12)

**Date:** 2026-12-08
**Agent:** Claude Code (Grim), MBP
**Summary:** One goal loop ran two plans to the end: the control size tokens renamed with "step" as the word, then everything open in plan-2026-12-08-default-on-roles (8.2, 8.4, W9, W11, W12). Built in the tree, not published.

## Changes Made

### Files Modified
- `packages/theme/kol-base-tokens.css` — `--kol-size-xs/-sm/-md/-lg` (old names aliased one release); control text roles `--kol-ctl-*` in both skins
- `packages/theme/kol-color.css` — Default sets `--kol-ui-selected` and `--kol-ui-selected-ink` (light, dark, system dark)
- `packages/theme/kol-components-{atoms,molecules,organisms}.css` — 74 type reads fall back to roles; tabs track corner and inset; one icon button hover; split halves paint one fill; selection on the role; a Dropdown list row is a menu row; preview facts lines in every theme; tile ring on keyboard travel
- `packages/component/src/organisms/CommandOverlay.jsx` — one build (`CommandOverlaySelf` over the grouped build)
- `packages/component/src/organisms/MediaPicker.jsx` — the window mounts the page's listing
- `packages/component/src/organisms/MediaLibraryPages.jsx` — `chrome={false}`, `query`, search `tabs`, Trash and Display settings as Buttons
- `packages/component/src/utilities/keyTravel.js` — new, the root's `data-kol-keys`
- CloseButton, PlaybackBar, PlayTile, SettingsPanel, RecordManager, AppItemMenuProvider, TabsRow — icon frames used as buttons are Buttons; track padding reads the inset
- `scripts/measure-skins.mjs` — `--type`, `--touch`, `--nest`, `Name:variant`, the key mark floor, the icon hover step
- `scripts/validate-step-word.mjs` (new gate), `scripts/validate-colour-roles.mjs` (C7 enforced)
- Docs: inventory, `02-color.md`, `03-typography.md`, `09-sizes.md`, the retirement ledger, phase logs (`2026-12-08-size-tokens`, `2026-12-08-default-on-roles`), theme, component and search changelogs
- Retired: `_local/retired/174-command-overlay-default/`, `175-media-picker-own-views/`

### Features Added/Removed
- Removed: `CommandOverlayDefault`, CommandOverlay's `anchor`, the window's own rows, pick tiles, columns and inline preview, `--kol-media-tile-lit/-pill/-pill-ink`
- Added: media search tabs per kind; the bare browse listing; the keyboard travel flag

## Current State

### Working
- Geometry 0 differences on every preview; colour 0 on the five control families; `pnpm validate` 2 of 43 gates failing, 5 violations (retirements 3, metadata 2, both old)
- Page and window in media share every pick's fill and ink, both skins, dark and light; 0 preview overlaps of 16; one menu look per skin

### Known Issues
- Over every preview the colour measure lists 333 (fills outside the five families, never swept; 23 icon buttons with an odd hover step, none in media); the nested corner reading lists 24 outside the tabs track. `_local/tmp/187-final-measure/`
- The media window asks the client for its listing twice (count line and listing)
- Nothing published; kol-fxr never opened in a browser

## Next Steps
1. His rulings: 8.2 (whether the 145 type reads that stay a skin's move onto Kolbox's roles) and 12.6 (the row band reads as texture)
2. His eye on the one search window in the other apps and on the media window drawing the page's views
3. Publish when he says; the `--kol-rung-*` aliases come out one release after
