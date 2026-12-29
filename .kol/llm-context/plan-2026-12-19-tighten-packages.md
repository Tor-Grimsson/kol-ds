# Plan — tighten what KOL packages and exports

**Raised:** 2026-12-19, chat after the overnight run. Points verbatim: "Im just trying to tighten what we export and package"; "1 2 yes areed, retire. scrape send to kol branding."; "chess leave it"; on kol-growth: "its the page loader we made. we should check if fxr has this in labs, it probably does right?".
**Status:** ✅ DONE 2026-12-19. W1, W2 and W4 built, published and checked; kol-website closed 2.4; kol-deck deprecated on npm. W3 kol-growth moved to its own parked plan. Reviewed with Fable 2026-12-19. Edits made directly in kol-fxr, kol-monitor and kol-branding, no tickets (his word).
**Shape:** W › phase › list.
**Laws carried:** never delete, retire to `_local/retired/NNN-<what>/` with an INDEX row; a package version bump lands in the same edit as its change; a consumer is ticketed before an export it uses goes; deprecated names keep resolving until their tickets close (`docs/operations/01-release/04-retirements.md`); no git.
**How a phase closes:** on its measurable acceptance line. The look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## W1 — Packages this repo stops publishing

### 1.1 — kol-controls retired — ✅ built 2026-12-19
- `packages/controls` is in `_local/retired/285-kol-controls/`; `02-shipped-packages.md` marks it retired.
- kol-fxr's and kol-monitor's Fader only name kol-controls in a comment, so nothing there changed.
- Acceptance, read: import statements and package.json entries for `@kolkrabbi/kol-controls` across `~/dev/projects` (outside `_local`, `node_modules`): 0; `packages/controls` absent.

### 1.2 — kol-store retired — ✅ built 2026-12-19, both showcases build
- `packages/store`, the old showcase's four previews, usage pages and prints-store set, and the store docs are in `_local/retired/286-kol-store/`; the Store family is out of the old showcase's families and `place-families.mjs`.
- Its `@source` lines left `kol-sources.css`, the old showcase and apps/layouts; the docs and README no longer list it.
- Acceptance: import statements, `@source` lines and package.json entries for `@kolkrabbi/kol-store` in this repo outside `_local`: 0 (read, true); the old showcase and apps/showcase build (read at W4).

### 1.3 — kol-scrape moves to kol-branding — ✅ built 2026-12-19
- kol-branding `packages/kol-scrape` 0.2.0; this repo's copy is in `_local/retired/287-kol-scrape/`.
- Seen, not changed: apps/chess credits kol-scrape for the chess.com games and links to `packages/scrape` here. kol-scrape has no chess code, so the credit was already wrong (chess is left alone, his word).
- Acceptance, read: `packages/scrape` absent here; kol-branding's `packages/kol-scrape` present.

## W2 — What comes in from kol-branding, and what it lets go

### 2.1 — A4Pages comes home (the A4PagesCutsLines ticket) — ✅ built and measured 2026-12-19
- Measured: Folio's Kit A4 fits every section on one sheet, so it breaks nothing. A4Pages' own breaks on a two-column page in Chrome (`_local/trash/313-publish/a4synth.mjs`): 0 cut lines over 3 pages in English and 4 in Icelandic; cutting at full height would have cut 2 and 3.
- kol-component `organisms/A4Pages.jsx` (Unreleased): kol-styleguide's part with kol-website record's breaks; the `.kol-a4-*` rules are in kol-theme's `kol-components-organisms.css`.
- kol-styleguide 0.36.0 keeps `A4Pages` as a deprecated alias and drops its own A4 CSS; kol-resume 0.2.3's KitPreview imports kol-component's. Folio's Resume draws through that KitPreview, so it gets the fix with kol-resume 0.2.3.
- kol-branding's A4PagesCutsLines entry is closed as moved.
- Acceptance: KOL exports `A4Pages` (read, true); on Folio's Resume, a two-column treatment over three pages, text lines cut by a sheet edge: 0, in English and Icelandic (measured at W4, after the publish puts kol-resume 0.2.3 in Folio).

### 2.2 — ThemeTile and the PrintStudio alias retired — ✅ built 2026-12-19
- Both are out of kol-styleguide 0.36.0 (kol-branding `_local/retired/051-styleguide-leftovers/`); the brand app's print page imports `@kolkrabbi/kol-print/studio`.
- ThemeTile's Code Connect here is in `_local/retired/288-themetile-code-connect/`.
- Acceptance, read: imports of `ThemeTile` or `PrintStudio` from kol-styleguide across `~/dev/projects` outside `_local`: 0.

