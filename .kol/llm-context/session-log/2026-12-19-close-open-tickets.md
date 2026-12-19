# Session: close the three open tickets

**Date:** 2026-12-19
**Agent:** Claude (Opus 5.5)
**Summary:** plan-2026-12-19-close-open-tickets done: kol-branding on the 12-17 release, Resume's PDF and applications in Folio, all three tickets closed.

## Changes Made

### Files Modified
- kol-branding apps and packages: 20 Button `tone` to `variant`, 51 KOL `size="sm"` to `xs`; IconToggle, ViewToggle and SegmentedToggle replaced by Toggle and ToggleGroup.
- kol-branding `packages/kol-resume/src/pages/KitPreview.jsx` takes `pages`, `role`, `company` as props.
- `packages/folio/src`: new `resumeData.js`, `resumeCheck.js`, `ResumeKit.jsx`, `ResumePdf.jsx`, `FolioSheet.jsx`, `ResumeApplications.jsx`; `FolioResume.jsx`, `FolioRoutes.jsx` (bare `/sheet/*`), `Folio.jsx` (Applications under Resume); README client contract (`pdf`, `links`, `sent`).
- `apps/folio`: stand-in Applications page dropped from `fixture/pages.jsx`; four application files and Icelandic study titles in the demo corpus.

### Features Added/Removed
- Published kol-styleguide 0.37.0, kol-resume 0.3.0, kol-folio 0.16.0.
- Closed KolRelease1217-branding, FolioResumeApplications, ResumeApplicationsAndPdf; receipts back to kol-ds-ui and kol-website.

## Current State

### Working
- kol-branding: 16 pages in light and dark, 0 KOL warnings, four builds exit 0 (pictures in `_local/tmp/314-branding-release/`).
- Folio demo: sheets ready in 1.1 to 1.8 s in English and Icelandic; an application made, listed, reopened and printed (`_local/tmp/315-folio-resume/`).
- Frozen install exits 0 in kol-branding and here.

### Known Issues
- Record's follow-up (bump to kol-folio 0.16.0, wire `pdf`, `links`, `sent`, retire `src/resume/`) is kol-website's, in its two receipts.

## Next Steps
1. kol-branding's `cli-identity` ticket, unplanned.
2. kol-growth, parked in plan-2026-12-19-kol-growth.md.

## Amended — 2026-12-19

- FxrTextAndHoverAfterRelease closed with kol-theme 0.299.0: kolbox control text `sm`/`md`/`lg` is `--kol-ui-text` (11) unless `data-density="comfortable"` (ramp, 14 at md); account chip photo ring back; joined ButtonSplit fills both halves and its open chevron is accent; `--kol-menu-edge` gone (no line round menus in dark); slider tracks 2 high, thumbs at -5px. Measured in `_local/tmp/316-fxr-text-hover/`.
- kol-folio 0.16.1: Resume's three Buttons on the grey fill (the variants gate stopped the theme publish); styles index refreshed; all 53 gates clean.
- Receipt to kol-fxr: bump kol-theme 0.299.0 and look.
