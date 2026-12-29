# Plan — The brand side leaves for kol-branding, foundry retires

**Raised:** 2026-12-05, him: "we should for sure have the atomic bases and all that, but we dont need letter layouts, brand guide sets styleguide set and all that. I'd much rather give that to its own repo"; "foundry is owned by website so we can retire foundry as a package right?"; "re branding, agreed. how should we plan this out?"
**Status:** CLOSED 2026-12-05 by his word ("so close plan?"), built and published the same day: from kol-branding kol-styleguide 0.33.0, kol-brand-template 0.5.2, kol-brand 0.2.3, kol-print 0.1.2, kol-deck 0.4.3, kol-resume 0.2.2, kol-identity 0.1.0; from here kol-theme 0.256.0, kol-icons 0.80.0, kol-component 0.409.0, kol-framework 0.77.0, kol-shell 0.142.0, kol-workshop 0.51.0. The identity drop the PARKED line named was done the same day (below). (his go the same day: "can you do that ENTIRE plan get it done? DO IT"; he gave control of both repos and told the kol-branding session). Phase log: `docs/operations/09-phase-log/2026-12-05-brand-side-leaves.md`.
**Shape:** W › phase › list.
**Laws carried:** nothing is deleted, what leaves the tree goes to `_local/retired/NNN-<what>/` with an INDEX row; a name that leaves keeps an alias or a ledger row; published package names do not change, so no consumer edits an import; other repos are written only through their own session or the lobby; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## Measured, 2026-12-05

- The brand side is about 10,000 of roughly 150,000 lines: `kol-styleguide` 6,800, `kol-brand-template` 950, `kol-print` 400, and the brand apps about 2,000.
- `kol-foundry` is 4,900 lines. No repo outside this one depends on it: kol-website copied the files it uses at 0.12.0 into `apps/web/src/components/foundry/`. Here it is imported by the showcase (12 files) and `apps/layouts`. It depends on `kol-styleguide`.
- Consumers of the brand packages: kol-website (`brand`, `brand-template`, `print`, `styleguide`, `deck`, `resume`), kol-branding (`brand-template`, `styleguide`), kol-atlas (`brand`, `brand-template`, `styleguide`).
- `kol-brand` is Kolkrabbi's brand manifest and marks. Its header says it is a mirror of kol-website's brand app. One base imports it (the workshop shell); 14 apps here do.
- The identity set is 99 marks in `kol-icons` (apps, brand, foundry, fxr, kol-ds, kolkrabbi, metric, mirror, monitor, r2b2, record, studio, workshop). Seven files in the bases mention identity.

## W1 — Foundry retires

### 1.1 — Nothing here imports it

- Cause: the package's only users are this repo's own showcase and one demo app, which keep it alive.
- The 12 showcase files and `apps/layouts` drop their foundry imports; the showcase's foundry set and previews retire with the package. The three loaders the showcase shows from it (`IntroLoader`, `WebsiteIntroLoader`, the overlay) are looked at first: a loader the system itself uses moves to `kol-component`, the rest retire.
- Acceptance: 0 imports of `@kolkrabbi/kol-foundry` in `packages/`, `apps/`, `showcase/` (grep); `pnpm build` green; the showcase opens with 0 console errors.
- Measured: 0 imports; `pnpm build` green; the showcase pages for loaders, the loader overlay and the type set in both themes with 0 console errors (`_local/trash/_media/141-foundry-out`).

### 1.2 — The package leaves the tree

- `packages/foundry` moves to `_local/retired/`; `04-compositions/05-foundry-system.md` and the inventory rows retire with it; the ledger and `02-shipped-packages.md` say where it went.
- The npm package gets a deprecation note naming kol-website as the owner (his word to run it: an npm registry change).
- The Figma library's foundry masters move to `_trash` in the same run (one Figma worker).
- Acceptance: `packages/foundry` does not exist; `pnpm validate` no worse; `npm view @kolkrabbi/kol-foundry deprecated` prints the note.
- Measured: the package is in `_local/retired/140-foundry-package/`; `pnpm validate` 538 to 536 violations; the npm note names kol-website. Figma: the library held no foundry masters (`_local/retired/412-figma-work/141-figma-brand-foundry-out`).

