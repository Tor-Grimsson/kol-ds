# Plan: a CLI tab, with Pulse and a database viewer running in it

**Raised:** 2026-12-28, the user, taking up `lobby/inbox/ShowcaseCliTab.md`. His words:
- P1: "open a plan for the cli tab"
- P2: "and pulse in website"
- P3: "and make a cli version of the datbase"
- P4: "the pages should hold a terminal window to show how it would look. similar to how f.e. https://terminaltrove.com/abtop/ where this is a live window"
- P5: "you dont need anything, you just go in website grab it and take it to here and tell website what happened and leave a log"

**Status:** BUILT and published 2026-12-28. The render check was not run again after its last fix, on his word.
**Shape:** W › phase › list.
**Laws carried:** the DS owns the UI (ARCHITECTURE §10). Packages ship raw source (§4). An engine never depends on a UI package (§3). A part many repos use lives here (§13). Gates run once, last, on his yes (§11). Text on a page is short and plain. No em dash, no middot.
**How a phase closes:** on its acceptance line. One browser look when the plan closes, in light and dark, at 1440 and 390.

## The idea

A program is written once and runs in two places: a real terminal, and a window on a page. It draws a frame of text and answers keys. In a terminal, Node prints the frame. On a page, `TerminalWindow` draws the same frame and hands it the same keys. So the window is the program itself running in the browser, with no server and no recording.

The reference is Terminal Trove's abtop page, read in his Chrome 2026-12-28:

- The still picture carries a button, Click to try abtop. Pressing it puts the live window in its place, wider than the text column.
- It appears to run in the browser: pressing the button downloads a WebAssembly file and what look like disk files, then the window draws on a canvas. Their scripts also hold code for a server connection, and whether abtop uses it was not seen.
- S, M and L change the window's size, not the letters. L is a little wider and has more rows, and abtop fills them.
- The arrow keys move abtop's lit row. Ctrl+] leaves the terminal. Stop brings the still picture back.
- On a phone it does not run; the page says to open it on a computer.

## What exists

| Thing | Where | State |
|---|---|---|
| Pulse, the program | `packages/pulse` | Published 0.1.0. `frame()` is plain text drawing; `run()` is tied to Node |
| Pulse, the site | `kol-website/apps/pulse/src/App.jsx` | Draws `frame()` with its own `AnsiLine`, `INK`, `useColumns`, `useFeed`. No keys, no window |
| Pulse's feed | `metric.kolkrabbi.io/api/pulse` | A page on any address may read the public answer |
| Database, the logic | `packages/database/src/core` | Plain JS: tabs, grid, filter, sorting, completion, keys |
| Database, the state | `packages/database/src/useDatabase.js` | A React hook, so a terminal cannot use it |
| Database, sample data | `apps/showcase/src/blocks/layouts/database.jsx` | Boats and trips, with a small SQL reader |
| The old terminal look | `_local/retired/351-database-terminal-look` | A web page drawn like a terminal, not a terminal program. For reading only |

## W1: One program, two places (kol-terminal)

### 1.1: The screen and the program contract (P4)

- `screen()` and its colours move from `packages/pulse/src/draw.js` to a new plain module, `@kolkrabbi/kol-terminal/screen`. kol-pulse imports it from there and re-exports it.
- It gains what the database needs: a lit run (reverse), a cursor, rounded box corners as an option, and a box title with its key.
- A program is `{ title, start({ cols, rows, draw, exit }) }`, and `start` answers `{ key, resize, stop }`. Keys arrive under one set of names (`up`, `enter`, `ctrl+s`, `a`), whichever place they come from.
- Acceptance: `kol-pulse --once` prints the same bytes before and after the move for the same reading, history, time and size. The module imports nothing from React or Node.

### 1.2: Running a program in a terminal (P3)

- `@kolkrabbi/kol-terminal/run` is Node only: the alternate screen, raw keys turned into the shared names, resize, and the terminal put back on quit, Ctrl+C and a crash. It is what kol-pulse's `run()` does today, taken out.
- kol-pulse's `run()` becomes a program on it.
- Acceptance: under a pty, `q`, Ctrl+C and a thrown error each leave the cursor shown and the main screen back. Pulse's flags and exit codes are unchanged.

