# Session: After the fold — showcase caught up, the library cleaned to a 0 audit

**Date:** 2026-12-03 (session began 2026-12-02)
**Agent:** Claude (Opus 5.5); builds by kol-build-agent, Figma by kol-figma-agent
**Summary:** `plan-2026-12-02-after-the-fold.md` W1 and W2.1 built; `❖ library--kol-ds-ui` taken to 0 audit errors, 0 layout faults and 0 dead instances on every page; LibraryWebsiteMetricsBehindCode built.

## Changes Made

### Files Modified
- `showcase/src/nav/classification.js` — MenuItem, MenuList, MenuKolbox, MenuFolio classified (Vercel roster fix).
- `showcase/src/**` — 94 dead `variant="kolbox|folio"` uses out of 35 files; `lib/PreviewCard.jsx` gains a Default/Kolbox theme switch on the preview only.
- `packages/component/src/molecules/Modal.jsx` — alert has no Cancel; kol-component 0.395.0 published, ConfirmCancelHasNoGround closed.
- `figma/*.figma.js` — Code Connect enums follow the library's new true/false toggles and QuantityInput `controls`; not republished.
- `~/.claude/skills/kol-figma/scripts/audit.js` — exemptions on his ruling (code wins): PlaybackBar readouts, SpecimenLive/Spec and Table rows ruled by hairlines; util doc rows. `nesting-check.js` compares other-library masters by key.
- `lobby/inbox/LibraryWebsiteMetricsBehindCode.md` — resolution written, row by row.
- `plan-2026-12-02-after-the-fold.md` — status line.

### Library (Figma)
- Every kolbox, folio and float master, variant and collection out of the pages; 11 `kolbox-*` collections renamed to the code's names.
- Layout: sections in one row, frames in one column, nothing out of bounds or nested. Radius + effects merged into `Sizes + effects`; Kolbox Icons, the float set sheet and dead float examples to `_trash`.
- Inside masters: ~630 renamed instances reset, 17 two-option lists made true/false toggles, Grid/Column doc layers gone, 1,462 local doc parts swapped to library--util, ~500 dead float/kolbox copies swapped to their live set (float is a theme), dead icons swapped per the code's aliases. Restored masters: SettingsGrid, AppFloatNav, FloatActionMenu, Timecode, MenuFloat, MenuFloatRows, `_Knob`.
- Ticket build: Heatmap, CalendarHeatmap, CalendarScale, MenuFilter, MenuDatePicker, MenuMore new; 14 masters fixed in place.

## Current State

### Working
- Full audit, nesting check, layout counts and dead-master count are 0 on every page except `_trash`.

### Known Issues
- For his review: toggle names picked from the code's non-default prop values; Tab size as an `sm` toggle; 11 doc parents left as plain frames; a FoldIndicator vector drawn from SplitToolButton's SVG; float copies now show the default look.

## Next Steps
1. His publish of `❖ library--kol-ds-ui`, then close LibraryKolboxBehindCode and LibraryWebsiteMetricsBehindCode.
2. Drop the fold's aliases after 2026-12-29.