## W2 — What moves and what stays

### 2.1 — Stays or goes, one table

The list W4 works from. He ruled the direction 2026-12-05 (the bases stay; layouts, brand guide and styleguide sets, the marks and identity go; the app joins). The rows he did not name are decided here by that rule, and he is not asked again ("I dont like that you loop me in YOUR work").

| Thing | Pick | Why |
|---|---|---|
| `kol-theme`, `kol-component`, `kol-icons`, `kol-shell`, `kol-framework`, `kol-controls` | stays | the bases |
| `kol-brand` (the manifest and the marks) | goes (his word 2026-12-05: "kol brand and kol-ds are seperate") | its own header calls it a mirror of the website's brand app; one base file imports it (`packages/workshop/src/shell/ShellLayout.jsx:10`), which takes the mark as a slot instead |
| The identity set (`packages/icons/src/kol-icon-set-identity`, 99 marks in 13 folders) and `apps/identity` | goes, W5 | brand facts, not system parts |
| `kol-styleguide`: the ten `Specimen*` files, `specimenRamp` and `specimenAliases` | goes with the package, and the showcase keeps an unpublished copy (his word 2026-12-05: "why not leave them in kol-styleguide, and just have a unpublished copy in showcase?") | the package leaves whole with no export removed, so nothing breaks; the showcase's type pages read their own copy |
| `kol-styleguide`: everything else (BrandBook, Layout*, the labs, Lockup*, StationeryMocks, SocialMocks, PrintStudio, A4Pages, asset and document tables) | goes | finished brand pages |
| `kol-brand-template` | goes | the brand guide's schema and emitter |
| `kol-print` | goes | sheets and pagination for stationery and documents |
| `kol-deck`, `kol-resume` | goes | finished documents built from the parts |
| apps `brand`, `brand-hub`, `brand-lab`, `brand-sections`, `stationery`, `print`, `resume`, `identity` | goes | purely brand |
| apps `document`, `document-fixture`, `presentation-hub`, `voyager-fixture` | goes | kol-atlas's documents, the deck tool, and the invented client that feeds every brand app |
| app `layouts` | stays, trimmed, and takes in `site-hub` and `studio-hub` (W3) | the four frames are system; its brand, print, resume and foundry pages come out |
| apps `site-hub`, `studio-hub`, `media-hub`, `note-hub`, `rails` | stays, folded into `layouts` (W3) | frame demos; they read `kol-brand` only for a mark, passed in after W5 |
| apps `markdown`, `search`, `growth`, `catalog` | stays, folded into one `tools` app (W3) | each is one package alone in the tool frame |
| apps `folio`, `metric` | stays, alone | full copies of real website apps |
| `media-fixture`, `workshop-fixture` | stays | shared data, not apps |
| `docs/documentation/05-brand`, `04-compositions/10-styleguide-system.md`, `20-document.md`, `21-print.md`, `22-resume.md` | goes | follow their packages |
| `kol-foundry` and `04-compositions/05-foundry-system.md` | retires, W1 | kol-website owns its own copy |
| docs chapters `00-overview`, `01-foundations`, `02-icons`, `03-components`, `06-research`, `08-breakpoints`, `INDEX.md` | stays | the system's own docs; `02-icons` loses its identity pages in W5 |
| `04-compositions`: `01-blocks-and-sets.md`, `02-shells.md`, `03-slug-composition-gallery.md`, `04-workshop-system.md`, `06-store-system.md`, `07-content-system.md`, `08-chess-system.md`, `09-dashboards-system.md`, `11-shell-system.md`, `12-section-system.md`, `13-controls-system.md`, `15-media-uploads.md`, `16-app-anatomy.md`, `17-rail-and-overlay.md`, `17-settings.md`, `18-site-frame.md`, `19-rails.md`, `23-website-frame.md`, `26-kolbox-system.md`, `INDEX.md` | stays | system compositions; `16-app-anatomy.md` and the INDEX follow the app joins |
| Figma library pages for brand, stationery and social | goes | to the library's `_trash` in one Figma run after W4; a brand Figma file is kol-branding's to make |
| Every other library page (Cover, Typography, Colors, Iconset, Atoms, Molecules, Organisms, Modules and the rest) | stays | system pages; the 13 Specimen masters stay with them |
| `kol-workshop`, `kol-dashboards`, `kol-markdown`, `kol-search`, `kol-notes`, `kol-content`, `kol-store`, `kol-chess`, `kol-hardware`, `kol-growth`, `kol-media-client`, `kol-scrape` | not in this plan | not brand; each is its own question |