### 1.3: `TerminalWindow` (P4)

- New in kol-terminal: `<TerminalWindow program={program} />`. A bar over the program: its name and Running or Stopped at the left; Stop or Run, then S, M and L at the right.
- The controls are KOL's own: `Button` and `ToggleGroup`. The window's colours are the terminal's themes, and it starts on `kol`, so it follows light and dark.
- S, M and L set the window's size and the letters stay the same, as on the reference. The program gets the new columns and rows and redraws, as it does in a terminal.
- It is drawn on a grid of cells, so lines and blocks join with no gaps. Pulse's site had to draw its banner on a canvas for this reason; that code is the start.
- It starts when it is scrolled into view and pauses when it leaves. It takes keys only when clicked or focused, and shows when it has them. Ctrl+] or a click outside hands them back to the page, as on the reference, so Esc and Tab stay the program's and nobody is trapped; the bar names the key while it holds them.
- A click on a cell reaches the program as `click` with its column and row.
- On a phone it runs too, where the reference does not: the program gets the columns that fit, and a row of its main keys to press under it.
- A reader on a screen reader gets the program's name and one sentence of what it shows, not a wall of characters.
- Acceptance: at 1440 and 390 no row is wider than the window; two box lines that meet have 0 empty pixels between them; L gives more rows than M, and M more than S, with the same letter height; with the window unfocused the page's own keys work, and Ctrl+] gives them back; Stop leaves 0 timers running.

## W2: The database in a terminal (P3)

### 2.1: The state without React

- The rules in `useDatabase.js` (open a table, run, sort, save, close, history, a late answer that is dropped) move to `packages/database/src/core/session.js`, a plain object that says when it changed. `useDatabase` becomes a thin hook over it.
- Acceptance: `DatabaseScreen` and `DatabaseWindow` behave as now with no change to their props, and the package's test covers open, run, sort, save and a late answer in plain Node.

### 2.2: The program

- New package `@kolkrabbi/kol-database-cli`, command `kol-database`. It is its own package so the web viewer does not carry a command, as kol-pulse is its own.
- The layout follows vi-sql, his saved reference: Tables at the left, a row of tabs, the query, the result, and the keys on the last row. Under 90 columns Tables folds away and one key brings it back.
- Keys are the web viewer's own list (`KEYMAP`), with what a terminal cannot send replaced: Ctrl+R runs, since a terminal has no ⌘ Enter. `1`, `2` and `3` or Tab move between Tables, Query and Result.
- It has the web viewer's parts: open a table, write and run a query, complete a name, sort a column, filter the rows with the same words, look at one row, saved queries, history, help.
- Colour is the terminal's own, as Pulse: blue for the box in use, yellow for column names, green for time, red for errors, dim for the rest.
- Acceptance: on the boats sample, a script that sends keys opens a table, runs a query, sorts, filters and quits, and each frame holds the rows the web viewer gives for the same steps. No frame is wider or taller than the size it was given, from 40 by 16 to 200 by 60.

### 2.3: Opening a real database

- `npx @kolkrabbi/kol-database-cli shop.db` opens a file. SQLite is read with the reader built into Node. DuckDB, Parquet and CSV go through the `duckdb` command when it is installed; without it the program says what to install.
- With no file it opens the boats sample, so the first run always shows something.
- It opens read only. `--write` allows changes.
- `--query "SELECT …"` prints one result and exits, for scripts.
- The Node version it needs is the first one whose SQLite reader works with no flag, checked when built and written in the README.
- Acceptance: a SQLite file and a Parquet file each list their tables and answer a query; `DELETE` without `--write` is refused and the file's hash is unchanged; a missing file exits 1 with one line. From an empty folder, npx installs no React.

## W3: The CLI tab in the showcase (P1, P4)

### 3.1: The tab

