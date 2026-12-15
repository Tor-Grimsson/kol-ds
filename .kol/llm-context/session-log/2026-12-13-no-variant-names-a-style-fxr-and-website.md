# Session: No variant names a Style, across kol-fxr and kol-website

**Date:** 2026-12-13
**Agent:** Claude Opus 5.5 (Grim)
**Summary:** kol-fxr and kol-website write no `variant="kolbox"`; KOL stops reading `kolbox` and `folio` as variants (unpublished); both repos on the latest KOL packages with every open ticket closed and every app checked in a browser.

## Changes Made

### This repo (kol-ds-ui)
- `packages/component/src`, `packages/shell/src` (37 files): every `THEME_WORDS` and `variant === 'kolbox'` check removed, their doc comments corrected; ColorPickerPopover's `kolbox`/`folio` builds and the internal `variant="folio"` passes gone. Old copies in `_local/retired/208-theme-word-alias/` (INDEX row).
- kol-component 0.442.0 and kol-shell 0.163.0 bumped with BREAKING changelog entries, **unpublished**.
- `docs/operations/01-release/04-retirements.md`: 48 prop rows out, History line in.
- `figma/*.figma.js`: three Code Connect examples on job names, the shared "no-op alias" comment corrected.
- `plan-2026-12-13-tracker-to-green.md` W3 built (via kol-fxr plan 99).
- Lobby: NoVariantKolbox, KolboxLightNeutral, KolRelease0437Breaking and NoVariantWordsWebsite receipts 🟢; three stale website receipts synced; KOL's PillAndTagNotKolbox closing note corrected (a chip's corner is 6, rule 9).

### Remote: kol-fxr (session log `2026-12-13-no-variant-names-a-style.md`, plan 99)
- KOL packages to latest; 315 `variant="kolbox"` on their job names; 7 primary main actions to `accent`, 16 secondary and 9 grey to `primary`; `LabeledControlSection` to `ControlSection` (23 files), RuleRow's `Section` to `ControlSection variant="inspector"`.
- Tickets closed: NoVariantKolbox, KolboxLightNeutral, KolRelease0437Breaking; queue empty.

### Remote: kol-website (session log `2026-12-13-kol-bump-and-frame-from-framework.md`)
- All five apps on the latest KOL packages; FoundryNextKolbox.jsx's 12 uses swapped; 17 primary buttons (web, metric, foundry and its `/a`, `/c` copies) to `accent`.
- web imports its frame (WebsiteLayout, TakeoverMenu, RouteLoader and contexts) from kol-framework again, his ruling in its ARCHITECTURE §9; the copy in `_local/retired/117-website-frame-copy/`.
- media and record vite configs pre-bundle `react-router-dom` and kol-folio's `react-syntax-highlighter` (both crashed after the bump).
- Tickets: NoVariantWordsWebsite filed and closed; the six Kolbox receipts done (tones, browser checks).

## Current State

### Working
- fxr: six screens, Kolbox and Default, dark and light, no console errors. website: web, media, record, metric, foundry load with no code errors.

### Known Issues
- web's Sanity calls refuse any dev port but 5173; record answers 401 signed out (both expected).

## Next Steps
1. Publish kol-component 0.442.0 and kol-shell 0.163.0 (his word).
2. KOL's gates and the tracker (his word), then see what of the 48 failing is left.
