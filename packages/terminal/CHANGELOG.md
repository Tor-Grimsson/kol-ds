# @kolkrabbi/kol-terminal

## 0.12.0: 2026-12-31

- BREAKING, change of look: the text is 14 on 1.6 (22.4), as a code block. Caps are 14 and the aside 19. Size `s` is 45rem wide, 80 columns.
- Needs kol-theme 0.319.0.

## 0.11.1: 2026-12-29

- FIX: `TerminalWindow` lights its line only when the keys came to it by Tab. A click no longer lights it; the head still says Ctrl+] leaves.

## 0.11.0: 2026-12-29

- `TerminalRail` takes `variant="slide-in"`: at the right edge, 36rem wide, the screen's height, a line at its left only.
- `TerminalWindow` takes `fill`: as large as its box, with no line round it. S, M and L are then letters of 11, 13 and 16.
- CHANGE OF LOOK: the floating window has a corner of 12.
- CHANGE OF LOOK: the `banner` home has the word in the middle and the key hints at the foot.

## 0.10.0: 2026-12-29

- `TerminalWindow` takes `frameless`: the program alone, filling the box it is put in.

## 0.9.0: 2026-12-29

- `TerminalRail`: Escape ends what is running, and closes the terminal when nothing is.

## 0.8.0: 2026-12-28

- `./run`: a program with `mouse: true` gets clicks and the wheel in the terminal, as `click(col, row)` and `wheel(by)`. One without it is unchanged.

## 0.7.0: 2026-12-28

- `TerminalWindow`: a terminal program running on a page, with stop, run and three sizes.
- `./screen`, `./keys` and `./run`: what a program draws with, the key names, and running it in a real terminal.

## 0.6.1: 2026-12-27

- `ref` and `note` read a card's title with a pattern in place of a built one. Nothing they print changes.

## 0.6.0: 2026-12-27

- BREAKING: the home screen draws no picture unless one is passed (`TerminalHome picture`, `TerminalRail homePicture`). The octopus was the default; pass `OCTOPUS` to keep it.
- `Art` gives each character one cell, as `Banner` does: the home screen's octopus no longer runs over the boxes beside it in the dashboard and split layouts.

## 0.5.0: 2026-12-26

- `TerminalRail` `side` and `wide` open as a centred window, not an edge rail: no page push (`--kol-terminal-push` is gone), no drag grip, no kept width. A rail opens at 380 at most. `RailGrip` and `useRailWidth` stay for a host's own rail.
- The window's shadow is `--kol-modal-shadow`, the one KOL's other windows cast. Needs kol-theme for its shadow.

## 0.4.0: 2026-12-21

- TerminalRail hosts a host's own shell: `cwd` + `onCwd` (null is the host's own folder; programs see `~`), `extendIo(io)` to add the host's keys, `title(cwd, app)` for the header, `candidates(word, first)` added to Tab, `builtins` false or a list of names to keep, `inputId` and `linesClassName`.

## 0.3.2: 2026-12-21

- `RailGrip` and `useRailWidth` are exported, so a host's own rail can take the grip and the kept width.

## 0.3.1: 2026-12-21

- `@kolkrabbi/kol-terminal/cells` and `/figlet`: the banner's plain modules, importable from Node without React (for kol-pulse). kol-theme is an optional peer: only the rail's CSS needs it.

## 0.3.0: 2026-12-21

- `TerminalRail` has a grip on its inner edge in side and wide: drag the width, and the page's push follows live through `--kol-terminal-w`. Let go 120 px under 320 and it closes; focused, Left and Right move 16 px (Shift 64) and Enter closes. The width is kept per view under `<storageKey>-w-<view>`. No grip on a phone.
- Esc no longer closes the terminal: the shell and its programs keep it. Option+L and `[x]` close.

## 0.2.0: 2026-12-21