- A CLI section between Charts and Theme, at `/cli`, with two pages: Pulse and Database. Its landing lists them, as the other sections do.
- Terminal stays under Components: that page is the parts, this tab is the programs made with them.
- Acceptance: CLI is in the top bar, the phone menu and the search, and `/cli`, `/cli/pulse` and `/cli/database` open.

### 3.2: One page for a program (P4)

- From the top: the name and one sentence, the live window at the full width of the page, the line to run with a copy button, its keys, its flags, and where it reads its data.
- The keys and flags are read from the package, so the page cannot fall behind.
- Pulse runs on the studio's real feed. When the feed does not answer it says offline, as in a terminal; no made-up numbers.
- Database runs on the boats sample, in the page.
- Acceptance: on both pages the window runs on load with 0 console errors, and pressing a key listed under Keys changes the frame.

### 3.3: The docs

- `07-pulse` and `01-database` in `docs/documentation/10-products/` get the new parts, and the Terminal row under Database's Versions reads built. `06-terminal` gets `TerminalWindow` and the program contract. The package table gets its new row.

## W4: Pulse moves here from kol-website (P2, P5)

### 4.1: Grab it

- `kol-website/apps/pulse` is copied here as `apps/pulse`: the page, its text word for word, its head tags, icons and `vercel.json`. Command `pnpm pulse`, port 5199, as there.
- It reads the packages in this repo directly, so it waits for no release.
- What belongs to it comes too: its two docs pages (`09-pulse/INDEX.md`, `01-landing.md`) become a page in `09-apps/`, with a row in the stations table. Its open landing plan (`2026-12-21-pulse-landing.md`) is copied into this repo's plans.
- The feed stays in kol-website (`apps/metric/api/pulse.js`); it is Metric's.
- Acceptance: `pnpm pulse` here shows the same page as the site does today, at 1440 and 390, light and dark, with 0 console errors, before anything in it is changed.

### 4.2: The live window in it

- Its still picture becomes `TerminalWindow` on the same program, so `AnsiLine`, `INK`, `useColumns`, `useFeed` and the alias in `vite.config.js` leave the app. The banner, the text and the run line stay.
- Acceptance: the page shows a running Pulse that answers `r`, and those four helpers have 0 uses.

### 4.3: Tell kol-website, and leave a log

- In kol-website, `apps/pulse` moves to its `_local/retired/` with a row in the index there. Nothing is deleted. Its `pnpm pulse` command goes.
- Its docs say where Pulse is now: the two Pulse pages become one pointer, and the rows in `docs/documentation/INDEX.md` and `01-hosting-dns.md` name this repo.
- A session log in kol-website says what left, where it went, what stayed (the feed) and why. The same is logged here.
- The address pulse.kolkrabbi.io stays. Its Vercel project `kol-pulse` builds from kol-website today, and the live page keeps running as it is. Pointing the project at this repo's `apps/pulse` is a ticket in kol-website's lobby and blocks nothing (his word, 2026-12-28).
- Acceptance: a search for `apps/pulse` in kol-website, outside its logs, plans and `_local`, finds only lines that name this repo; its other apps start as before.

## W5: Finish

### 5.1: Publish and close

- On his yes: the full gates once, then kol-terminal, kol-pulse, kol-database and the new kol-database-cli. The kol-theme fix that brings the Rot headline back goes in the same release.
- `ShowcaseCliTab` closes.

## Order

4.1 first, since it needs nothing. Then W1, then 4.2 and W3's Pulse page, W2, W3's Database page, 4.3, and W5 last.

## Decided here, his to overrule

- Pulse the program stays the package `@kolkrabbi/kol-pulse`, and the site and the showcase page both run it. Its feed stays with Metric.
- The window runs the program in the browser. Ours needs no emulated machine and no big download, because our programs are JavaScript already.
- It runs when it comes into view, with no button to press first, since there is nothing heavy to fetch.
- xterm.js stays out, as already ruled for Terminal. These programs draw whole frames, so a small grid of our own is enough.
