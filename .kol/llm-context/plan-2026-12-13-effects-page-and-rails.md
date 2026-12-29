# Plan — The effects page shows one Style, the two showcase rails match, and chess comes in

**Raised:** 2026-12-13, his look at `/foundations/effects` (his pictures: the whole page, the left rail, the right rail). Points verbatim:
- P1 *"why is the page trying to show every shadow in evry theme and set in the same page? thats doing too much. just show shadow i n set theme? right?"*
- P2 *"why are the icons so 'repeating' ?"*
- P3 *"why are the chevron so big … this is not workbox, workbox has small chevrons"*
- P4 *"not the same style on left and right, missing padding and icons and consistency"*
- And: *"sure new values"*, so the new shadows and glass stand and the before tiles go.
- P5 *"this surely cant be what ur proposing, dumping text values like this?"* … *"it could be like a button overlay something, but not like that"* … *"is taht the best way?"*
**Status:** BUILT 2026-12-13 (kol-theme 0.283.0, kol-workshop 0.58.0, kol-chess 0.15.0). Open: nothing here. Every phase can finish without his ruling (he took the ship decision and the kol-chess rebuild out: *"take this out, you are createing a plan that cant finish on goal loop, i just want goals that you can finish"*); those two and his docs note wait in plan-2026-12-13-chess-into-apps. W5 folded in from plan-2026-12-13-chess-into-apps on his word: *"ok can we add chess migration to this same plan"*.
**Shape:** W › phase › list.
**Laws carried:** RAIL, never panel or sheet; Tailwind first; no comments in code; a page that draws a value reads it from the theme, never a copy; editing a file with a catalog doc updates the doc in the same change.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright against his four points, pictures to `_local/screenshots/`.

## W1 — The effects page draws the Style and mode the site is in (P1)

### 1.1 — One column, the live theme — ✅ built 2026-12-13
- Cause: `FoundationsEffects.jsx` draws four fixed columns from `styles.json` (Default and Kolbox, light and dark) whatever Settings has the site on. It draws the real parts instead, styled by the live CSS, so changing the Style (⌘ + ,) or the mode changes the page.
- The before tiles, `usage/effects-before.json` and the old scale section leave (his *"sure new values"*); the old scale is aliases and nothing reads it.
- Each tile is a real part where one exists (a menu panel, a modal, a tooltip, a window, the bottom Rail, a glass chip over a picture) with its token name under it, nothing else. His words on the raw values: *"this surely cant be what ur proposing, dumping text values like this?"* … *"it could be like a button overlay something, but not like that"*.
- The tile is the button, with no extra control on it: hovering or focusing it shows the computed value in kol-component's Tooltip, one shadow layer per line, and pressing it copies `var(--kol-…)`, the thing code writes. His *"is taht the best way?"* moved it off a separate button: a button per tile is chrome for a value code never uses.
- `20-effects.md` keeps the four-column tables: the doc is the lookup, the page is the look.
- **Acceptance:** no tile shows a raw value at rest (no text under a tile contains `rgba(` or `px`); hovering a tile shows a Tooltip whose value equals the token read on `<html>`, and pressing it puts `var(<token>)` on the clipboard; the page has one column; with the site on Kolbox dark, every tile's computed `box-shadow` equals the token read on `<html>`, and the same holds after switching to Default light without a reload; `effects-before.json` is gone from `showcase/src`.

## W2 — Every rail row has its own icon (P2)

### 2.1 — The fallback icons — ✅ built 2026-12-13
- Cause: `showcase/src/lib/ShellChrome.jsx` line 164 gives any row missing from `RAIL_ICONS` a generic `folder` (a group) or `file` (a page). Styles, Effects and the four icon groups (Interface, Editor, Signal, External) fall through, so the rail shows four folders and two blank pages in a row.
- Each of those rows gets a named icon in `RAIL_ICONS`; the generic fallback stays only for rows built from data (vault folders), and the same check lists any hand-written row still falling through.
- **Acceptance:** on `/foundations/effects`, no two rows in the Foundations and Icons sections share an icon; a script over `shell-nav.js` and `RAIL_ICONS` lists 0 hand-written rows that reach the fallback.