- **A look, not an empty prompt** (plan-2026-12-21-kol-terminal W7). The terminal opens on a home screen: a KOLKRABBI block-letter banner (figlet, ANSI Shadow, two-tone stripes), a status box, quick actions and the key bar (`home`, `homeLayout` dashboard, split or banner, `banner`, `bannerFont`, `bannerStripes`). The TUI parts are exported: `Box` (title in the border), `Tabs`, `KeyBar`, `Facts`, `Actions`, `TuiTable`, `Meter`, `Spark` (braille), `Banner`.
- **Seven themes ship** (W3): `kol` (the page's surface, the default) and kolkrabbi.io's six, Terminal, Patch bay, Groovebox, Live code, TUI dashboard and Blue screen, their colours copied from kol-website. `theme` prop, `theme <name>` command, kept per visitor.
- **Built-in commands** (W2, W4): `help` and `help <name>` (every program carries `help: { line, usage }`, the host's too), `keys`, `theme`, `home`, `clear`, `ls`, `cd`, `pwd`, `cat`, `touch`, `rm`, `cp`, `mv`, `edit` (nano, vi), `open`, `get`, `alias`, `unalias`, `history`, `man`.
- **Games**: `tetris` (new: seven pieces, SRS turns, 7-bag, ghost, hold), `life`, `snake`, `drop`, `mines` (moved from kol-website). **Art**: `figlet`, `img`, `ansi` (samples mounted at `/art`), `matrix`, `asciimation`. **Desk**: `ref` and `note` read his desk cards from a `desk` mount (`deskMount`). **`watch`**: a live canvas or video as ASCII, from the `sources` prop (`plasma` ships).
- **The shell, checked against references** (W1, `_local/tmp/334-kol-terminal-2/references.md`): `$NAME`, `${NAME}`, `$?`; globs `*` `?`; `<` and `2>` `2>>`; `!!`, `!n`, `!word`; Ctrl+Y puts back a cut; Tab finds the word inside quotes.
- **`io.view(render)`**: a program draws a React view in the body until `quit()` or Ctrl+C. **`variant="inline"`**: the terminal as the body of a host's window or settings tab.
- **TG Gullhamrar in blocks**: his typeface as three figlet fonts (8, 12 and 16 rows, from the Black weight), made by `scripts/figlet-from-font.py`, which draws any font into full and half blocks. `Banner` takes `shadow` (`drop` or `shade`), and half blocks draw as solid cells too.
- **His pick of the look** (7.0): the home banner is Kolkrabbi in TG Gullhamrar 16, solid, with the new `hatch` shadow; the blue-print octopus in braille (`OCTOPUS`, also `/art/octopus.txt`) sits under the word on the home screen, which opens on the `banner` layout, and beside the panels in `dashboard` (`homePicture`). `Art` draws any text art fitted to its box. Tetris draws each piece in its own colour, and `ref` tables draw tight so their borders join. The word cuts its shape out of the octopus in one grid (`Banner under`, `composeUnder`), and `scripts/export-home-art.mjs` exports the banner, octopus and home screen as text and ANSI files.
- Depends on `figlet` (fonts load on first use).

## 0.1.0: 2026-12-21

- **First release.** The kolkrabbi.io terminal as a package. The core (`@kolkrabbi/kol-terminal/core`, plain JS, runs in node): `parseLine` with pipes, `&&` `||` `;`, `>` `>>`; `createShell` (programs, fallback, aliases, one AbortSignal per line); the filters echo, grep, head, tail, wc, sort, uniq, seq, sleep, true and false; `createFs` over mounts with `homeProvider` (1 MB a file, removed files to `.trash`); `createHistory` (never a secret or `login <x>`) and `complete`; `KEYMAP`, `keyFor` and `keyRows`, which take an extended table. The frame: `TerminalRail` (variants side, wide, full and overlay; Option+L, Option+F, Option+O; Ctrl+C, Ctrl+R, Tab, the line editor; questions; links only for http and https; a `renderApp` slot), `TerminalEditor`, and the events `toggleTerminal` and `runInTerminal`. Styles in `kol-terminal.css`, on KOL surface tokens. Moved from kol-website `apps/cli/src/shared/cli`.
