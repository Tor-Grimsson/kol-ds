# Plan: Chess to its repo with its parts, lighter apps as stations, the side rail, the small faults, Folio, the product folders, and an empty parked list

**Raised:** 2026-12-27, the user. Points verbatim:
- P1 "so chess is now ready for repo?" and "just fucking plan it I guess"
- P2 "Siderail should look more like [DesignHub] ... something like this is super similar to our old sidebar but something happened and its not great now. this is not chassis btw. you realise?"
- P3 "another ref 'A sidebar with a collapsible file tree'"
- P4 "nice refs from claude app showing how to put main content in layout with siderail ... im making a note of it"
- P5 "this file 'ref-des-tols' is goldmine for best practices."
- P6 "I just asked you to FUCKING VERIFY THEIR RELEVANCE"
- P7 "Vercel's UI SDK dont leave parked, remove it, I want nothing to remain parked when we are done."
- P8 "the point is to make a big gola loop so get all the information to make the plan"
- P9 "Im not sure we need showcase pages for chess? its one repo that uses them, and that repo probably should hold most of chess specific components?"
- P10 "did we not at some point decide to remove workbench and some apps in apps/* ?" and "I think its fine to keep media here, its a good place to test bc. many repos use media. otherwise wed need to go through website with tickets."
- P11 "chassis could also be an app but if folio uses chassis thats two birds one stone. but nothing has docs? not like chess uses it in chassis, so that would be good to have along with docs by itself. The way I think about apps is a local dev station. where things can be tested true and other repos know where things live"

**Status:** BUILT, 2026-12-28: W1 to W9 read true by the main thread. Published: kol-theme 0.310.0, kol-component 0.469.0, kol-framework 0.95.0, kol-shell 0.185.0, kol-database 0.2.1, kol-folio 0.20.0; `validate:render showcase layouts folio docs` clean; tickets `AppRailNewLook` filed to kol-mirror and kol-branding; the chess repo is on the new versions with 0 console errors on its eight screens and nothing outdated; the Later list is empty.
**Supersedes:** `plan-2026-12-27-chess-to-its-repo.md` (W1 and W2 here, corrected) and `plan-2026-12-25-lighter-apps.md` (W3 here, with media and layouts kept). `plan-2026-12-27-product-folders.md` runs as W8 with the corrections listed there.
**Shape:** W › phase › list. One goal run, the Ws in order.
**Laws carried:** use what KOL ships before writing anything new; open the reference before building (`docs/documentation/06-research/14-reference-file.md`); measure before showing; a part's look lives in kol-component and kol-theme; a fault in a package is fixed in the package, never in the app; nothing is deleted, it moves to `_local/retired/NNN-<what>/` in the repo it left (the next free number when it runs); no em dash, no middot; RAIL and KOL as words; never raised with him: Figma work that is owed (logged in `.kol/llm-context/figma-owed.md`), deploying, git.
**How a phase closes:** on its measurable acceptance line. One browser look when each W closes, dark and light, 1440 and 390, on the changed screens only. Named gates once per W. `validate:render` once, in W9, on the showcase and the stations (showcase, layouts, folio, docs). The full validate runs only inside publish. No check runs twice.
**Reads behind this plan:** pictures and raw numbers in `_local/trash/_media/557-plan-read/` (`siderail/`, `media/`, `menus/`).

## Measured before planning

**Chess**
- The app here runs on stand-ins: `apps/chess/src/brains/mode.js:1` is `LIVE = false`, so the engine, the bot's model, DuckDB and his archive on the CDN are never requested.
- `public/models`, `books`, `engine` and `masters` are byte identical between `kol-chess/public/` and `kol-ds-ui/public/chess/`. The chess repo's `scripts/` and `train/` write to `public/books` and `public/models`, without a `chess/` folder.
- The chess repo lacks three font files today's theme asks for (`SpecialGothic-Variable.woff2`, `TGMalromurRomanVF.woff2`, `TGMalromurItalicVF.woff2`), has no `test` script, no `_local/`, a template README, and rules in its `AGENT-CONTEXT.md` (lines 56, 62) that every KOL package is deduped and excluded from Vite's prebundle.
- Nothing outside `apps/chess` imports it or reads `public/chess`. Scripts that throw when the folder is gone: `validate-app-pages.mjs:26`, `validate-shadows.mjs:45`, `validate-consumption.mjs:39`. `validate-public.mjs` fails on an unread `public/` file, so `public/chess` leaves in the same step.
- kol-chess (105 source files, 50 exports, 40 that draw) is installed by the app, by `apps/layouts` and by the old showcase, and by no other repo but the chess repo.
- `plan-2026-12-25-lighter-apps.md` counted: 78 workbench stories; five tools pages; 46 scripts reading the old showcase's data; 4 parts alive only through layouts and 2 only through tools.
- Docs (`DocsArticle` with `MarkdownBody`) is mounted by chess alone. Folio's reader draws `ReaderPage` and `MarkdownBody` without a Docs slot.
- `apps/layouts` is the one place here that runs `AppHub`, `AppShell`, `AppStudio` and `SiteLayout` as apps, in the Classic style; the showcase is Kolbox. In other repos: kol-mirror (`AppStudio`) and kol-branding (`AppShell` twice, `AppHub` four times) stand on the same frames. kol-atlas is frozen on its versions.
- Phone parts are drawn by chess and by the showcase's phone pages. Folio, layouts, media, tools and metric draw none.
- `packages/chess` has no test file. It depends on `chess.js`, which the app lists only as a dev dependency. Its styles are in three theme files: `kol-components-chess.css`, four `kol-chess-*` keyframes in `kol-animation.css:7-38`, and two lines in `kol-sources.css`.
- The old showcase at the root (package `showcase`; the new one is `kol-showcase`) holds 441 previews and 21 sets and does not start today. Scripts name its folders 146 times, mostly `usage` (56), `nav` (38) and `docs` (11); 15 scripts read its pages, previews, homes or lib. The docs name its paths about 850 times, 617 of them `showcase/src/pages`. The new showcase exempts 334 parts with a written reason each.
- `pnpm docs` is pnpm's own command (it opens a package's documentation), so a root script cannot take that name.
- `--kol-shell-rail-open` is read by `NavRail` alone (`NavRail.jsx:108`). `RAIL_ROW`'s `glyph`, `rest` and `active` are also read by `RailKit.jsx` and `MediaLibraryPages.jsx`; its `label` by `NavRail` alone.
- The phone tools (`tools/phone-check.js`, `phone-compare.js`, `phone-inline.mjs`) are also the Chassis phone check in `10-products/02-chassis/04-phone.md`, with chess's screens hard-coded.

