# Plan — Folio ships as a package, record takes it

**Raised:** 2026-12-09. Point verbatim: P1 "and folio is done, so we ship that as a package? so kol website record can take it or?".
**Status:** W1 and W2 built 2026-12-09, gates clean, 0.1.0. W3 (record's ticket) open.
**As built, where it differs from the plan below:** `src/lib` stayed in `apps/folio` and is NOT in the package: it is record's own catalogue (client names, people, file names), so the host passes it as `library`. The client and the library are module singletons set by `<Folio>` (one Folio a page), not a context. `base` gives Folio its own `BrowserRouter` on that path; the links are still written from `/`. Storage keys are fixed. The `HEAD` fetch stayed. The writer is in the same package.
**Shape:** W › phase › list.
**Laws carried:** the DS owns the UI, an app owns its engines (plan-2026-12-08-ds-owns-the-ui W1); data is consumer-injected, the package never fetches; a local copy of what the DS ships is a defect; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; another repo's code changes only by ticket; REPO LAW (ARCHITECTURE 11): gates run last, on his yes; nothing published without his word.
**How a phase closes:** measurable acceptance line first, gates green on his yes, then the browser against his own words.

## What is true today (read 2026-12-09)

- Folio is an app, `apps/folio` (`"name": "folio"`, private, 0.0.0). Its screens are `src/folio` (17 files, 3,277 lines: `FolioWrite` 1,066, `Rich` 695, `FolioDocument` 197, `Chrome` 185) over `src/lib` (7 files: books, catalogue, documents, files, library, subjects, twins).
- It already has the seam a package needs: `<Folio client={…} />`, and nothing in `src/folio` or `src/lib` names a bucket (`client.js`: list, read, save, create, convert, meta, upload, assetUrl, check). The app passes `fixtureClient` (`src/fixture`).
- What still ties it to being an app:
  - `client.js` keeps one client in a module variable, set once by `<Folio>`.
  - `shelf.js` and `src/lib` read the library as their modules load, so the client must exist first (`Folio.jsx` lazy-loads the routes for that reason).
  - Its routes are rooted at `/` (`FolioRoutes.jsx`), and 8 links write a `/…` path by hand.
  - `src/index.css` holds 37 folio rules beside the app's Tailwind setup.
  - Settings and reading places are saved under fixed keys (`folio-demo-4`, `folio-rich-view`, `kol-library-featured`).
  - `FolioDocument.jsx:36` does a `fetch(url, { method: 'HEAD' })` itself.
  - Fourteen CodeMirror packages, `react-markdown` and `react-syntax-highlighter` are its dependencies.
- kol-website's record holds the original as its own copy: `apps/record/src/folio` (18 files, with `FolioLibrary`, `FolioReader`, `FolioArticle`, `FolioIdentity`, `reader.css`), mounted from record's own `App.jsx` beside its other pages. `apps/folio` was copied from it and has since moved on.
- Cause: the screens were built inside an app, so the only way to reuse them is to copy the folder, which is what happened once already.

## W1 — The package

### 1.1 — `packages/folio` is `@kolkrabbi/kol-folio`
- `src/folio` and `src/lib` move to `packages/folio/src`, as they are. `apps/folio` keeps `App.jsx`, `main.jsx`, the fixture and its own `index.css` setup, and imports `Folio` from the package.
- The package exports `Folio` (the whole app surface) and the client's contract as a documented shape. Nothing else until a consumer asks.
- Acceptance: `apps/folio/src` holds no `folio/` or `lib/` folder; `localhost:5217` draws the library, a document, the writer and the landing as today; the folio rule count in `apps/folio/src/index.css` is 0.

### 1.2 — Nothing in it assumes the app
- The client goes through a context set by `<Folio>`, so two can live on one page and nothing reads a module variable. The library is built from the client inside the tree, not at module load.
- `<Folio base="/folio">`: the routes mount under the host's path and the 8 hand-written links go through one `href()` helper.
- `<Folio storageKey="…">`: the saved settings and reading places use the host's key; the three fixed keys become its defaults.
- The `HEAD` fetch becomes a client method (`exists(url)`), optional, as `check` is.
- The 37 CSS rules ship as `kol-folio.css` in the package.
- CodeMirror, `react-markdown` and `react-syntax-highlighter` are the package's dependencies; React, the router and the KOL packages are peers.
- Acceptance: `grep -c "fetch(" packages/folio/src` is 0; `grep -c "localStorage" packages/folio/src` finds only the one settings module; the app mounted at a `base` in a test host opens a document and returns to the library by its own links.

### 1.3 — The writer comes with it — TALK
- The writer and the code editor are 2,000 of the 3,277 lines and all of the CodeMirror weight. Recommendation: one package, with the writer behind a lazy import so a host that only reads never downloads it. A second package for the writer only if record does not want it at all.

## W2 — The books — on his word
- An inventory row and a composition doc for `Folio`; the client contract written out in the doc; a changelog starting at 0.1.0; the package in the release list.
- Gates run here, last, on his yes. Then the publish, on his word.

## W3 — Record takes it — by ticket
- A ticket to kol-website after the publish: record swaps `apps/record/src/folio` for `@kolkrabbi/kol-folio`, passing its own client (its `data/` globs and buckets) and `base`.
- Record's own folder holds four files the package does not (`FolioLibrary`, `FolioReader`, `FolioArticle`, `FolioIdentity`) and `reader.css`. The ticket lists them so record's session rules each one: covered by the package, or still record's.
- The fixture ticket already filed to kol-website (`FolioFixtureFromRecord`, plan-2026-12-06-folio-home 5.1) stays as it is.
