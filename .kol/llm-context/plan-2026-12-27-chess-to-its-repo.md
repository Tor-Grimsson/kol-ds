# Plan: The chess app moves to the kol-chess repo

**Raised:** 2026-12-27, the user: "so chess is now ready for repo?" then "just fucking plan it I guess". Earlier the same day: "is chess ready for the chess repo?"
**Status:** SUPERSEDED 2026-12-27 by `plan-2026-12-27-next-chess-move-side-rail-folders.md` (W1 and W2 there, corrected from a read of both repos).
**Shape:** W › phase › list.
**In one line:** the app built here in `apps/chess` replaces the old app in `~/dev/projects/kol-chess/src`, runs there on the published packages, and then leaves this repo.
**Laws carried:** nothing is deleted, in either repo: what leaves a tree moves to that repo's `_local/retired/NNN-<what>/` with a line in its index; no git in either repo; no deploy (pushing and Vercel are his); the kol-chess repo's own rules are read first (`.kol/llm-context/ARCHITECTURE.md` and `AGENT-CONTEXT.md` there); no em dash, no middot.
**How a phase closes:** on its measurable acceptance line. One browser look when the plan closes (the app served from the kol-chess repo, dark and light, 1440 and 390). No render check and no full gate run in this plan: the packages were checked at today's release and are not changed here.

## Measured before planning