**The side rail**
- The classic side rail is `NavRail preset="app"` (kol-component), drawn by `AppShell` (kol-shell), used by every `AppHub` app here and in other repos.
- What happened to it, dated: 2026-08-28 (shell 0.16.0) it became one flat list in uppercase with a hidden grab strip, losing sections and the foot; 2026-10-25 its open width went from 264 to 380; 2026-11-27 the sectioned `float` rail was removed whole; in December its row buttons went from 32 to 24 while the head stayed laid out for 32.
- Ours today at 1440: 48 folded with icons 4 left of centre, 380 open; rows 24 high, 8 apart, Inter 12 at 500 uppercase; the lit row is a 24 square behind the icon; head mark centred at 24 and icons at 20, so head and rows do not line up; the only collapse control is an invisible 8 wide strip; no section labels; no account; pages under a row have no thin line.
- The references (shadcn `24:49955` and `24:50312`, the Claude app `23:21419` and `23:21426`, DesignHub live): open 240 to 256; folded 52 to 56 with the icon centred; rows 32 to 36, gap 0 to 4, icon 16 to 20, words 14 at 400 to 430 in sentence case, whole row lit at radius 8; section labels 11 to 12 at 500, muted; pages 28 high under a 1 wide line; a visible collapse button; a foot of 68 with avatar, name, detail and a chevron; a file tree with 32 rows, step 24 under a 1 wide line, and a status letter at the row's end.
- Already shipped and to be used: `NavRow size="md"` (32 high, icon 16, radius 8: the reference row), `NavGroup` (a row with a chevron and its pages under a thin line), `NavRow heading` (a section label), `AccountMenu` (one line only), `Tree` (opens in place, no thin line), `Button iconOnly`. `HomeRail` is the Chassis's rail and is not touched.
- `sections` is already a `NavRail` prop (`enter` or `expand`), so labelled groups are called `groups`, as `HomeRail` calls them.

**The small faults**
- A button and its menu: in Kolbox dark the trigger reads 53 53 53 and the open menu 30 30 30; equal in Kolbox light; 1 to 2 apart in Classic. `MenuSelect` in Classic turns fully inverted while open.
- Media preview: the star and tags are out of the preview since 2026-12-07; Get Info and the context menu keep them. The preview's facts are 12 (Default) and 11 (Kolbox).
- Old names: `Icon`, `MenuDropdownItem` and `ControlSection` left the packages on 2026-12-20. `tone="grey"` and `tone="faint"` are still defined and used by no repo. `MarkdownPage`'s `site` variant has no user anywhere; `research` and `.kol-sheet` are drawn by `apps/layouts`. Four of this repo's receipts and three ledger rows are stale. One real import is left in the estate: kol-hq, pinned at kol-icons 0.70.1.

**Folio**
- Of the six rulings in `_local/retired/412-figma-work/159-folio/7.6-verdicts.md`: 1, 3, 4 and 5 were settled and built by `plan-2026-12-06-folio-in-kolbox.md`; 2 is gone (both chips no longer exist); 6 has one live half, four display sizes (72, 56, 28, 25) that are documented KOL roles and were built to his nine pictures.
- `plan-2026-12-06-folio-home.md`'s 5.2 is done and only its Status line says otherwise.

## W1: Chess runs in its own repo (P1)

Works in `~/dev/projects/kol-chess`. The app there keeps the repo's layout, so its writers keep working.

### 1.1: The source moves

- `kol-chess/src` moves to `kol-chess/_local/retired/001-old-app/` with the unused fonts (`public/fonts/right-grotesk`, `jetbrains-mono`), `public/favicon/favicon.svg` and the three template assets; the old `index.html`, `vite.config.js` and `package.json` are copied there before they are replaced. `_local/` is added to `.gitignore` first, with the two files every `_local/` carries.
- `apps/chess/src`, `index.html` and `vite.config.js` are copied in. `train/` keeps the chess repo's nine files. `public/` stays as it is: nothing is copied but the three missing fonts.
- The app's addresses lose the `chess/` folder: `insights/OpeningAutopsy.jsx:7`, `insights/Suggestions.jsx:4`, `play/opponents.js:2,4,35`, `play/BotBlocks.jsx:23,24`, `brains/opponent.live.js:5-7`, and `brains/stockfish.js:4`, which also takes `BASE_URL`. The favicon reads `/favicon/favicon-kol-ds.svg`. The test path in `play/personality.test.js:8` becomes `../../public/models/moves.json`.

**Acceptance:** `grep -rn "chess/books\|chess/models\|chess/masters\|chess/engine" src` in kol-chess returns nothing; `kol-chess/src` holds the 86 files of `apps/chess/src`; `scripts/` and `train/` are byte unchanged.

