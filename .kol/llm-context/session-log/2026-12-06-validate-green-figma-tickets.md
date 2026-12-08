# Session: Validate green, three fxr tickets, icon sizes split, tooltip in rail heads

**Date:** 2026-12-06
**Agent:** Claude (Opus 5.5), MBP
**Summary:** `pnpm validate` from 23 of 40 failing to all clean, six packages published; the Figma library catches up with three fxr tickets and splits its icon sizes; tips in a rail's head open under; kol-component 0.413.0.

## Changes Made

### Files Modified
- `.kol/llm-context/plan-2026-12-06-validate-green.md` — written and BUILT; phase log `docs/operations/09-phase-log/2026-12-06-validate-green.md`.
- ~120 component header comments, ~46 vault docs, 19 aliases dropped (to `_local/retired/152-aliases-dropped/`), code fixes (native titles to Tooltip, radii on the scale with `--kol-radius-3`, `-14`, `-20`, dd-trigger press rules), seven new previews, nine gate scripts corrected for misreads.
- Every `packages/*/package.json` — `prepublishOnly` runs `scripts/validate-all.mjs`.
- `scripts/lib/consumer-roots.mjs` (new) — the usage and token miners read every `kol-*` repo beside this one (`kol-apps/` is gone); the three mined files and `styling.json` regenerated.
- `figma/` — 36 kolbox files folded and moved to `_local/retired/153-figma-kolbox-files/`, 28 with no code to `154-figma-code-gone/`, two float files to `155-figma-float-files/`; every file reads only its live set's properties; PanelShell and EditorShell files new.
- `packages/component/src/utilities/Popover.jsx`, `molecules/RailHeader.jsx`, `organisms/SettingsPanel.jsx` — `[data-rail-head]`: a tip there opens under.
- `docs/operations/04-content-pipeline/01-sources.md`, `01-release/02-shipped-packages.md`, `01-release/04-retirements.md` (Incidents table), `01-release/INDEX.md`.

### Features Added/Removed
- Published: kol-theme 0.258.0, kol-icons 0.82.0, kol-component 0.412.0 then 0.413.0, kol-framework 0.79.0, kol-shell 0.143.0, kol-dashboards 0.19.1.
- Figma library (not published, his click): radius 3, 14, 20; Avatar icon middle, Tag tertiary, Button lg narrow label; PanelShell, EditorShell, LayerRow, RailHeader set; the 37 fxr gaps; `settings-sliders` icon; icon sizes split, `kol-components-atoms` 8 to 24 and new `kol-components-atoms-lg` 32, 40, 48, ButtonSplit at 32.
- Tickets: FigmaKolboxFilesFoldIn and TooltipRailHeadOpensUnder closed with receipts; FigmaAvatarTagButtonCatchUp and FigmaLibraryGapsFxrScreens 🟠 until the library publish.

## Current State

### Working
- `pnpm validate` all 40 clean, `pnpm build` green; a failing gate stops a publish.

### Known Issues
- The library is unpublished.
- 46 of 271 `figma/` rows have no live set; 369 of 1007 `figma/icons/` rows point at missing nodes.
- Stroke at icon sizes 22 and 32: Figma 1.375 and 2, the code's hairline 1.

## Next Steps
1. He publishes the library; both Figma tickets go 🟢 with receipts to kol-fxr.
2. His call on the hairline stroke at 22 and 32 in Figma.
3. Parked, own sessions: a kolbox version of media; finalise folio for kol-website's record.

## Amended — 2026-12-06

- Library published by him; FigmaAvatarTagButtonCatchUp, FigmaLibraryGapsFxrScreens and FigmaLibraryGapsSecondPass closed with receipts (second pass: Button `tone`, ButtonSplit `ghost` and `action`, LabeledControlSection `rail`, Tag `row`, ColorInputRow actions, RailHeader sm title slot; `figma/MenuTrigger` and `RailSwitcher` written). fxr keeps three overrides of its own.
- `plan-2026-12-06-tg-fonts-woff2.md` BUILT: kol-theme 0.259.0 loads TG Rot (with its drawn italic, new) and Malromur as woff2 from the Glyphs export `kol-foundry/tg-collection/web/`, ttf as fallback; old ttf to `_local/retired/156-tg-ttf/`; `03-typography.md` § Font files holds dates, hashes, the font users and the update steps. TgFontsServedAsTtf closed; woff2 tickets to kol-fxr, kol-atlas, kol-hq, kol-branding.
- Parked in AGENT-CONTEXT Later: a kolbox version of media; finalise folio for kol-website's record.
