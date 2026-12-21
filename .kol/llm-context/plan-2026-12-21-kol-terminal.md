# Plan — kol-terminal, done properly

**Raised:** 2026-12-21, his review of kol-terminal 0.1.0: "really no good views", "never crossed any mind check for reference?", "I asked many times for tetris and game of life", "its my literal tmux documentation".
**Status:** 2026-12-21: open. Not published until this plan closes.
**Shape:** W › phase › list.
**Laws carried:** no git, no publish (his word at the end); never rm; the site's terminal in kol-website is read, never edited; his dotfiles are read, never edited; scratch in `_local/tmp/334-kol-terminal-2/`.
**How a phase closes:** on its acceptance line. One look at the end, every view and every theme, light and dark, in a real KOL page.

## W1 — Check the engine against real references — TALK
Today the core is the site's own code, written from scratch; nothing was checked against an existing shell or terminal.
### 1.1 — The comparison
- The parser and line editor against established ones (a POSIX shell grammar for `| && || ; > >>` and quoting, readline/zsh line-editing keys, a terminal emulator for screen drawing such as xterm.js); what each does that ours does not, and what ours breaks.
- Written to `_local/tmp/334-kol-terminal-2/references.md`, one line a gap, with the reference's behaviour.
- Acceptance: every core file covered; each gap marked keep, fix or adopt.
### 1.2 — His call
- Keep ours and fix the gaps, or build on a library. His word before W2 builds on it.

## W2 — Help and keys built in
- `help` lists every program with its one line; `help <name>` prints that program's help. A program carries its own help (a `help` field beside the function); the built-ins get theirs.
- `keys` prints every shortcut from KEYMAP, grouped (rails, line editing, history, screen), aligned in two columns.
- The input's "type help" then answers.
- Acceptance: `help` lists all programs including the host's; `help grep` prints grep's; `keys` lists every KEYMAP entry, none missing.

## W3 — Themes that ship
- The site's six versions become named themes in the package: Terminal, Patch bay, Groovebox, Live code, TUI dashboard, Blue screen, with their colours copied from kol-website (`versions.js`, `versions/*/` CSS). KOL's own surface colours stay the default.
- A `theme` prop and a `theme <name>` command; the choice is kept.
- Acceptance: each theme measured equal to its site version (bg, fg, accent, dim); switching in the terminal changes it live.

## W4 — Programs that ship
### 4.1 — Games
- Life (Game of Life), Snake, Drop and Mines from the site's `games.jsx`, moved into the package as programs.
- Tetris: a real one, the seven four-cell pieces, first of the games (his ask, many times). Life (Game of Life) next. Drop is its own game with 2 to 5 cell pieces; it stays.
- Acceptance: each starts from its command, keeps its best score, quits on q and Esc.
### 4.1b — Art and animation (his pick, 2026-12-21)
- `figlet <text>`: big banner text in a few figlet fonts (the JS figlet library, fonts shipped with the package).
- `ansi <file>`: draws ANSI art (colour and block characters) from a file in a mount; a few pieces ship as samples.
- `img <file|url>`: any image to ASCII at the terminal's width (brightness to a character ramp; colour optional).
- `matrix`: Matrix rain until any key.
- `asciimation`: plays a frame file (the Star Wars one from asciimation.co.nz only if its licence allows; else one of our own).
- Reference: jQuery Terminal's demos (codepen.io/collection/LPjoaW) for how each looks and behaves.
- Acceptance: each runs from its command, fits the terminal's width, stops on Ctrl+C or q, and keeps 30 frames a second where it animates.

### 4.2 — Text editor
- `edit <file>` opens TerminalEditor on any mounted file: save, quit, unsaved warning, as the site's.
- Acceptance: a file edited and saved reads back with `cat`.
### 4.3 — His desk docs: `ref` and `note` — TALK
- `ref` and `note` are his tmux/desk documentation in `~/.dotfiles` (`bin/ref`, the cards in `ref/*.md`, `bin/note*`). In the terminal they read the same cards, with the same card names and tag filters.
- His call: how the cards reach the browser (copied in at build from `~/.dotfiles/ref`, or served by the host).
- Acceptance: `ref`, `ref keys tmux` and `note` print what the desk shows.

## W5 — ASCII video — TALK
- A program (`watch <source>`) draws a low-res ASCII picture of a live canvas or video in the screen, frame by frame.
- First source: kol-monitor's Raster module (its ascii effect) or any canvas the host hands in.
- His call: whether monitor runs in the same page as the terminal, or streams to it.
- Acceptance: a moving source plays in the terminal at a stated cells-per-row and frame rate.

## W6 — Real views
- A demo page with the terminal in a real KOL page (theme, fonts), every view (side, wide, full, overlay) and every theme, light and dark.
- Pictures to `_local/screenshots/`.
- Acceptance: the pictures show KOL type, not the browser's monospace; each view at its measured width.

## PARKED
- Publishing kol-terminal: at this plan's close, on his word.