### 1.2: It installs from the registry

- `package.json`: the nine KOL packages the app imports at their published ranges (chess `^0.23.0`, component `^0.468.0`, shell `^0.184.0`, framework `^0.94.0`, theme `^0.309.0`, database `^0.2.0`, search `^0.6.0`, icons `^0.86.0`, dashboards `^0.30.0`). Out: kol-terminal (imported by nothing), the three `@codemirror/*`, `@uiw/react-codemirror`. Kept: `gsap` (a peer of three KOL packages), `stockfish` (the source of `public/engine`), `oxlint`. Added: a `test` script (`node --test "src/**/*.test.js"`) and port 5219.
- `vite.config.js` follows the repo's own rules: every KOL package in `resolve.dedupe` and `optimizeDeps.exclude`, the CJS under them force-included. `vercel.json`'s rewrite stays. `scripts/link-chess-package.mjs` stays.
- `src/index.css` gains `@source` lines for kol-search and kol-database.

**Acceptance:** `pnpm install` exits 0 with 0 `workspace:` ranges in `package.json`; `pnpm test` reads 105 of 105; `pnpm build` exits 0.

### 1.3: The real engine, model, database and archive

- `brains/mode.js` reads `LIVE = true` in the chess repo. Each of the four is opened once in the browser: the engine gives an evaluation on the analysis board, the bot plays a move from the model, a query runs in DuckDB on the database screen, and the Games list loads from the archive on the CDN.

**Acceptance:** with the network panel open, one request each returns 200 for `stockfish-18-lite-single.wasm`, `personality.onnx`, a DuckDB wasm file and `b2.kolkrabbi.io/.../index.js`; 0 console errors on Home, Play, Analysis, Games, Database, Stats, Insights and Docs.

### 1.4: The repo's records catch up

- `README.md` is written: what the app is, `pnpm dev`, `pnpm test`, the port. `.kol/llm-context/ARCHITECTURE.md` section 2 and `AGENT-CONTEXT.md` name today's packages and the new source layout; the lines in `AGENT-CONTEXT.md` that send every chess part fault upstream (23, 35) say the chess parts are this repo's own once 2.2 lands.
- The app's pages move from `kol-ds-ui/docs/documentation/09-apps/02-chess/` (8 pages and the index) to `kol-chess/docs/documentation/05-app/`, with their eight pictures; `sources:` lines point at the new paths. The two operations pages (`07-apps-tier/12-chess-sitemap.md`, `13-chess-review.md`) move to `kol-chess/docs/operations/`. The chess repo's `01-architecture` and `03-database` indexes stop naming files that are gone.
- The two pictures that show old screens (`games.png`, `statistics.png`) are retaken there.
- The phone tools are copied to `kol-chess/tools/` with chess's screens.

**Acceptance:** 0 paths in `kol-chess/docs/**` that name a file not on disk (`grep` each `sources:` line); the README's two commands run.

**Built 2026-12-28 (W1).** Read by the main thread: 0 old addresses, 86 files, 0 `workspace:` ranges, `LIVE = true`, 105 of 105 tests. The agent's reads: build exit 0; the four live requests 200 (engine +0.3 at depth 18, the model's reply, DuckDB 13,624 and 13,576 games, 27,200 games listed); 0 console errors on the eight screens; 77 `sources:` paths and 160 links whole. Fixed on the way, in the chess repo only: games fetch their month's moves in live mode (the index holds none). The moved docs are in `_local/retired/385-chess-app-docs/` here.

## W2: The chess app and the chess parts leave this repo (P1, P9)

Ruled by this plan from his words ("that repo probably should hold most of chess specific components"), his to overturn: the chess parts stop being a KOL package and become the chess repo's own source.

### 2.1: The app and its public folder go

- `apps/chess` and `public/chess` move to `_local/retired/NNN-chess-app/` in one step. Out with them: `package.json:39` (`chess` script); `validate-render.mjs:82-91` (routes) and `:115,117` (its two allowed lines); the `Chess` entry in `validate-app-pages.mjs:26`; `apps/chess/src` in `validate-shadows.mjs:45` and `validate-consumption.mjs:39`.
- The phone tools stay here as the Chassis phone check: the address and the screen list become arguments (a JSON file of screens), with no chess default. `10-products/02-chassis/04-phone.md` shows the new call on the showcase's phone pages; the check of a whole phone app is the chess repo's.
- `scripts/lib/consumer-roots.mjs` lists `~/dev/projects/kol-chess`, so the KOL parts only chess uses (`DatabaseScreen`, `DocsArticle`, the `Phone*` parts and the rest) still count as used.

**Acceptance:** `ls apps/chess public/chess` fails; the gates `app-pages`, `shadows`, `consumption`, `public` and `figma-sync` are clean.

### 2.2: The chess parts move to the chess repo