### 2.3 — kol-branding holds its three parts as local copies (his ruling 2026-12-19) — ✅ built 2026-12-19
- His words: "kol-branding doesnt need to move to folio, just disconnect from package? local copy?"; "icon browser kol branding can have local copy".
- Found in review: all three already live in kol-branding (kol-styleguide and kol-deck are its packages), so "local copy" is a move inside that repo, out of what it publishes.
- `DocumentLibrary.jsx` (with its `DocumentView`, `DocumentFiles`, `DocumentMarkdown`, `kindIcon`, `useFileQuickLook`) moves from kol-styleguide into `apps/brand/src/document/`; `IconBrowser.jsx` into `apps/lab/src/`.
- His word on kol-deck: "kol deck is outdatd, I dont want outdated packages." The package goes; it is not kept private.
- kol-deck's source moves to one local copy, `apps/brand/src/deck/`, which the hub's Decks and the presentation page (both in `apps/brand`) import by path. `fixtures/media-fixture`'s deck seed takes the few model helpers it uses (`text`, `rule`, `CHROME`, `DISPLAY`, `ROLE`, `newId`) into its own file.
- `packages/kol-deck` goes to kol-branding's `_local/retired/`, and its `@source` lines and package.json entries go with it.
- Built: DocumentLibrary in `apps/brand/src/document/`, IconBrowser in `apps/lab/src/`, the deck editor in `apps/brand/src/deck/` (the hub and presentation import it by path, `pptxgenjs` added to the brand app), the media fixture's own `slideDoc.js`; kol-branding `_local/retired/052-kol-deck/` and `053-styleguide-documents-icons/`. The brand app and lab builds wait for W4's install.
- Acceptance: kol-styleguide's `src/index.js` exports of `DocumentLibrary` and `IconBrowser`: 0 (read, true); `packages/kol-deck` absent and `@kolkrabbi/kol-deck` named in kol-branding's `apps/`, `fixtures/` and `packages/`: 0; the brand app and the lab build.

### 2.4 — record lets go of DocumentLibrary and kol-deck (kol-website) — ✅ closed by kol-website 2026-12-19 (`RecordOffDocumentLibraryAndDeck`)
- His words: "kol deck, record doesnt need it, they can use folio".
- One ticket to kol-website. Record's `/business` (`src/brand/pages/BusinessDocs.jsx`, DocumentLibrary and DocumentView) is drawn as a Folio shelf.
- Found in review: Folio has no decks, only shelves and Print. So record's Decks page (`src/brand/pages/SlideDecks.jsx`, its sidebar row, `decksStore.js`) is retired, not moved; slides are made in fxr. The decks API (`apps/media/functions/api/decks.js`) is theirs to keep or retire.
- The same ticket: record's `src/resume/Pages.jsx` goes for kol-component's `A4Pages`, which closes FolioResumeApplications part 3.
- Acceptance: the ticket closed; imports of `DocumentLibrary`, `DocumentView` and `@kolkrabbi/kol-deck` in kol-website: 0.

### 2.5 — the published names go — ✅ done 2026-12-19
- kol-website closed 2.4; no repo imports kol-deck or DocumentLibrary; kol-deck 0.4.4 deprecated on npm.
- After 2.4: kol-styleguide publishes without DocumentLibrary and IconBrowser (BREAKING in its changelog), and `@kolkrabbi/kol-deck` gets an npm deprecation note.
- Built here: the fixture's decks are in `_local/retired/289-media-fixture-decks/`; its test passes (`notes: ok`).
- Here, `apps/media-fixture` read `@kolkrabbi/kol-deck` 0.4.3 from npm (`deckSeed.js`, `library.js`, `client.js`, `libraryTools.jsx`): its deck seed and Decks tool go to `_local/retired/`.
- Acceptance: imports of `@kolkrabbi/kol-deck` across `~/dev/projects` outside `_local` and `node_modules`: 0.

## W3 — kol-growth — moved out 2026-12-19 to `plan-2026-12-19-kol-growth.md` (parked)

## W4 — Publish (his /upig)

### 4.1 — KOL first, then kol-branding, then the lockfiles — ✅ done 2026-12-19
- Published: kol-icons 0.83.0, kol-theme 0.298.0, kol-component 0.457.0, kol-hardware 0.13.6, kol-dashboards 0.26.0, kol-shell 0.174.0, kol-folio 0.15.0; from kol-branding kol-styleguide 0.36.0, kol-resume 0.2.3, kol-scrape 0.2.0. kol-controls and kol-store carry npm deprecation notes.
- The full validate ran first: 9 gates failed and were fixed (DashboardWall's colour roles, the fused Dropdown's padding in every skin, A4Pages off the showcase with a reason, the sheet's shadow allowed, PriceDisplay.mdx and two renumbered family pages retired, placements, system, families and styles regenerated, a lone `domain/store` tag); then all 53 clean.
- kol-branding: every app and package moved to the new KOL, lockfile refreshed, brand, lab, site and workspace build. Both showcases here build.
- His `pnpm install` refreshed this repo's lockfile; 2.1 measured after it.
- KOL: kol-component as 0.457.0 and kol-theme as 0.298.0, the numbers kol-styleguide 0.36.0 and kol-resume 0.2.3 name as peers. They ride with the code plan's publish (plan-2026-12-16-small-kol-code).
- kol-branding: kol-scrape 0.2.0, kol-styleguide 0.36.0, kol-resume 0.2.3. npm deprecation notes on kol-controls (use kol-hardware) and kol-store.
- Both `pnpm-lock.yaml` files are stale: three workspace packages left here and one arrived there. Refresh both after the publishes, or the deploy's frozen install fails.
- Then the plan's one check: the builds of 1.2 and 2.3, and 2.1's measurement on Folio's Resume.
- Acceptance: the five versions on npm; `pnpm install --frozen-lockfile` exits 0 in both repos; 1.2's and 2.1's open lines read and true.

## Not in this plan

- kol-chess stays as it is (his word).
