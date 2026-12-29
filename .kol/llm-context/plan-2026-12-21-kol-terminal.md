# Plan — kol-terminal, done properly

**Raised:** 2026-12-21, his review of kol-terminal 0.1.0: "really no good views", "never crossed any mind check for reference?", "I asked many times for tetris and game of life", "its my literal tmux documentation".
**Status:** closed 2026-12-21: kol-terminal 0.2.0 published; every acceptance line read (package `pnpm test`, the browser look on `/demo/terminal`, pictures 454 to 461). His yes on the four calls (1.2, 4.3, W5, 7.3) given 2026-12-21; published as 0.2.0 on 2026-12-21, KolTerminal ticket closed.
**Shape:** W › phase › list.
**Laws carried:** no git, no publish (his word at the end); never rm; the site's terminal in kol-website is read, never edited; his dotfiles are read, never edited; scratch in `_local/tmp/334-kol-terminal-2/`; the package's docs live in its README, never the vault; a brief for a port says "port, don't rewrite" and lists its proofs.
**How a phase closes:** on its acceptance line. One look at the end, every view and every theme, light and dark, in a real KOL page.

## W1 — Check the engine against real references — ✅ built 2026-12-21
Today the core is the site's own code, written from scratch; nothing was checked against an existing shell or terminal.
### 1.1 — The comparison
- The parser and line editor against established ones (a POSIX shell grammar for `| && || ; > >>` and quoting, readline/zsh line-editing keys, a terminal emulator for screen drawing such as xterm.js); what each does that ours does not, and what ours breaks.
- The references found 2026-12-21: just-bash (vercel-labs, name unverified) for the shell rules, jQuery Terminal for line editing and keys; also seen: xterm.js, WebContainers, ttyd/gotty.
- Written to `_local/tmp/334-kol-terminal-2/references.md`, one line a gap, with the reference's behaviour.
- Acceptance: every core file covered; each gap marked keep, fix or adopt.
### 1.2 — His call — his yes 2026-12-21
- Keep ours and fix the gaps, or build on a library. His word before W2 builds on it.
- Decided: keep ours; the FIX lines of `references.md` are fixed ($VAR, $?, globs, < and 2>, !!, Ctrl+Y, Tab in quotes) and proved in `core/shell.check.mjs`. Adopting just-bash or xterm.js would give up KOL type and links.

## W2 — Help and keys built in — ✅ built 2026-12-21
- `help` lists every program with its one line; `help <name>` prints that program's help. A program carries its own help (a `help` field beside the function); the built-ins get theirs.
- `keys` prints every shortcut from KEYMAP, grouped (rails, line editing, history, screen), aligned in two columns.
- The input's "type help" then answers.
- Acceptance: `help` lists all programs including the host's; `help grep` prints grep's; `keys` lists every KEYMAP entry, none missing.

## W3 — Themes that ship (his word, twice: the CLI themes ship with kol-terminal) — ✅ built 2026-12-21, measured equal in the browser
- The site's six versions become named themes in the package: Terminal, Patch bay, Groovebox, Live code, TUI dashboard, Blue screen, with their colours copied from kol-website (`versions.js`, `versions/*/` CSS). KOL's own surface colours stay the default.
- A `theme` prop and a `theme <name>` command; the choice is kept.
- Acceptance: each theme measured equal to its site version (bg, fg, accent, dim); switching in the terminal changes it live.

## W4 — Programs that ship
### 4.1 — Games — ✅ built 2026-12-21
- Life (Game of Life), Snake, Drop and Mines from the site's `games.jsx` (kol-website `apps/cli/src/shared/cli/games.jsx`), moved into the package as programs.
- Tetris: a real one, the seven four-cell pieces, first of the games (his ask, many times). Life (Game of Life) next. Drop is its own game with 2 to 5 cell pieces; it stays.
- Acceptance: each starts from its command, keeps its best score, quits on q and Esc.
### 4.1b — Art and animation (his pick, 2026-12-21) — ✅ built 2026-12-21; asciimation.co.nz's Star Wars is not licensed for reuse, so a squid of ours ships
- `figlet <text>`: big banner text in a few figlet fonts (the JS figlet library, fonts shipped with the package).
- `ansi <file>`: draws ANSI art (colour and block characters) from a file in a mount; a few pieces ship as samples.
- `img <file|url>`: any image to ASCII at the terminal's width (brightness to a character ramp; colour optional).
- `matrix`: Matrix rain until any key.
- `asciimation`: plays a frame file (the Star Wars one from asciimation.co.nz only if its licence allows; else one of our own).
- Reference: jQuery Terminal's demos (codepen.io/collection/LPjoaW) for how each looks and behaves.
- Acceptance: each runs from its command, fits the terminal's width, stops on Ctrl+C or q, and keeps 30 frames a second where it animates.

### 4.2 — Text editor — ✅ built 2026-12-21
- `edit <file>` opens TerminalEditor on any mounted file: save, quit, unsaved warning, as the site's.
- Acceptance: a file edited and saved reads back with `cat`.
### 4.3 — His desk docs: `ref` and `note` — ✅ built 2026-12-21; source his yes 2026-12-21: the host serves the cards as a `desk` mount (the demo copies them in)
- `ref` and `note` are his tmux/desk documentation in `~/.dotfiles` (`bin/ref`, the cards in `ref/*.md`, `bin/note*`). In the terminal they read the same cards, with the same card names and tag filters.
- His call: how the cards reach the browser (copied in at build from `~/.dotfiles/ref`, or served by the host).
- Acceptance: `ref`, `ref tmux bookmark` and `note` print what the desk shows (`ref keys` is no longer a card in `bin/ref`).