- `~/dev/projects/kol-chess` holds an older app: `src` (976K, with `App.jsx`, `Shell.jsx`, `LandingPage.jsx`), on kol-chess 0.20.0, kol-component 0.465.0, kol-shell 0.181.0, kol-theme 0.306.0. Its newest session log is 2026-09-01.
- It already holds what the new app serves: `public/books`, `engine`, `masters`, `models` (the same folders as this repo's `public/chess`), plus `favicon` and `fonts` (6.3M) that this repo's app does not have.
- It holds more than the app here does: `train/` has five more scripts (`check_shipped.py`, `emit_js.py`, `export.py`, `report.py`, `verify.py`), `scripts/` has the book builders, `docs/documentation` has the data pipeline and database pages, and `vercel.json` rewrites every address to `index.html`.
- The app here (`apps/chess`, `src` 1.5M) takes ten KOL packages as `workspace:*`, serves `../../public` (so its files are under `/chess/…`), and one test reads `public/chess/models/moves.json` by a path outside the app. Three `@codemirror` packages in its dependencies are imported by nothing.
- This repo names the app in 13 lines of `scripts/validate-render.mjs`, `scripts/validate-app-pages.mjs` and `tools/phone-*.js`, and documents it in `docs/documentation/09-apps/02-chess/` (9 pages).

## W1: The app runs in the kol-chess repo

### 1.1: What only the old app has

- Before anything moves, list every file under the old `src` and `public` with no counterpart in the new app, and rule each one from the code: the new app covers it, or it is carried over, or it is retired. The list is written into this plan under this phase.
- The paths differ: the old repo serves `/models/…`, the new app asks for `/chess/models/…`. One answer for all four folders: the repo's `public` gains a `chess` folder holding them, so the app's addresses stay as built.

**Acceptance:** the list exists with a ruling on every line and 0 lines marked unknown.

### 1.2: The source moves

- The old `src` moves to `kol-chess/_local/retired/NNN-old-app-src/` (and `_local/` is added to that repo's `.gitignore` if missing). `apps/chess/src` is copied in as the new `src`, with `index.html`. What 1.1 ruled carried over goes in with it.
- `package.json` there: the ten KOL packages at today's published ranges (kol-chess `^0.23.0`, kol-component `^0.468.0`, kol-shell `^0.184.0`, kol-framework `^0.94.0`, kol-theme `^0.309.0`, kol-database `^0.2.0`, kol-search `^0.6.0`, kol-icons `^0.86.0`, kol-dashboards `^0.30.0`, kol-terminal `^0.6.1`); the three unused `@codemirror` packages, `@uiw/react-codemirror`, `gsap` and `stockfish` leave if nothing in the new `src` imports them.
- `vite.config.js` there keeps its own port and plugins and loses `publicDir: '../../public'`. The test's path to `moves.json` points at the repo's own `public`.
- The repo's `train/`, `scripts/`, `vercel.json` and `docs/` stay as they are.

**Acceptance:** `pnpm install` in kol-chess resolves with 0 `workspace:` ranges and 0 unmet KOL peers; `grep -r "\.\./\.\./public\|workspace:" kol-chess/src kol-chess/package.json kol-chess/vite.config.js` returns nothing.

### 1.3: It runs there

- The app's tests run in the kol-chess repo. The app is served from there on its own port (started for the check, stopped by its PID).
- The phone tools (`tools/phone-check.js`, `phone-compare.js`, `phone-inline.js`) are copied to `kol-chess/tools/` with the address as their argument, since they check this app and nothing else.

**Acceptance:** 105 of 105 tests pass there; every route in the app's route list answers with 0 page errors and 0 failed requests (models, books, engine and masters included); the bot plays one move; `/database` returns rows; `phone-check` reads 0.

## W2: The app leaves this repo

### 2.1: Out of the tree

- `apps/chess` moves to `_local/retired/NNN-chess-app/ (the next free number)` with a line in the index. `public/chess` (35M) moves with it to the same folder, after a check that nothing else in this repo reads it.
- The chess lines leave `scripts/validate-render.mjs` (routes and allowances), `scripts/validate-app-pages.mjs` reads what is left, and `tools/phone-*.js` move to `_local/retired/NNN-chess-app/tools/` since their only subject is gone. The root `package.json` script for the app leaves.

**Acceptance:** `grep -rn "apps/chess" scripts tools package.json pnpm-workspace.yaml` returns nothing; `pnpm install --offline` settles; the gates `syntax imports app-pages homes vault-links roster` are clean.

### 2.2: The parts keep a page

- With the app gone, nothing in this repo draws kol-chess's parts. `apps/showcase` takes kol-chess as a dependency and gains one page per shipped part group (board, clocks and player bar, the game card, the hover board, the result mark), from the examples that already exist in the old showcase's previews where there is one.
- The render check then measures those pages in place of the app.

**Acceptance:** every export of `packages/chess/src/index.js` that draws is on a showcase page (the `roster` gate reads 0 for kol-chess); `pnpm validate:render showcase` is clean, run once.

## W3: The words follow

### 3.1: Docs in both repos

- This repo: `docs/documentation/09-apps/02-chess/` moves to the kol-chess repo's `docs/documentation/` as its app pages (numbered after what is there), and `09-apps/INDEX.md` keeps one line saying where the app lives. `10-products/03-chess` (the product: the parts and how they are used) stays here. `ARCHITECTURE.md` and `AGENT-CONTEXT.md` here say the app has left.
- The kol-chess repo: its `AGENT-CONTEXT.md` gets one entry (the app is the one built in kol-ds-ui, the versions it stands on, where the old one went), and its README's run command is checked.
- The two docs pictures that show old screens (`games.png`, `statistics.png`) are retaken from the app in its new home.

**Acceptance:** `vault-links`, `homes` and `frontmatter` clean here; 0 links from this repo's docs into `09-apps/02-chess/`; the kol-chess repo's docs index lists the moved pages.

## Running it as a goal

| Box | Work | Who |
|---|---|---|
| T1 | W1.1 | main thread, read only |
| T2 | W1.2, 1.3 | one build agent, working in `~/dev/projects/kol-chess` |
| T3 | W2.1 | main thread |
| T4 | W2.2 | one build agent |
| T5 | W3.1 and the look | docs agent, then the main thread |

T3 starts only when T2's acceptance reads true: the app does not leave here before it runs there.

## TALK

None.

## PARKED

- Deploying the new app (the push and Vercel): his.
- The general Docs page on the scraping and the dataset (chess plan 8.3): it is the chess repo's, written there after this move.
- His real game archive in place of the sample games: after the move, in the chess repo.