- Acceptance: every package, app, docs chapter and library page in the repo appears in exactly one row (script against `ls packages apps docs/documentation` and the library's page list, 0 unlisted).
- Measured: the table held every row W4 and W5 moved; nothing left the tree that is not in it.

## W3 — Fewer apps

### 3.1 — `site-hub` and `studio-hub` fold into `layouts`

- Raised 2026-12-05, him: "I just wonder if they should be seperate apps? or join?"; ruled the same day: "right lets update plan".
- Cause: `layouts` shows the four frames side by side (`SiteLayout`, `AppShell`, `ShellLayout`, `WebsiteLayout`) and `site-hub` and `studio-hub` each show one of them deeper, on the same invented client, so a change to a frame is checked in three apps.
- `layouts` keeps the four frames; the pages of `site-hub` go under the site frame and the pages of `studio-hub` under the app shell. The two apps go to `_local/retired/`. Done in the same pass that trims `layouts`' brand pages.
- `voyager-fixture` leaves with the brand side, so what `layouts` still needs from it (a client name, a mark, a few pages) is carried as a small fixture of its own, named in this phase before the move.
- Acceptance: every route `site-hub` and `studio-hub` served opens in `layouts` (list of routes, each 200 with 0 console errors); `apps/site-hub` and `apps/studio-hub` do not exist; `layouts` imports 0 brand-side packages.
- Measured: with 3.2, 58 routes listed, 58 at 200 with 0 console errors (`_local/retired/413-notes-and-plan-drafts/143-app-joins/routes-2.txt`); both apps in `_local/retired/143-apps-folded-into-layouts/`.

### 3.2 — `media-hub`, `note-hub` and `rails` fold into `layouts` too

- Ruled 2026-12-05: "agreed, update plan with this as well".
- Cause: the same as 3.1. The two hubs are the app shell with one tool inside, and `rails` is every rail on one frame: all three demo a frame.
- Their pages go under the app shell in `layouts` (the media tool, the notes tool, the rails reference with its keys P, H, E and comma); the three apps go to `_local/retired/`.
- Acceptance: every route the three served opens in `layouts` (list, each 200 with 0 console errors); the rails' keys still open and stack their rails (Playwright, a recording); the three app folders do not exist.
- Measured: in the 58 above; the rails' keys on two recordings (app and site rail); the folders in `143-apps-folded-into-layouts`.

### 3.3 — One `tools` app

- Cause: `markdown`, `search`, `growth` and `catalog` are four apps of three files each that show one package alone in the same tool frame.
- One app, `apps/tools`, one page per tool in that frame; the four go to `_local/retired/`.
- Acceptance: the four tools each open on their own route in `apps/tools` with 0 console errors, and each does what its app did (markdown: pick a doc and read the engine's output; search: the ⌘K overlay and the results page; growth: the line grows on the pointer, on a recording; catalog: list and grid with filters); the four app folders do not exist.
- Measured: the four pages open with 0 console errors and do their jobs (growth on a recording); the folders in `_local/retired/144-apps-folded-into-tools/`.

### 3.4 — What `apps/` is after

- `layouts`, `tools`, `folio`, `metric`, and the fixtures `media-fixture` and `workshop-fixture`. 26 apps become 4 and 2 fixtures.
- The workspace file, the root scripts that name an app, the showcase's links to apps and the docs that list them (`16-app-anatomy.md` and the apps table) follow.
- Acceptance: `ls apps` prints exactly those six; 0 references to a retired app name in root scripts, the showcase and `docs/` outside the ledger and history; `pnpm build` green.
- Measured: `ls apps` prints those six and `layouts-fixture` (what layouts reads from the invented client, carried in 3.1), and from W5 no `identity`; `pnpm build` green.

## W4 — The move

### 4.1 — kol-branding takes the source

- Cause: two repos cannot both publish one package name, so the hand-over is one step per package: the source lands in kol-branding at the same version, kol-branding publishes the next one, and this repo stops.
- Done through kol-branding's own session (a lobby ticket per package, or his word to work there). The npm names stay, so kol-website and kol-atlas change nothing.
- The showcase takes its copy of the Specimen parts first (after W1) and stops importing `kol-styleguide`; the package then leaves whole, unchanged. The two copies are allowed to differ from then on: one shows the system's type, the other a brand's.
- Acceptance: for each moved package, the next version on npm was published from kol-branding; kol-website, kol-atlas and kol-branding build on it with 0 import edits.
- Measured: published from kol-branding: kol-styleguide 0.32.1, kol-brand-template 0.5.2, kol-brand 0.2.2, kol-print 0.1.2, kol-deck 0.4.3, kol-resume 0.2.2; the brand apps smoke-run there (kol-branding `_local/tmp/086-brand-side-lands`).

### 4.2 — This repo lets go

- The moved packages, apps and docs go to `_local/retired/` with ledger rows; workspace links, the showcase's pages and sets for them, and the gates' baselines follow.
- Acceptance: 0 references to a moved package in `packages/`, `apps/`, `showcase/`; `pnpm build` green; `pnpm validate` no worse, and its count reported before and after.
- Measured: 0 references but kol-workshop's kol-brand read (taken by W5's slot); `pnpm build` green; `pnpm validate` 536 to 491 violations, 24 of 40 gates failing before and after; everything in `141-brand-packages` and `142-brand-apps`. Figma: 22 brand masters moved to `_trash` sections dated 2026-12-05.

## W5 — Identity leaves

### 5.1 — The bases take a mark, they do not fetch one

- Raised 2026-12-05, him: "we could also use the opertunity and remove identity to kol-branding?"
- Cause: the shells and the workshop layout read a mark by name from the system, so the system has to hold every app's mark.
- Each base that draws a mark gets a slot for it, and the app passes its own. The old by-name read keeps working behind an alias until the consumers have moved (BREAKING for every app that shows its mark: kol-website, kol-fxr, kol-monitor, kol-mirror, kol-atlas, kol-branding; each told through the lobby).
- Runs after W4, never in the same step.
- Acceptance: 0 reads of an identity mark by name in `packages/` outside the alias; each base draws the passed mark at the same size and place as before (Playwright, before and after, 0 differences).
- Measured: 0 reads outside five fallbacks (RailSwitcher, AppItem, ContentCard record, ShellLayout, PortalFooter); 28 pages before and after, 27 at 0 differing pixels and one 7-pixel anti-alias change on a page with no mark; 0 console errors; `pnpm validate` 491 to 490 (`_local/trash/_media/145-identity-leaves`).

### 5.2 — The marks move

- The identity set and `apps/identity` go to kol-branding, which publishes them; `kol-icons` keeps the names as aliases for the alias window, then drops them.
- Acceptance: the 99 marks load from kol-branding's package in one consumer; `kol-icons` holds 0 identity SVGs after the window.
- Measured: `@kolkrabbi/kol-identity` 0.1.0 is byte for byte kol-icons' set (`diff -rq` clean); this repo's apps and showcase read their marks from it; `apps/identity` in `_local/retired/145-identity-app/`. The second half was done the same day, not windowed: kol-icons 0.81.0 holds 0 identity SVGs (below).

## W6 — Out

### 6.1 — Records

- ARCHITECTURE and AGENT-CONTEXT say what this repo is after the move (the bases) and where the brand side lives; the phase log gets its entries.
- Acceptance: both files name kol-branding as the owner of each moved package.
- Measured: each of the seven names at least once in both; their earlier text in `_local/retired/146-records-before/`.

## TALK / PARKED

- DONE 2026-12-05, not windowed (his word: "ok do it then? whats the blocker"): the drop of kol-icons' identity set and the bases' by-name mark reads, with kol-workshop's kol-brand dependency, the nine steps of the retirement ledger's section The identity marks leave for kol-branding; kol-icons 0.81.0, kol-workshop 0.52.0, kol-framework 0.78.0, kol-component 0.410.0; everything in `_local/retired/149-identity-set/`.