## W3 — The left rail's chevrons at Workbox's size (P3)

### 3.1 — The chevron size — ✅ built 2026-12-13
- Cause: `packages/workshop/src/shell/RailSection.jsx` draws its chevron at a typed `size={16}`; Workbox's rows use the app chevron token, `--kol-app-chev-sm` (12, 14 on touch). The row chevron reads that token; any other typed chevron size in the workshop shell does too.
- **Acceptance:** every chevron in the showcase's left rail computes to the same width as `--kol-app-chev-sm` (12 on desktop); `rg "chevron-right" packages/workshop/src` finds no typed size.

## W4 — The right rail matches the left (P4)

### 4.1 — One row, both rails — ✅ built 2026-12-13
- Cause, to confirm by measuring both rails in Playwright first: `packages/workshop/src/shell/RightRail.jsx` draws its rows inside a ruled column with no left padding and 14 icons, the left rail's rows have padding and their own icon size, and the right rail's related-doc rows and This page rows have no icon at all while Back, Search, Copy path and Pin do.
- Both rails draw rows with the same part and the same padding, icon size and row height; every Links row carries an icon (a related doc gets the doc icon); This page stays a text list on its rule, the one deliberate difference, written in the shell doc.
- **Acceptance:** in Playwright the left and right rail rows report the same row height, left padding, icon size and gap, read by `getComputedStyle`; every row under Links has an icon; `04-compositions/11-shell-system.md` names This page as the one text-only list.

## W5 — Chess rebuilt in `apps/chess` on the current Styles

His words: *"take it in and build it in DS apss/chess develop it there, make it take the new styles and process everything that relates to it, then we decide if we take and ship the ai engine and everything, the database and the opponent engine, the review etc. … if we do then chess repo from their end just builds it again, like how fxr builds or record using folio."*

Where it stands (read 2026-12-13): `~/dev/projects/kol-chess` is about 6,300 lines of code plus a 5,000-line data file (`src/data/lightweight.js`), on kol-component 0.152 and kol-theme 0.121 against today's 0.444 and 0.282. Screens: Landing, Play (lobby, bot, new game), Stats, Insights, Database (query console, learn), engine Review, Openings, Settings. Brains: Stockfish over UCI (`src/engine/uci.js`), a trained opponent (`onnxruntime-web`, `public/models`, `train/` in Python), DuckDB in the browser (`src/database`). It imports kol-chess, kol-component, kol-dashboards, kol-framework, kol-icons and kol-shell.

### 5.1 — The read — ✅ built 2026-12-13
- Every file in `kol-chess/src` is read and sorted: a screen, a part that belongs in `packages/chess`, engine (Stockfish, opponent, review), data (DuckDB, books, sample games), or glue.
- Each screen's KOL imports are checked against today's packages: what was renamed, retired or replaced since 0.152.
- **Acceptance:** a table in this plan with every `src` file in one of the five groups and 0 unsorted; every KOL import named with its current form or marked gone.

The sort (62 files in `kol-chess/src`, 0 unsorted; where each went in `apps/chess/src`):

