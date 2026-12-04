# Plan — the public folder

**Raised:** 2026-12-03, his message after the `_local` sort. Points verbatim:
P1 "public/favicon vs public/touch-icons vs public/svg vs public/apps. in /front-door doesnt there only exist one identity folder?"
P2 "public/images, public/kol-images, public/kol-vector, public/previews. this cant be used anywhere at this point or?"
P3 "public/open-questions this must be trash?"
P4 "please read public folder again and scrutinise ... wrap solution to /p"
Earlier the same day, on fonts: P5 "this is a mess, we dont need all this?" and P6 "all tg-typefaces should be 'tg-typefaces' or 'tg-foundry'" (P6 is built: one folder `tg-typefaces`, the foundry's latest files).
**Status:** built, 2026-12-03.
**Shape:** W › phase › list.
**Laws carried:** ONE `public/` at the repo root (ARCHITECTURE §7); nothing is deleted, what leaves goes to `_local/retired/NNN-<what>/` with its index row; the identity system is the icon package's (ARCHITECTURE §2); packages ship raw source and the consumer serves fonts and assets; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is in `public/` today (read 2026-12-03, 41 MB)

Every folder was traced to the code that loads it (apps, packages, showcase, scripts, `vercel.json`).

| Folder | Files | Size | Loaded by | Verdict |
|---|---|---|---|---|
| `favicon/` | 2 | 16 K | `favicon-kol-ds.svg`: all 22 apps and the showcase. `favicon.svg`: kol-framework and one showcase file | copies of the identity set |
| `svg/` | 2 | 24 K | `favicon.svg` (the same file a third time): `apps/identity`. `logo.svg`: three showcase files | copies; `logo.svg` has no source in the identity set |
| `touch-icons/` | 7 | 64 K | showcase `index.html`, `kol-ds.webmanifest`, `apps/identity` | older renders (9 Oct) of the kol-ds identity; 6 of 7 differ from the set's current files |
| `apps/` | 16 | 84 K | 4 app icons: 10 apps. 12 manifests: 8 linked, 4 linked by nothing (`curves`, `media`, `note`, `presentation`; those apps are gone) | one shared app icon that is not in the identity set, plus manifests |
| `og/` | 2 | 44 K | `kol-ds-og.png`: showcase `index.html`. The `.svg`: nothing | differs from the set's `og.png` |
| `fonts/` | 133 | 9.4 M | theme and previews; 20 files loaded by nothing | see W3 |
| `images/` | 5 | 616 K | nothing (the name only appears in a CSS comment) | unused |
| `kol-images/` | 8 | 4.3 M | `tt-01` to `tt-07`: four showcase sets. `radar-ascii.png`: nothing (media-fixture has its own copy) | 7 used, 1 unused |
| `kol-vector/` | 20 | 108 K | 4 files (`form-02`, `05`, `09`, `13`): `ColorLab` in kol-styleguide. 16: nothing | 4 used, 16 unused |
| `previews/` | 188 | 26 M | `modules/` (65): `apps/studio-hub`. `patches/` and `racks/` (88): one old open-questions round (2026-10-24). `fx/`, `variants/`, `chromes/` (35, 14 M): nothing | see W2 |
| `open-questions/` | 3 | 24 K | the 2026-10-30 open-questions round page | used by an old round page |
| `library/` | 3 | 356 K | `apps/folio` | used |
| `thumbnails/` | 1 | 8 K | nothing | unused |
| `robots.txt`, `sitemap.xml`, `kol-ds.webmanifest` | 3 | | the showcase | used |

Answers to his questions. P1: `/front-door` names no single identity folder; it reads whatever the app's `public/` has. The one home of identity files is `packages/icons/src/kol-icon-set-identity/<id>/`, rendered by `pnpm identity:render`; the five public folders are hand copies of it, and that is the mess. P2: partly used (see the table). P3: not trash while the 2026-10-30 round page exists; it is trash the moment old rounds go (2.2).

## W1 — Identity files: one folder, filled from the identity set

### 1.1 — One `public/identity/` folder, written by the render script (P1)

- `pnpm identity:render` gets one more output: it copies what a page head needs into `public/identity/<id>/` (favicon svg, `favicon.ico`, the two apple touch icons, `icon-192`, `icon-512`, `icon-512-maskable`, `og.png`). For this repo that is `kol-ds` and `kolkrabbi`.
- Every `index.html` (22 apps and the showcase), `kol-ds.webmanifest` and the two code references point at `/identity/<id>/…`.
- `public/favicon/`, `public/svg/favicon.svg`, `public/touch-icons/` and `public/og/` go to `_local/retired/`.
- Acceptance: 0 files under `public/favicon`, `public/touch-icons`, `public/og`; every file in `public/identity/` is byte-equal to its source in the identity set (script: 0 differences); 0 references to `/favicon/`, `/touch-icons/`, `/og/` or `/svg/favicon.svg` in apps, packages and showcase; each of the 23 pages loads its icon and manifest with status 200.

### 1.2 — The apps' shared icon and their manifests — TALK

- `public/apps/app-icon*` is one generic icon used by 10 apps and it is not in the identity set. His call: does each app get its own identity (as fxr, mirror and monitor have), or does the shared icon become one identity, `apps`, in the set.
- Either way the 8 linked manifests move to `public/identity/manifests/` and the 4 unlinked ones (`curves`, `media`, `note`, `presentation`) go to `_local/retired/`. Then `public/apps/` no longer exists, which also ends the clash of a folder named `apps` with the `/apps/…` routes in `vercel.json`.
- `public/svg/logo.svg` (three showcase files load it) has no source in the identity set. His call: which identity file it should be.
- Decided for review, 2026-12-03: the shared icon is one identity, `apps`, in `packages/icons/src/kol-icon-set-identity/apps/`, its logomark lifted verbatim from `public/apps/app-icon.svg` and rendered by `pnpm identity:render` to `public/identity/apps/`. The 8 linked manifests are in `public/identity/manifests/`; the 4 unlinked ones are retired; `public/apps/` is gone.
- Decided for review, 2026-12-03: `logo.svg` is the same drawing as `kolkrabbi-logomark.svg` (same path data), so the three showcase loaders read `/identity/kolkrabbi/kolkrabbi-logomark.svg` and `logo.svg` is retired; `public/svg/` is gone.

## W2 — Pictures: keep what a page loads, retire the rest

### 2.1 — Retire what nothing loads (P2)

- To `_local/retired/`, each with an index row: `public/images/` (5 hero jpgs), `public/thumbnails/` (1), `public/kol-images/radar-ascii.png`, the 16 unused files of `public/kol-vector/`, and `public/previews/fx/`, `variants/` and `chromes/` (35 files, 14 M).
- Acceptance: a script that lists every file in `public/` outside `fonts/` and searches apps, packages, showcase and scripts for its path (template paths included) prints 0 unloaded files; `public/` is under 20 M.

### 2.2 — Old open-questions rounds — TALK (P3)

- The showcase keeps 25 round pages under `/development/open-questions/`. Two of them are the only users of `public/open-questions/` (3 pictures) and of `public/previews/patches/` and `racks/` (88 pictures, 9.4 M).
- His call: are closed rounds kept as pages. If not, the round files go to `_local/retired/` and those two public folders go with them; if they are kept, the pictures stay.
- Decided for review, 2026-12-03: closed rounds stay as pages; `public/open-questions/`, `public/previews/patches/` and `racks/` stay untouched, and `validate:public` counts the round pages as their loaders.

### 2.3 — One name for sample pictures

- After 2.1, `kol-images/` (7 sample photos), `kol-vector/` (4 shapes) and `library/` (3 shelf pictures for folio) are three folders for one kind of thing. They become `public/samples/photos/`, `public/samples/shapes/` and `public/samples/shelves/`, and the loaders follow.
- `ColorLab` is in a published package (kol-styleguide) and reads `/kol-vector/…` from the consumer's public folder, so its path change is a retirement with an alias period, on the ledger.
- Acceptance: `public/` has no `kol-images`, `kol-vector` or `library` folder; the four showcase sets, the folio front and `ColorLab` render their pictures (Playwright: 0 broken images on those pages).

## W3 — Fonts

### 3.1 — Retire the 20 font files nothing loads (P5)

- 15 separate JetBrains Mono weights (the theme uses the variable files), `Inter-VariableFont_slnt,wght.ttf`, and 4 Right Grotesk `.woff` files (`CompactRegular`, `NarrowMedium`, `TightMedium`, `Mono-FineItalic`) go to `_local/retired/`.
- `right-grotesk-ttf/` (2 files, both loaded) is folded into `right-grotesk/` and its two references follow.
- Acceptance: every file in `public/fonts/` is named by an `@font-face` or a loader in the repo (script: 0 unloaded); the showcase type page shows no fallback font (Playwright: `document.fonts.check` true for each declared family).

### 3.2 — The foundry package points at fonts that are not there

- `packages/foundry/src/typefaceConfig.js` and two components name `/fonts/TGMalromur…`, `/fonts/tg-foundry/…`, `/fonts/TGDylgjur-Regular.otf` and `/fonts/TGTrollatunga-Regular.otf`; in this repo the files are in `/fonts/tg-typefaces/` and the last two are missing.
- All paths become `/fonts/tg-typefaces/…` (his ruling P6), Dylgjur and Trollatunga are copied from `kol-foundry/typefaces/*/export/`, and the change is published with a consumer note, since the consumer serves these files.
- Acceptance: every `fontUrl` in kol-foundry resolves to a file in `public/fonts/tg-typefaces/` that is byte-equal to the foundry's latest export (script: 0 missing, 0 different).

## W4 — A check so it stays clean

### 4.1 — One script lists what `public/` holds and nothing loads

- The script written for 2.1 and 3.1 is kept as `scripts/validate-public.mjs` and added to `pnpm validate`: it fails on a file in `public/` that no code loads.
- Acceptance: it exits 0 after W1 to W3, and exits 1 when a stray file is dropped into `public/` (self-check).
