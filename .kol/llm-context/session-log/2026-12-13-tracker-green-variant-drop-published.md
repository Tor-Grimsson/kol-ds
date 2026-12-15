# Session: Tracker green, the variant drop published

**Date:** 2026-12-13
**Agent:** Claude Opus 5.5 (Grim)
**Summary:** Ran the tracker and gates on the unpublished variant drop, fixed four dead props the gates caught, published kol-component 0.442.0 and kol-shell 0.163.0; tracker 639 of 639 on.

## Changes Made

### Files Modified
- packages/component/src/molecules/AccountMenu.jsx, ParamBindDot.jsx, RailHeader.jsx — dropped the unread `variant` prop
- packages/shell/src/DocumentCapsule.jsx — dropped the unread `variant` prop
- packages/component/CHANGELOG.md, packages/shell/CHANGELOG.md — one line each for the dropped props (0.442.0, 0.163.0)
- docs/operations/01-release/02-shipped-packages.md — kol-component 0.442.0, kol-shell 0.163.0
- scripts/system-history.json, docs/documentation/00-overview/08-system-tracker.md — today's row names tracker-to-green W3
- plan-2026-12-13-tracker-to-green.md — DONE, W3 published

### Features Added/Removed
- `variant="kolbox"` and `variant="folio"` gone from KOL on npm (BREAKING)

## Current State

### Working
- Tracker 639 on, 0 failing, 0 unknown; all 46 gates clean
- kol-component 0.442.0 and kol-shell 0.163.0 on npm

### Known Issues
- The tracker's history keeps one row per day, so today's earlier 48-failing totals were overwritten
- To edit a history row's plan, edit scripts/system-history.json (or set SYSTEM_PLAN), never the page

## Next Steps
1. None open from this arc
