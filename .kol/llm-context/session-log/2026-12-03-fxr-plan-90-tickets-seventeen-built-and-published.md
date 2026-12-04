# Session: fxr's plan 90 tickets, seventeen built and published

**Date:** 2026-12-03
**Agent:** Claude Fable 5.2 (main thread, kol-build-agent runs on Opus)
**Summary:** Seventeen kol-fxr lobby tickets (its controls review, plan 90) were built in the background, code only, published in three waves and closed with receipts. No Figma writes, on his word: "code only, we sync with figma later".

## Changes Made

### Published
- kol-theme 0.240.0 to 0.243.0, kol-component 0.395.0 to 0.398.0, kol-shell 0.137.0 to 0.138.0, kol-workshop 0.48.0 to 0.49.0

### Features Added
- Avatar `size="24"`, `ring`, `onRemove`; Button kolbox `lg` 32, `variant="field"`, `muted`; MenuTrigger `leading`, `chevron`, `size`; Menu `head`; AccountMenu `showName` and the 51 by 24 kolbox chip; Input `variant="bare"`; IconToggle `size="2xs"`, `tone="accent"`; OptionRow `description` and `--kol-option-row-*`; CloseButton `variant="media"`; TabsRow `orientation="vertical"` and tab `note`; TabsDocument `pinned`, `dragRegion`, `inset`; MediaTile `variant="pick"`; SwatchStack `onPick`; Tag's dismiss a named button
- New exports: `ButtonGrip`, `SliderStops`, `MenuHead`, `usePointerSort`
- Breadcrumb extended in kol-shell (it already shipped there), its look from `--kol-breadcrumb-*`
- An icon-only Button with accent, primary, secondary or inverted keeps its ground under kolbox
- ButtonSplit `iconOnly`: `iconSize`, `filled`, and on his ruling both hovers as `variant="tool"` (default, per half) and `variant="action"` (both halves)

### Files Modified
- `showcase/src/index.css` — the neutral accent override applies only with no theme variant set, so kolbox previews show their own accent
- `docs/operations/01-release/02-shipped-packages.md` — the four rows
- `lobby/` — seventeen tickets to `done/`, receipts in kol-fxr's outbox; the Button ticket's receipt carries a follow-up for 0.398.0
- Memory: `two-looks-in-use-are-two-variants`

## Current State

### Working
- All seventeen Acceptance lines measured in kolbox light and dark; screenshots in `_tmp/2026-12-03-*fxr-plan90/` and `_tmp/2026-12-03-batch5-amendments/`
- The inbox holds only the two library tickets

### Known Issues
- For his review, picked by the build: Avatar's ring on the ui line (faint in dark), the white x on the scrim, the `size="24"` key, the MenuTrigger label at 11/16/500, a bare Input with no focus line
- MediaLibrary keeps its private breadcrumb (kol-component cannot import kol-shell)
- Older gate findings unrelated to this work remain (CalendarWeek, ColorPickerPopover, LinkPreview, two missing previews, three frontmatter files)

## Next Steps
1. Figma sync of these seventeen changes, on his word.
2. The carried-over steps of the previous log: close the two library tickets, util's Cover relink.