- First a list: each of the 50 exports of `packages/chess/src/index.js`, ruled chess (goes) or general (stays, moved to kol-component with the reason). The expectation from the read is that all are chess.
- `packages/chess/src` (105 files) becomes `kol-chess/src/chess/`. `packages/theme/kol-components-chess.css` with the `--chess-*` tokens, and the four `kol-chess-*` keyframes of `kol-animation.css:7-38`, become `kol-chess/src/chess/chess.css`, imported by the app's `index.css`. `chess.js` becomes a dependency of the app. The app's 15 files that import `@kolkrabbi/kol-chess` import from `./chess` (or its relative path); the dependency and `scripts/link-chess-package.mjs` leave. The old repo's `lib/resolveGame.test.js` is carried over and pointed at `resolveGameInput`; a URL shape it fails is fixed there.
- Here: `packages/chess` moves to `_local/retired/NNN-chess-package/`; `kol-theme.css:25` loses its import, `kol-animation.css` the four keyframes and `kol-sources.css` its two kol-chess lines (one BREAKING line in the theme's changelog); `apps/layouts`' chess page, its dependency and its `@source` line, `ChessAnalysisLayout` in `placements.js`, and the old showcase's 23 chess previews and `sets/chess-apparatus.jsx` go to the same folder; the kol-chess lines leave `scripts/lib/new-showcase.mjs:152-159`, `validate-render.mjs:99,131`, `apps/showcase/vite-props.js:39` and `showcase/src/nav/families.js`.
- `figma/sync-verdicts.json` loses the rows of parts that left, only if `figma-sync` names them stale; each removed row is logged in `.kol/llm-context/figma-owed.md`.
- No new version of `@kolkrabbi/kol-chess` is published. `02-shipped-packages.md` marks it ended at 0.23.0 with where the source went.

**Acceptance:** in kol-chess, `grep -rn "@kolkrabbi/kol-chess" src package.json` returns nothing, `pnpm test` passes with the 105 and the carried test, and the eight screens open with 0 console errors; here, `ls packages/chess` fails, `grep -rn "kol-chess\"" apps packages showcase scripts --include=package.json --include=*.mjs --include=*.js --include=*.jsx` returns nothing, `grep -rn "chess" packages/theme/*.css` returns only comments, and `roster`, `theme-unused`, `families` and `imports` are clean. Until W9 the chess repo's installed theme still carries the old chess styles; 9.1 checks the app again without them.

### 2.3: The docs follow

- The chess pages that describe the parts move to `kol-chess/docs/documentation/`: `04-compositions/08-chess-system.md`, `03-components/families/11-chess.md` (generated here, so its generator stops making it), and `10-products/05-chess/` except a short overview that points at the chess repo. The chess repo's `ARCHITECTURE.md` section 2 ("consumed from the package, never forked") is rewritten to say the parts live there.
- Every link into `09-apps/02-chess/` or the moved pages from a page that stays (`09-apps/INDEX.md:39-46`, `10-products/01-database`, `02-chassis/04-phone.md`, `08-docs/01-overview.md`, `04-compositions/27`, `32`) becomes the chess repo's path in backticks, in the form `validate-app-pages` checks. Pages that name `apps/chess` or `packages/chess` as a path (`00-overview/01-package-topology.md:48`, `04-full-consumption.md:38`, `02-chassis/05-the-middle.md:45`, `30-search-system.md:66`, the README's package list, `ARCHITECTURE.md`) say where it went. `06-manifest-tree.md` is regenerated.

**Acceptance:** `grep -rn "09-apps/02-chess\|packages/chess\|08-chess-system" docs README.md` returns only the pointer lines; `vault-links`, `frontmatter`, `homes` and `app-pages` are clean.

**Built 2026-12-28 (W2).** Read by the main thread: `apps/chess`, `public/chess` and `packages/chess` are gone; 0 source hits for `kol-chess"`; the theme's css names chess in one comment only; the docs grep returns two old plans kept as history; 15 gates clean; in the chess repo 0 imports of the package and 109 of 109 tests. The agent's reads: build passes; eight screens with 0 console errors; 32 pieces centred; the two copies of the chess styles do not fight. All 50 exports ruled chess. Retired: `386-chess-app`, `387-chess-package` here, `002-link-chess-package` there. 41 rows left `figma/sync-verdicts.json`, logged in `figma-owed.md`. The parts' docs are in `kol-chess/docs/documentation/06-parts/`. Not done there: two links in the app point at `ui.kolkrabbi.io/sets/chess-apparatus`, which goes with the old showcase (W3.3 takes them).

## W3: Lighter apps (P10)

Takes over `plan-2026-12-25-lighter-apps.md`, which was TALK. Changed since: `apps/media` stays (his word, 2026-12-27), and `apps/layouts` stays as the station for the app frames (2026-12-28), because no other app here runs them and other repos stand on them.

### 3.1: The workbench leaves

- `workbench/` (78 stories) moves to `_local/retired/NNN-workbench/`, out of `pnpm-workspace.yaml`, the root scripts and every gate that names it. The AGENT-CONTEXT section about it goes with a line saying where.

**Acceptance:** `pnpm install` resolves; `grep -rn "workbench" package.json pnpm-workspace.yaml scripts` returns only the history comment in `validate-chapters.mjs:17`, which names the old docs chapter.

**Built 2026-12-28:** `workbench/` and `docs/operations/02-workbench/` are in `_local/retired/384-workbench/`; read: install exit 0, the grep returns that one line.

### 3.2: Tools folds into layouts

