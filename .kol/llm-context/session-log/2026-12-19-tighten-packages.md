# Session: Tighten what KOL packages

**Date:** 2026-12-19
**Agent:** Grim (Opus 5.5)
**Summary:** plan-2026-12-19-tighten-packages: kol-controls and kol-store retired, kol-scrape moved to kol-branding, A4Pages into kol-component with line-safe breaks, kol-styleguide trimmed; nothing published.

## Changes Made

- Retired here: `285-kol-controls`, `286-kol-store` (with the old showcase's store previews, usage pages, prints-store set and the store docs), `287-kol-scrape`, `288-themetile-code-connect`.
- kol-component (Unreleased, to publish as 0.457.0): `organisms/A4Pages.jsx`, kol-styleguide's A4Pages with kol-website record's breaks; exported; inventory row.
- kol-theme (Unreleased, to publish as 0.298.0): `.kol-a4-*` in `kol-components-organisms.css`; kol-store's `@source` lines out of `kol-sources.css`.
- Docs: package topology, tiers, taxonomy, families index, compositions index, manifest tree, README; shipped-packages marks the three packages.
- kol-branding (its own log): kol-scrape 0.2.0, kol-styleguide 0.36.0, kol-resume 0.2.3; `A4PagesCutsLines` closed; outbox receipt updated.

## Current State

### Known Issues
- kol-styleguide 0.36.0 and kol-resume 0.2.3 name kol-component 0.457.0 and kol-theme 0.298.0: the publish must use those numbers.
- apps/chess credits kol-scrape for the chess.com games and links to `packages/scrape`; the credit was already wrong and is left (chess untouched).
- The npm deprecation notes for kol-controls and kol-store wait for the publish.

## Next Steps
1. His rulings on plan 2.3 (DocumentLibrary, IconBrowser, kol-deck are in use) and the parked W3 (kol-growth).
2. /upig: KOL first, then kol-branding's three.

## Amended — 2026-12-19

- Plan reviewed with Fable: 2.3 to 2.5 and W4 (the publish and both lockfiles) added; kol-deck retired, not kept private (his word).
- apps/media-fixture's decks retired (`_local/retired/289-media-fixture-decks/`); its test passes.
- Ticket `RecordOffDocumentLibraryAndDeck` filed to kol-website, with its receipt here; A4PagesCutsLines' receipt marked closed.
- Published (his /upig): kol-icons 0.83.0, kol-theme 0.298.0, kol-component 0.457.0, kol-hardware 0.13.6, kol-dashboards 0.26.0, kol-shell 0.174.0, kol-folio 0.15.0, and kol-branding's kol-styleguide 0.36.0, kol-resume 0.2.3, kol-scrape 0.2.0; kol-controls and kol-store deprecated on npm. Nine validate gates fixed first. kol-branding on the new KOL, its four apps build; both showcases build here. This repo's install waits on pnpm's 24-hour gate for kol-resume 0.2.3.
- His `pnpm install` refreshed the lockfile. A4Pages measured: Folio's Kit A4 breaks nothing (each section fits a sheet); on a two-column page, 0 cut lines over 3 pages (English) and 4 (Icelandic), where cutting at full height cuts 2 and 3. Open: kol-website's ticket, then 2.5's last step; W3 parked.

## Amended — 2026-12-19

- HardwareButtonTone closed: kol-hardware 0.13.7, all 17 Buttons on `variant` (no dev warning on a rack); receipt to kol-fxr.
- BrowseViewSwitchLook closed: kol-component 0.458.0 ToggleGroup `icons` (ButtonGroup's joined icon look, keeps aria-pressed and arrow keys) with a showcase Icons example; kol-shell 0.175.0 BrowseControls uses it; checked in the showcase in light and dark; receipt to kol-fxr.
- kol-website moved RecordOffDocumentLibraryAndDeck to done, so 2.5's kol-deck npm deprecation can go next.