| Group | Files | In apps/chess |
|---|---|---|
| screen | LandingPage.jsx, SettingsPage.jsx, play/PlayLobby.jsx, play/PlayPage.jsx, play/BotPage.jsx, play/NewGameDialog.jsx, stats/StatsPage.jsx, insights/InsightsPage.jsx, insights/OpeningAutopsy.jsx, insights/Suggestions.jsx, insights/EngineSample.jsx, database/DatabasePage.jsx, database/QueryConsole.jsx, database/LearnTab.jsx, engine/AnalysisPanel.jsx, engine/ReviewPanel.jsx | same paths |
| part | lib/PasteGame.jsx, lib/resolveGame.js, lib/resolveGame.test.js | `GamePaste` and `utils/resolveGame.js` in packages/chess 0.15.0 (used by Analysis and Database); the app copies moved to `_local/retired/408-component-versions/246-chess-port-leftovers/` |
| engine | engine/uci.js, engine/uci.test.js, engine/useEngine.js, engine/EngineContext.jsx, engine/reviewRunner.js, play/opponent.js, play/personality.js, play/personality.test.js, play/__fixtures__/encoding.json | Stockfish behind `brains/stockfish.js` (fixture twin `stockfish.fixture.js`); reviewRunner is `brains/review.js`; the model's session is `brains/opponent.live.js` (twin `opponent.fixture.js`), personality.js keeps only the encoder |
| data | database/duck.js, data/sample-games.js, data/lightweight.js, openings/openings.js, openings/openings.tsv, openings/openingBook.js, openings/openingBook.test.js, play/opponents.js, play/styleBook.js, play/styleBook.test.js, insights/autopsy.js, insights/autopsy.test.js, insights/diagnose.js, insights/phaseSample.js, stats/aggregate.js, stats/aggregate.test.js, stats/namedOpenings.test.js | DuckDB is `brains/duck.live.js` (twin `duck.fixture.js`, schema `brains/schema.js`); sample-games serves the 10 bundled games unless `brains/mode.js` says LIVE; books, models and portraits in root `public/chess/` |
| glue | main.jsx, App.jsx, Shell.jsx, PageHeader.jsx, useEmbed.js, index.css, board/Rail.jsx, board/Stage.jsx, lib/rules.js, lib/rules.test.js, lib/gameHandoff.js, play/timeControls.js, play/timeControls.test.js, play/promotion.test.js, assets/hero.png, assets/react.svg, assets/vite.svg | same paths; the three assets were unused Vite leftovers, moved to `_local/retired/408-component-versions/246-chess-port-leftovers/` |

KOL imports, today's form:

| Was | Now |
|---|---|
| kol-component `PageHeader` (app-local wrapper) | `SectionText` with `variant`, kept as app glue `PageHeader.jsx` |
| `LabeledControlSection` | `ControlSection` |
| `MenuDropdownItem` | `MenuRow` |
| `Button variant` ghost, grey, primary, secondary | `tone` ghost, grey, primary, inverted (`accent` stays a variant) |
| `kol-display-section`, `kol-display-subsection` | gone: `kol-sans-display-02 uppercase`, `kol-sans-display-03 uppercase` |
| `text-fg-secondary` | gone: `text-fg-64` |
| hand-drawn progress bars | `ProgressBar` |
| raw `<label>` rows and `<input type="range">` | `LabeledControl`, `Slider` |
| every other kol-chess, kol-component, kol-dashboards, kol-framework, kol-icons and kol-shell name | unchanged, still exported |

### 5.2 — `apps/chess` stands up on today's packages — ✅ built 2026-12-13
- A Vite app in `apps/chess` on the workspace packages, routes for every screen, the engine and data behind fixtures (as Folio runs on its fixture vault).
- **Acceptance:** every route loads in Playwright with 0 page errors in Default and Kolbox, light and dark; nothing loads Stockfish, the model or DuckDB in fixture mode (no `.wasm` or `.onnx` request).

### 5.3 — The screens take the Styles — ✅ built 2026-12-13
- Each screen is rebuilt on KOL parts and tokens; a part two screens share, or that another app would use, moves to `packages/chess`.
- **Acceptance:** `validate:consumption`, `validate:shadows` and `validate:comments` cover `apps/chess` and are clean; `scan-theme-unused` lists no class `apps/chess` writes that the theme lacks; each screen pictured in both Styles in `_local/screenshots/`.

### 5.4 — The brains behind one boundary — ✅ built 2026-12-13
- Stockfish, the opponent, the review runner and DuckDB sit behind one module per brain with a fixture twin, so a screen never imports an engine directly.
- **Acceptance:** `rg` finds no import of `stockfish`, `onnxruntime-web` or `@duckdb/duckdb-wasm` outside the brain modules; switching fixture to live changes one line and the Play and Review routes run a real game in Playwright.