- First a list of the five tools pages (markdown, search, growth, catalog, terminal) against what the showcase and layouts already show. A page that is already shown is not carried; the terminal and search have showcase pages today. The rest become pages of `apps/layouts`, which runs the same Classic style.
- `apps/tools` moves to `_local/retired/`. Every script, doc and gate that names it (`package.json:13` `build:all`, the root script, `validate-render`'s `tools` routes, the frame docs) points at the new place. `apps/layouts` and its fixtures stay.

**Acceptance:** the list names each of the five pages with where it is shown; each carried page opens in `apps/layouts` with 0 console errors and its main block within 1 of its old width at 1440; `ls apps/tools` fails; `grep -rn "apps/tools" scripts docs apps packages package.json` returns nothing.

**Built 2026-12-28 (3.2).** Read by the main thread: `apps/tools` is gone (`_local/retired/388-tools-app/`), 0 mentions outside the phase log, four folders in `apps/layouts/src/tools/`. The agent's reads: markdown, search, growth (orb, path, outline) and catalog open at `/tools/...` with the same numbers as before at 1440 and 0 console errors; terminal is not carried, the showcase shows it; 11 gates clean. Left for 3.3: the old showcase still names the app in `src/pages/Apps.jsx` and `src/nav/placements.js`.

### 3.3: The old showcase at the root

The largest phase of the plan. Nothing of its pages is rebuilt, and only what `apps/layouts` mounts is carried: it does not start today, and what the new showcase leaves out has a written reason.

- First a list of every script that names `showcase/src`, each ruled one of three ways: reads data (follows the data), checks the old pages (leaves `validate-all` and goes to `_local/retired/` with the pages), or serves both (split). The 15 that read pages, previews, homes or lib are `validate-preview-files`, `validate-reachable`, `validate-width`, `validate-metadata`, `validate-drift`, `validate-homes`, `validate-rails`, `validate-tags`, `validate-groups`, `measure-skins`, `sync-mdx-frontmatter`, `extract-manifest`, `extract-families`, `extract-figma-manifest` and `lib/parse-barrel`.
- The data (`showcase/src/nav`, `usage`, and what of `docs` and `data` the kept scripts read) moves to `scripts/data/`; the scripts and `apps/layouts/src/nav.js` follow; `page-sections.json` is regenerated there.
- Found 2026-12-28 while building: `apps/layouts` mounts the old showcase's previews as its frame pages (`apps/layouts/src/pages.jsx`, its `@source` lines for `showcase/src/previews` and `showcase/src/lib`, and a build `outDir` of `showcase/dist/apps/layouts`; `apps/tools` builds there too). So the previews its frames mount, with the `lib` files they import, move into `apps/layouts/src/previews/` first, counted from `placements.js`; both build folders point at `apps/showcase/dist`. Everything else is not carried.
- The pages, previews, sets, homes and the app itself move to `_local/retired/NNN-old-showcase/`. `sets/docs.jsx` is set aside first for 4.2. The root scripts that name the package (`showcase:all`, `build:all`, `preview`) and `pnpm-workspace.yaml` follow.
- The docs' mentions of its paths are rewritten by script, checked on samples: a `sources:` line or a table cell that names a retired file is removed or pointed at the part's source in `packages/`.

**Acceptance:** `ls showcase` fails; `grep -rn "showcase/src" scripts apps packages package.json` returns nothing; `grep -rnE "[^/]showcase/src/" docs` returns nothing; every `extract:*` script left runs; `apps/layouts` opens with 0 console errors; `validate-all` lists no gate whose file is gone.

### 3.4: The recount

- `pnpm extract:figma-sync` again. Parts whose only user was a retired app are listed with a proposed verdict in `_local/tmp/`, for one ruling by him after the plan, and written to `.kol/llm-context/figma-owed.md`.

**Acceptance:** 0 parts counted as used by a path that no longer exists.

**Built 2026-12-28 (3.3, 3.4).** Read by the main thread: `ls showcase` fails; 0 old `showcase/src` paths in scripts, apps, packages and `package.json`; 0 in docs outside the phase log. The agent's reads: 11 `extract:*` scripts exit 0; `apps/layouts` 48 pages with 0 console errors; recount 649 user paths, 0 missing; docs 121 lines rewritten and 21 `sources:` lines removed. Retired: `_local/retired/390-old-showcase/` with 15 scripts and 104 `public/` files only it loaded. Data is in `scripts/data/`. Its calls: `apps/layouts` gained `/views` with 8 carried previews, because the `views` gate opened them; `extract:manifest` and `extract:sections` retired. Follow-up taken the same day: 25 theme names only the old showcase used (kept where kol-website or kol-fxr use them, dropped as BREAKING where nobody does), and the middot gate restored.

## W4: Apps are stations (P11)

His words: "The way I think about apps is a local dev station. where things can be tested true and other repos know where things live." After W2 and W3 the stations are `apps/showcase` (every part), `apps/media` (media, which many repos use), `apps/layouts` (the app and site frames), `apps/folio` (the Chassis), `apps/metric` (the dashboards). With chess gone no station runs Docs, so two are added.

### 4.1: Docs in the Chassis, through Folio

- Folio gets one Docs slot in its rail, as chess has: markdown pages in `apps/folio/src/docs/`, drawn by `DocsArticle` and `MarkdownBody` on a `docs/*` route inside the frame, with the reader's right rail. The pages are Folio's own how-tos (the corpus, the reader, search), written from `09-apps/01-folio/`, and they use a wikilink, an image embed from `_assets`, a code block and a table, so each is tested.
- Nothing chess had is rebuilt: the slot uses the same two parts with the same props. It goes in through `Folio`'s `pages` prop, which already takes a host's page with nested routes, so kol-folio changes only if the reader's right rail cannot be reached from there.

**Acceptance:** on `/docs` in Folio at 1440 and 390, dark and light: the article column and the right rail have the widths the Docs product page states; a wikilink click lands on its page; the embedded image has loaded (`naturalWidth` over 0); `app-pages` lists Folio's pages.

### 4.2: Docs by itself

- A new station `apps/docs` (`pnpm docs:dev`, since `pnpm docs` is pnpm's own): the docs site form, `ReaderPage` with `DocsRail` over a small set of markdown in folders, with no Chassis around it. Its set exercises folders, wikilinks, embeds, callouts, code and tables. Its composition is the shipped one in `04-compositions/27-docs-set.md`; the old showcase drew it at `/sets/docs` (`sets/docs.jsx`, set aside in 3.3), and the station is that code moved, not written again.

**Acceptance:** `pnpm docs:dev` serves the set with 0 console errors; the rail lists every page in its folder; `validate:render` gains its routes in W9 with no new line.

### 4.3: The rule, written where repos look

- `09-apps/INDEX.md` opens with what an app here is, and one table: station, what is tested there, its command and port, and which repos use that part. `ARCHITECTURE.md` gets the same rule in two lines: a part many repos use has a station here; a part one repo uses lives in that repo. The Docs product folder's Users table names the two new stations.

**Acceptance:** the table has a row for each folder in `apps/` that is not a fixture, and each command in it runs.

**Built 2026-12-28 (W4).** Read by the main thread: `apps/docs` and `apps/folio/src/docs/` exist, `docs:dev` is in the root scripts, the Docs overview has its Users section, pictures `_local/trash/_media/screenshots/1025` and `1026` looked at. The agent's reads: Folio's Docs at 1440 has the product page's widths (rail 49 to 289, text 289 to 1200, right rail 1200 to 1440, column 760), one column at 390, wikilink and image load, 0 console errors; the station serves six pages with 0 console errors in Classic; six rows in the stations table and each command serves; 11 gates clean. Its calls: kol-folio gained `frame: false` for a host page, so `DocsArticle` is not framed twice. Not done: Folio's search does not read the Docs pages.

## W5: The classic side rail, to the references (P2, P3, P4)

Ruled by this plan, his to overturn: the `app` rail takes the reference shape for every app that uses it; its open width is 256, where his 2026-10-25 word set 380; the grab strip stays beside the new button.

### 5.1: The numbers on the page

- The table of ours against the four references, the dated list of what changed it, and the Claude app's content widths (the page is one inset panel 12 from each edge; columns of 784, 912 and 1100; a 64 header; no frame has a second pane) go into `06-research/14-reference-file.md` under Side rail and Main content, with the pictures from `_local/trash/_media/557-plan-read/siderail/` it needs.

**Acceptance:** the Side rail section holds one row for each of the eleven things measured, each with ours and the references'; Main content holds the three column widths.

### 5.2: The row and the frame

- One cause: the rail's row is a 24 icon button with a loose word (`hooks/railRow.js`), laid out for a 32 button it no longer has. The `app` rail's row becomes `NavRow size="md"`: 32 high, icon 16, the word in sentence case at the control's medium text, the whole row lit at radius 8. `RAIL_ROW`'s `label` leaves; its `glyph`, `rest` and `active` stay for `RailKit` and the media library's phone tabs.
- The mark, the icons and the words sit on shared axes: folded, the mark and every icon are centred in the rail; open, the name and every word start at one x.
- Open width: `--kol-shell-rail-open` becomes 256 (only this rail reads it); folded stays 48. The open or folded state is remembered between visits (`kol-rail-open` in local storage), and a `defaultOpen` prop sets the first visit.
- A row with `sub` is a `NavGroup`: chevron at the row's end, pages 28 high under a 1 wide line.

**Acceptance:** in the showcase Block at 1440: folded, each icon's centre x equals the rail's centre within 0.5; open, the rail is 256 wide, each row 32 high with `text-transform: none`, the mark's name and the first row's word share a left edge within 0.5, the lit row's ground is as wide as the row; a `sub` row's pages sit right of a 1 wide line; a reload keeps the state.

### 5.3: Groups, the collapse button, the account

- `groups` (`[{ label, items, content }]`): a quiet label (`NavRow heading`) over its rows, or over any node passed as `content`. `items` and `bottomItems` keep working as they do.
- A visible collapse button (`Button iconOnly`, `aria-expanded`) at the head's right when open, and alone in the head when folded; it drives the same toggle as the strip and the `\` key.
- `account` (`{ name, detail, src, initial, items }`) draws the foot with `AccountMenu`, which gains a `detail` line under the name; folded, the avatar alone.
- `AppShell` passes the three new props through, and `AppHub` takes them.

**Acceptance:** the Block shows two group labels, a button whose `aria-expanded` flips with a click and whose click changes the rail's width between 48 and 256, and a foot 68 high or less holding an avatar, two text lines and a menu that opens; `apps/layouts`, the frames' station, shows the new rail on studio, media, notes and rails with 0 console errors, looked at once in Classic, dark and light.

### 5.4: The three Blocks

- "Sidebar to icons" passes groups, a `sub` row and an account. "Sidebar with sections" is rebuilt on `NavRail` with `groups` and loses its own `Rail`, `RailHeader` and `NavRow`. A new Block, "Sidebar with a file tree", has a Changes group (rows ending in a status letter through `trailing`) and a Files group whose `content` is a `Tree`.
- `Tree` gains `guides`: a 1 wide line down each open folder's step.

**Acceptance:** `sidebar-with-sections.jsx` imports no `Rail`, `RailHeader` or `NavRow`; in the file tree Block, opening a folder leaves the `top` of every row above it unchanged, and each open folder shows one line 1 wide; `catalog.js` lists three sidebar Blocks.

### 5.5: Docs for the rail

- The rail's composition page and the component inventory take the new props; the changelogs of kol-component, kol-shell and kol-theme get their lines, the theme's marked as a change of look for every `AppHub` app.

**Acceptance:** each of `groups`, `account`, `defaultOpen` and `guides` appears in the docs page of its part; `vault-links` and `headings` are clean.

**Built 2026-12-28 (5.1 to 5.3).** 5.1: eleven rows and the three column widths are on the research page. 5.2 and 5.3, the agent's reads at 1440, dark and light alike: folded 48 with every icon 0 off centre; open 256, rows 32 with `text-transform: none`, name and first word both at x 40, lit row 239 wide at radius 8, pages 28 high right of a 1 wide line; a reload keeps the state; two labels; the button flips `aria-expanded` and the width; the foot is 40 high with avatar, two lines and a menu; `apps/layouts` 0 console errors in Classic. Looked at by the main thread: `_local/trash/_media/screenshots/1015`, `1017`, `1018`. Its calls: the folded head keeps the mark over the button; the lit row is the rail's grey, not `NavRow`'s blue; `NavGroup` gained `selected`.

**Built 2026-12-28 (5.4, 5.5).** Read by the main thread: `sidebar-with-sections.jsx` imports `useState`, `Skeleton`, `Tree`, `AppShell` only; `catalog.js` lists three sidebar Blocks; `groups`, `account` and `defaultOpen` are in `11-shell-system.md`, `guides` in the inventory; pictures `_local/trash/_media/screenshots/1019` to `1021` looked at. The agent's reads: opening a folder leaves the 10 rows above at the same `top`; one 1 wide line for each open folder; 8 gates clean. Its calls: the status letter is `Badge variant="secondary" size="sm"`; both Blocks stand on `AppShell`; all Blocks share one remembered open or folded state.

## W6: The small faults (P6)

### 6.1: A button and its menu, one fill

- One cause: the menu's ground and the trigger's ground come from two tokens. The menu takes the trigger's: `--kol-menu-bg: var(--kol-ui-field)` at `kol-components-molecules.css:2050`; in Classic a solid mix that composites to the same colour, read by the fused rule at `:45`.
- `MenuSelect` stops inverting while open in Classic: `.kol-menu-select` joins the one-fill rule at `:34`.
- The theme changelog says this replaces the menu ground set on 2026-12-20.

**Acceptance:** composited over the page, the trigger and the open menu of MenuDropdown, MenuSelect and Menu read the same three numbers in Kolbox dark, Kolbox light, Classic dark and Classic light, each on the page's own ground (12 pairs, 0 apart); open `MenuSelect` in Classic dark is not 250 250 250.

### 6.2: Media preview's star and tags

- They come back in the preview at the facts' size, from shipped parts: the star at the end of the name's row (`Toggle variant="plain" color="starred" icon="star"`, as `CatalogPage.jsx:200`), and Tags as one more fact row in the read form `RailFileInfo` has. Adding a tag stays in Get Info and the context menu.
- The tag's text equals the facts' in both skins through a theme rule (12 in Default, 11 in Kolbox).

**Acceptance:** on a file in both skins, dark and light: one star button in the name's row whose click sets the favourite; a Tags row whose computed font size equals the Kind row's.

**Built 2026-12-28 (6.1, 6.2, 6.4 first bullet).** The agent's reads: the 12 pairs are 0 apart (53, 242, 27 27 30, 241), open `MenuSelect` in Classic dark is 27 27 30; one star in the name's row that flips the context menu's line, tags at the facts' size (12 and 12, 11 and 11); the `Progress` caption is 10 at 390. Looked at by the main thread: `_local/trash/_media/screenshots/1022`, `1024`. Its calls: `--kol-menu-bg` moved beside `--kol-ui-field` in `kol-color.css`; popovers keep their old ground, because their fields vanished on the new one; `DatabaseEditor`'s picked row is `--kol-ui-field-deep`; MenuBar's own dark rule is unchanged; `ColumnBrowser` gained `renderAction` and `moreFacts`.

### 6.3: The old names

- `tone="grey"` and `tone="faint"` leave: `TONE_ALIAS` (`utilities/tone.js:29`), `buttonOldNames.jsx:12`, `MenuDropdown.jsx:17,21,174`, and the classes `.kol-tone-faint`, `.kol-tone-grey`, `.kol-icon-frame-grey`, per rules R2, R3 and R5 of `01-release/04-retirements.md`: files to `_local/retired/`, a BREAKING changelog line, the ledger rows deleted.
- `MarkdownPage`'s `site` variant and `[data-markdown="site"]` leave the same way. `research` and `.kol-sheet` stay: the research pages in `apps/layouts` draw them, and the ledger keeps the sheet's layout.
- The showcase data stops listing the dropped names (`nav/registry.js:41`, `families.js:89,99`, `classification.js:123,341,345`, in the home W3.3 gives it); the two comments in `MenuItem.jsx:162,166` go.
- Receipts match the truth: monitor's two and atlas's are closed, `MarkdownPageComesToBranding` is closed, `lobby/INDEX.md:111,113,115` follow. Three stay open and are other repos' work: kol-hq's `Icon` import and the closing of kol-mirror's two rows.

**Acceptance:** `grep -rn "tone=\"grey\"\|tone=\"faint\"\|TONE_ALIAS\|data-markdown=\"site\"" packages/*/src packages/theme` returns nothing; `tone-aliases`, `retirements`, `roster` and `theme-unused` are clean; `lobby --lint` is clean.

**Built 2026-12-28 (6.3).** Read by the main thread: the grep returns 0 lines; `tone-aliases`, `retirements`, `roster`, `theme-unused` clean; `lobby --lint` clean. Retired to `_local/retired/389-old-tones-and-site-text-style/`. The agent's calls: `MenuDropdown variant="grey"` stays, it is a look that kol-hardware and the chess repo use; eight `kol-md-*` role classes left with `site`. BREAKING lines in component, theme and framework.

### 6.4: Two faults the chess move found

- kol-component `src/atoms/Progress.jsx:21`: the caption's `kol-mono-10` draws at 14 and weight 400 on a phone. It is fixed in the part, so the caption reads the size its class names at 390.
- The chess repo, live mode: the Board's game finder (`G`) and Info's game picker search only the sample games. Both search the whole archive, as the Database row's "Load on board" does since W1.

**Acceptance:** at 390 the `Progress` caption's computed font size is 10; in the chess repo the finder returns a game that is in the archive and not in the samples.

**Built 2026-12-28 (6.4).** The caption reads 10 at 390 (the agent's read). In the chess repo the finder and Info's picker list the whole archive; read by the main thread: 0 `chess-apparatus` in `src`, 109 of 109 tests. The two dead links to the showcase's chess page were taken out, kept in `kol-chess/_local/retired/003-chess-set-links/`.

## W7: Folio closed

### 7.1: The six rulings and the plan's status

- `7.6-verdicts.md` gets a dated line under each of the six: 1, 3, 4, 5 settled by `plan-2026-12-06-folio-in-kolbox.md`; 2 gone with the chips; 6 kept, the four sizes being Folio's reading type as built to his pictures on 2026-12-21.
- `plan-2026-12-06-folio-home.md`'s Status reads BUILT; its Figma phase is struck with the reason that the screens were drawn in the library on 2026-12-23.
- The reader's paper settings (`plan-2026-12-09-folio-cards.md` 2.1), which have no control and no user, are struck there with the date.

**Acceptance:** 6 dated lines in the verdicts file; `grep -n "Open:" plan-2026-12-06-folio-home.md` returns nothing.

## W8: The product folders

### 8.1: Run its plan, corrected

- `plan-2026-12-27-product-folders.md` as written, with these corrections: the chess folder is `10-products/05-chess`; the second section is named as the Docs model names it, "Adding it", with "Running it" for the three that are run (Media `pnpm media` at 5218, Metric `pnpm metric`, Pulse `npx @kolkrabbi/kol-pulse`); the chess folder is a short pointer to the chess repo, which now holds the app, its parts and their docs (W2.3), so it is left out of that plan's three headings and its count is six files, not seven; the Docs folder's Users table names Folio and `apps/docs` (W4).

**Acceptance:** that plan's own lines read true; every import shown in the folders resolves to a real export.

## W9: Release and close

### 9.1: Everything changed goes out together

- His go on this plan is his word for this release. Each changed package is bumped with its changelog entry (kol-component, kol-shell, kol-theme, kol-framework, and kol-folio if 4.1 changed it), `validate:render showcase layouts folio docs` runs once, each is published from its folder, read back from the registry, and `02-shipped-packages.md` is updated.
- The chess repo bumps to the new versions and its eight screens are opened once more, now without the theme's chess styles.
- A ticket goes to kol-mirror and to kol-branding: the app rail's new look and width, the new props, and what to look at when they update.

**Acceptance:** `npm view` returns the new version for each published package; `validate:render showcase layouts folio docs` is clean; two tickets are filed with their receipts; the chess repo's eight screens show 0 console errors; its `pnpm outdated "@kolkrabbi/*"` lists nothing.

**Built 2026-12-28 (9.1).** The render check found one fault before the publish: the docs station's eyebrow drew in the mono face in Kolbox (32 lines); kol-theme 0.310.0 sets it in the sans face, and the second run on `docs` was clean. The chess repo needed no source change for the new versions; its Home rail is `HomeRail`, which this release did not change.

### 9.2: Nothing left parked (P7)

- The Later section of `AGENT-CONTEXT.md` holds no entry. Every plan dated 2026-12-27 has a Status of BUILT or SUPERSEDED.

**Acceptance:** 0 entries under Later; 0 plans of that date with Status READY.

## Ruled here

- **Tone variable names:** dropped.
- **Vercel's UI SDK under the floating parts:** removed on his word.
- **The reference file:** saved as `06-research/14-reference-file.md`; opened before a part is built.

## Running it as a goal

| Box | Work | Who | After |
|---|---|---|---|
| T1 | W1, chess runs in its repo | build agent | none |
| T2 | W2, the app and the chess parts leave here | build agent | T1 |
| T3 | W3.1 and 3.2, the workbench leaves, tools folds into layouts | build agent | T2 |
| T4 | W3.3 and 3.4, the old showcase leaves, its data moves, the recount | build agent | T3 |
| T5 | W4, Folio's Docs slot, the Docs station, the rule | build agent | T4 |
| T6 | W5.1, the side rail's numbers on the research page | main thread | none |
| T7 | W5.2 and 5.3, the rail's row, frame, groups, button, account | build agent | T4, T6 |
| T8 | W5.4 and 5.5, the three Blocks and the docs | build agent | T7 |
| T9 | W6, the menu fill, the media preview, the old names, the two found faults | build agent | T8 |
| T10 | W7 and W8, Folio closed and the product folders | docs agent | T5 |
| T11 | W9, release and close | main thread | all |

The goal file sets `max: 80`. T1 and T6 start together. T2 to T9 move files or touch kol-component and kol-theme, so they run one after another. Each box is ticked when its acceptance lines are read true, by the main thread, not by the agent's word.

## TALK

None open. The calls this plan makes for him, each his to overturn before or after:

- The chess parts stop being a KOL package and live in the chess repo (W2).
- The old showcase's pages are retired with nothing carried over (W3.3).
- The app rail takes the reference shape in every app, at 256 wide where he set 380, with the grab strip kept (W5).
- A menu takes its button's colour, which replaces the menu ground set on 2026-12-20 (W6.1).
- Folio's four display sizes stay, and the reader's paper settings are struck (W7).

## PARKED

None. Carried by tickets in the repos that own them: ASD-STE100 (dotfiles), the general Docs page (kol-chess), `ShowcaseCliTab` (here, a later session), kol-hq's `Icon` import, kol-mirror's two ledger rows.