## W5 — ASCII video — ✅ built 2026-12-21; his yes 2026-12-21: same page, the host hands `watch` a canvas through `sources`; `plasma` ships
- A program (`watch <source>`) draws a low-res ASCII picture of a live canvas or video in the screen, frame by frame.
- First source: kol-monitor's Raster module (its ascii effect) or any canvas the host hands in.
- His call: whether monitor runs in the same page as the terminal, or streams to it.
- Acceptance: a moving source plays in the terminal at a stated cells-per-row and frame rate.

## W7 — The look: a TUI, never an empty prompt (his references, 2026-12-21)
His words: "I just want a look not empty bla." References: Figma `sYFRZDqyMIPn3aoNVML2xy` node 40:131 (29 pictures); his four in `_local/tmp/334-kol-terminal-2/refs/` (1 speed dashboard, 2 window overlay, 3 Bagels, 4 Hazelnut).
### 7.0 — Proposals first — picked 2026-12-21: Kolkrabbi in TG Gullhamrar 16, white, hatch shadow; the blue-print octopus in braille beside the home panels (pictures 468, 469). Now the package defaults; home layout stays dashboard
- A proposal page in `_local/reference/` before any package code: the KOLKRABBI banner in about four figlet fonts with two or three stripe treatments, and the home screen in three layouts built from his references.
- Each shown in all six themes, light and dark; pictures to `_local/screenshots/`.
- Acceptance: he has picked a banner and a layout; 7.1 and 7.2 build only those.
### 7.1 — The TUI parts — ✅ built 2026-12-21
- Panels drawn in box characters with the title cut into the top border (`┌ Statistics ──`), a tab row (`● Dashboard │ ○ Rules │ ○ Log`), a key-hint bar at the bottom (`Tab: views  ?: help  t: theme  q: quit`), and a status box.
- Inside panels: box-drawing tables with one lit row, dot/braille line charts, bar meters, label-value lists, `[k] action` lists.
- Every colour from the theme (W3), so each theme repaints them.
- Acceptance: each part renders in the terminal's grid at any width, borders unbroken; switching theme recolours all of them.
### 7.2 — A home screen, not a blank prompt — ✅ built 2026-12-21 with all three layouts and four fonts as props; his pick sets the defaults and the rest retire
- The terminal opens on a dashboard (picture 4's shape): a big block-letter banner, a stats panel, a quick-actions panel, the key-hint bar; the prompt sits under it.
- A KOLKRABBI block-letter banner in kol-terminal: two-tone stripes in theme colours, with a drop outline, as Hazelnut.
- Acceptance: a fresh terminal shows the home screen with the KOLKRABBI banner; `clear` and `home` bring it back.
### 7.3 — Where it lives — ✅ built 2026-12-21 as `variant="inline"`, shown in a KOL ModalDialog and a HubSettingsRail tab (pictures 459, 460); his yes 2026-12-21
- Overlay: a window with a title bar and the terminal as its body (picture 2).
- In fxr: a page of the settings window with the CLI inside (his idea); the window is the DS's, kol-terminal only fills its body.
- Acceptance: the same terminal body runs in the side Rail, the overlay window and a settings page with no change to its code.

## W6 — Real views — ✅ built 2026-12-21: `/demo/terminal`, pictures in `_local/screenshots/` 454 to 461
- A demo page with the terminal in a real KOL page (theme, fonts), every view (side, wide, full, overlay) and every theme, light and dark.
- Pictures to `_local/screenshots/`.
- Acceptance: the pictures show KOL type, not the browser's monospace; each view at its measured width.

## W8 — TerminalRail hosts the cli's shell (kol-website's ask, 2026-12-21; the cli's own Rail retires after it)

### 8.1 — The host's folder and io — ✅ built 2026-12-21, read in the browser on a scratch host (`_local/trash/340-terminal-host/`); the snapshot is kol-website's to run
- `cwd` + `onCwd`, with `null` for "the page's own folder" (`shown(null)` must not crash); `extendIo(io) => io` so the host adds `navigate`, `data`, `legacy` and its own `env` keys.
- **Acceptance:** a host program calling `io.setDir(null)` then `pwd` prints the host's folder; a program reads a key the host added through `extendIo`.

### 8.2 — Header, completion, built-ins, ids — ✅ built 2026-12-21, read in the browser on a scratch host (`_local/trash/340-terminal-host/`); the snapshot is kol-website's to run
- `title(cwd, app)` for the header text; `candidates(word, first)` merged into Tab; `builtins={false}` or a list to switch TerminalRail's own programs off; `inputId` for the input.
- **Acceptance:** with `builtins={false}`, `help` falls to the host; Tab offers a host candidate; the input carries the given id; kol-website's terminal snapshot passes on TerminalRail.

## PARKED
- A Kolkrabbi OG image (1200×630) in the terminal look: a terminal window with traffic lights on a solid colour ground, a boxed welcome line, the word in Gullhamrar blocks with its shadow, a "Press Enter" line under it. His reference: the Claude Code welcome picture (2026-12-21). Later, on his word; it belongs to the site's front door (/front-door).
