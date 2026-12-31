# @kolkrabbi/kol-terminal

A shell any KOL app can host: a real line reader (pipes, `&&` `||` `;`, `>` `>>`, Ctrl+C, Tab, Ctrl+R, kept history, aliases) over a file tree made of mounts, in a centred window. The host plugs in its own programs and mounts. kol-website's terminal (Option+L) is its first consumer.

```jsx
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const programs = { hello: (argv, io) => { io.out('hello'); return 0 } }

<TerminalRail programs={programs} welcome={['type hello']} />
```

The core alone, in node or the browser:

```js
import { createShell, createFs, homeProvider } from '@kolkrabbi/kol-terminal/core'
```

## Install

```jsx
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const programs = { hello: (argv, io) => { io.out('hello'); return 0 } }

<TerminalRail programs={programs} welcome={['type hello']} />
```

| Step | What |
|---|---|
| Consumer | Vite and Tailwind v4, `@source` the package's `src` |
| Peers | `@kolkrabbi/kol-theme` 0.300.0 or later; `react` and `react-dom` 19 (optional, only for the frame) |
| Mount | How many and where: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/06-terminal/01-overview.md) |
| Open it | Option+L, or `toggleTerminal()` (no argument flips, `true` opens, `false` closes) |
| Run a line | `runInTerminal('ls')` opens the terminal and runs it |
| Test | `pnpm --filter @kolkrabbi/kol-terminal test` |

## Views

| `variant` | Width | What it is | How |
|---|---|---|---|
| `side` (default) | `min(36rem, 100vw)`, 70vh high | A window in the middle of the screen | `<html data-terminal="open">` while it is open |
| `wide` | `min(64rem, 100vw)`, 70vh high | The same window, wider | `data-terminal="wide"`. A side window turns wide by itself while an app is open (`io.openApp`) |
| `slide-in` | `min(36rem, 100vw)`, the screen's height | At the right edge, a line at its left only; it slides in and out | `data-terminal="slide-in"`. An open app does not widen it |
| `full` | `100vw` | The whole screen | `data-terminal="full"` |
| `overlay` | `min(40rem, 100%)`, at most 70vh | The host's own placing | Always open, no edge slide, no close or whole-screen buttons; the host places it (a centred window) |
| `inline` | its box | The body of a host's window | Always open, no head of its own: the body of a host's window (`ModalDialog`) or settings tab (`HubSettingsRail extra`) |

Why it is a window: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/06-terminal/01-overview.md). It does not push the page and has no drag grip. Option+F or the `[+]` button flips a side, wide or slide-in window to the whole screen and back. The fade is off under reduced motion.

## Props

| Prop | Default | What |
|---|---|---|
| `variant` | `side` | `side`, `wide`, `slide-in`, `full`, `overlay`, `inline` |
| `programs` | none | `{ [name]: (argv, io) => code }`; a name is matched in lower case |
| `mounts` | `home` only | `{ [name]: provider }` beside `/home` |
| `fallback` | none | `(raw, io) => code` for a word that is not a program; without it the shell prints `zsh: command not found: <word>` and returns 127 |
| `prompt` | `guest@host ~ %` | A string, or `(cwd) => string` |
| `welcome` | none | The first lines (strings or `{ text, href }`) |
| `keymap` | the core table | Entries appended to `KEYMAP`; an entry's `run(e)` fires on its key. Alt+[ and Alt+] stay free for the rails |
| `storageKey` | `kol-cli` | Prefix of the `-history`, `-home` and `-aliases` keys in localStorage |
| `cwd` | none | The folder, held by the host; `null` is the host's own folder (programs see `~`). Without it the terminal keeps its own |
| `onCwd` | none | `(path or null) => void`, called by `io.setDir` |
| `extendIo` | none | `(io) => io` on every command, before it runs: add `navigate`, `data`, a `legacy` runner, `env` keys |
| `title` | the folder | `(cwd, app) => text` for the header |
| `candidates` | none | `(word, first) => string[]` (or a promise), added to Tab's choices |
| `builtins` | `true` | The terminal's own programs (shell, games, art, desk, watch); `false` for none, or the names to keep |
| `inputId`, `linesClassName` | none | The input's id; extra classes on the printed lines' list |
| `renderApp` | none | `(id, { close }) => node`, drawn in the body while `io.openApp(id)` is open |
| `theme` | `kol` | The first theme; a visitor's `theme <name>` is kept under `<storageKey>-theme` and wins |
| `home` | `true` | Open on the home screen; `home` brings it back, `clear` and Ctrl+L hide it |
| `homeLayout` | `banner` | `banner` (the word, over `homePicture` when one is passed), `dashboard` or `split` |
| `banner` | `Kolkrabbi` | The home screen's block-letter word |
| `bannerFont`, `bannerStripes` | `TG Gullhamrar 16`, `solid` | A font of `FONTS`; `rows`, `halves` or `solid` (solid is the theme's main colour, white in `kol`) |
| `bannerShadow` | `hatch` | `hatch` (the letters' shape a cell right and down, in diagonal lines), `drop` (a step right and down, solid), `shade` (░ a cell right and down), or `null` for none; in the dim ink |
| `homePicture` | none | Text art beside the home panels, and behind the word in the `banner` layout; `OCTOPUS` (braille from a blue print) is one an app can pass |
| `sources` | `plasma` only | `watch`'s live sources: `{ name: () => canvasOrVideo }` |
| `className`, rest | none | Passed to the `<aside>` |

## Program contract

A program is `(argv, io) => code`, sync or async. `argv[0]` is the name. Return 0 for success; a nothing return counts as 0. A throw is printed as `name: message` with code 1. `io` is built per line:

| `io` | What |
|---|---|
| `stdin` | Lines from the previous pipe stage, or `null` |
| `out(line)`, `err(line)` | Print. A line is a string or `{ text, href }`; only http and https become links |
| `signal` | The line's `AbortSignal`. Ctrl+C aborts it; a running program stops in under 100 ms, so honour it in any wait |
| `ask(label, { secret })` | Returns a promise of the typed answer. `secret` is a password input and never reaches history. Esc or Ctrl+C answers `''` |
| `fs` | The file tree: `list`, `read`, `write`, `remove`, `isDir`, `resolve`; pass `{ env }` |
| `env` | `{ cwd }` |
| `setDir(path)` | Change directory (a `cd` is the host's own program) |
| `screen(text)` | A pre redrawn in place; it clears when the line ends |
| `edit({ name, text })` | The nano-style editor; resolves to the saved text, or `null` on leave |
| `openLink(href)`, `download(href, name)` | Open a tab, start a download |
| `openApp(id)` | Show the host's own view through `renderApp` |
| `clear()`, `close()` | Clear the lines, close the terminal |
| `view(render)` | Draw `render({ quit })` in the body; resolves on `quit()` or Ctrl+C. Games and animations use it |
| `shell`, `setTheme(id)`, `home()` | The shell (its `table` and `names()`), switch theme, show the home screen |
| `env.theme`, `env.cols` | The theme id; the body's width in characters |

A program carries its help as a field: `Object.assign(fn, { help: { line, usage } })`. `help` lists every program with its line, the host's too.

Exit codes the shell sets: 127 for an unknown word, 130 when aborted (prints `^C`), 2 for a usage error in a built-in.

## Mounts

The tree has one root, `/`, whose entries are the mounts. `/home` is always there, with one folder `guest` (`~`), kept in localStorage under `<storageKey>-home`. A host adds mounts beside it:

```js
const docs = {
  about: 'the docs',
  list: async (sub) => [{ name: 'readme.md', dir: false, size: 120 }],
  read: async (sub) => '# docs',
  // write(sub, text, { append, env }) and remove(sub) are optional
}
<TerminalRail mounts={{ docs }} />
```

| Rule | Detail |
|---|---|
| Provider | `list(sub)`, `read(sub)`, optional `write(sub, text, { append })` and `remove(sub)`; `sub` is the path inside the mount |
| Missing verb | Reads fail with `<path>: read only` or `cannot <verb> here` |
| List entry | `{ name, dir, size?, note? }` |
| Home file cap | 1 MB a file; a full store throws a plain message |
| Remove in home | Moves the file to `.trash/`; removing inside `.trash` deletes it |
| Paths | `~` is `/home/guest`; `.` and `..` resolve; `>` and `>>` write through the same `fs` |

## Built-in commands

The core's filters run in any host, node too: `echo`, `grep`, `head`, `tail`, `wc`, `sort`, `uniq`, `seq`, `sleep`, `true`, `false`. They read files or the pipe.

`TerminalRail` adds these; a host program of the same name wins:

| Group | Commands |
|---|---|
| Help | `help [name]`, `man`, `keys` |
| Screen | `home`, `clear`, `theme [name]` |
| Files | `ls`, `cd`, `pwd`, `cat`, `touch`, `rm` (to `~/.trash`), `cp`, `mv`, `edit` (`nano`, `vi`), `open`, `get` |
| Shell | `alias`, `unalias`, `history` |
| Games | `tetris`, `life`, `snake`, `drop`, `mines`; best scores in `kol-cli-best`; q or Esc leaves |
| Art | `figlet [-f font] <text>`, `figlet -l`, `img <file|url>`, `ansi <file>` (samples in `/art`), `matrix`, `asciimation [file]` |
| Desk | `ref [card] [word …]`, `note [card] [word …]`: his desk cards from a `desk` mount (`deskMount({ 'ref/tmux.md': text })`); words narrow by section title, `--help` lists a card's sections, `--grep` searches them all |
| Live | `watch [source] [-w cols] [-r ramp]`: a canvas or video from `sources` as ASCII |

Shell rules (checked against POSIX sh, readline and jQuery Terminal): `$NAME`, `${NAME}`, `$?` outside single quotes; `*` and `?` glob one folder; `<` reads a file, `2>` and `2>>` write errors; `!!`, `!n`, `!word` from history.

| Command | Flags | Notes |
|---|---|---|
| `echo` | none | Joins its arguments |
| `grep <pattern> [file]` | `-i` `-v` `-c` | Regex; an invalid one is read as plain text. Exit 1 on no match |
| `head`, `tail` | `-n N`, `-N` | 10 lines by default |
| `wc` | `-l` `-w` `-c` | No flag prints lines, words, characters |
| `sort` | `-n` `-r` `-u` | |
| `uniq` | none | Drops adjacent repeats |
| `seq [from] to` | none | At most 10000 numbers |
| `sleep s` | none | Stops on Ctrl+C |
| `true`, `false` | none | Exit 0 and 1 |

`help`, `ls`, `cd`, `cat`, the games and every app command are not built in. They are the host's own programs, written against `io.fs`, `io.setDir` and the rest. The `type help` placeholder in the input is only a hint: without a `help` program the line is "command not found". A host that wants help ships it as a program (`keyRows()` gives it the key table).

## Keys

Matched on `e.code`, so a layout change does not move them. `Option` reads `Alt` off a Mac.

| Key | Does |
|---|---|
| Option+L | Closed opens it; open elsewhere focuses it; focused closes it |
| Option+F | Whole screen, and back (not in overlay) |
| Option+O | Open the last link the terminal printed |
| Ctrl+C | Stops what runs, or drops the line and prints `^C`; with text selected it copies |
| Ctrl+L | Clear the screen |
| Ctrl+R | Search history; again for older; Enter runs the hit |
| Ctrl+A, E | Start, end of the line |
| Ctrl+U, K, W | Cut to the start, to the end, the word before |
| Ctrl+Y | Put back what was cut |
| Tab | Complete a command, alias or path; a second Tab lists up to 60 choices |
| Up, Down | Walk the kept history (500 lines; never a secret or `login <x>`) |
| Esc | Innermost first: the editor (its own Esc), then a question, then the running program, then a history search, then an open app; with none of those it closes the terminal (`overlay` and `inline` stay with their host) |

A host with its own rail can take the grip alone: `<RailGrip getWidth onWidth onSettle onClose />` on the rail's inner edge, and `useRailWidth(key, open)` for the kept width, written to `--kol-terminal-w` while open.

The editor: Ctrl+S saves and leaves; Esc leaves, asking once when there are unsaved changes.

## Theming

Colours are a hook on the rail. Set three variables through a class or attribute of your own:

```css
.kol-terminal[data-theme='amber'] {
  --kol-terminal-bg: #1a1100;
  --kol-terminal-fg: #ffb000;
  --kol-terminal-accent: #ffd36a;
}
```

| Variable | Default |
|---|---|
| `--kol-terminal-bg` | `--kol-surface-primary` |
| `--kol-terminal-fg` | `--kol-surface-on-primary` |
| `--kol-terminal-accent` | `--kol-terminal-fg` (caret, key highlights, focus outline, search hit) |
| `--kol-terminal-dim`, `--kol-terminal-line` | Mixed from fg at 55% and 30%, follow it |

`--kol-terminal-accent-2` is the second accent (the banner's stripes, the status values).

Seven themes ship as `data-terminal-theme` (`THEMES`); `kol` is the block above, the six are kolkrabbi.io's versions, colours copied from kol-website `apps/cli/src/versions`:

| id | Name | Ground, ink, accent |
|---|---|---|
| `kol` | KOL | the page's surface, light or dark |
| `terminal` | Terminal | #121215, #fafafa, #497da2 |
| `patchbay` | Patch bay | #121215, #faf7f0, #ffcf33 |
| `groovebox` | Groovebox | #f5f0e6, #121215, #7c2900 |
| `livecode` | Live code | #121215, #fafafa, #ffdf43 |
| `tui` | TUI dashboard | #121215, #fafafa, #df760b (teal lines) |
| `bluescreen` | Blue screen | #0f1fb4 into black, white |

Type is `--kol-font-family-mono` at 14px on a line of 1.6. A program in `TerminalWindow` keeps rows of 18 / 13 of its letters, so box drawing joins.

## Programs that draw their own screen

A program written once for a terminal and a page: `{ title, about, keys, start({ cols, rows, draw, exit }) }`.

| Field | What |
|---|---|
| `title`, `about` | Its name, and one sentence for a screen reader |
| `keys` | `[{ key, label, about, touch }]`; one with `touch` is a button under the window on a phone |
| `draw(frame, { typing })` | Shows a frame of ANSI text, one line a row. `typing` brings a phone's keyboard |
| `exit(code, error)` | Ends it |
| `mouse` | `true` takes clicks and the wheel in the terminal; there, text is then selected with Shift held (Option in iTerm2). In the window clicks always work, and the wheel scrolls the page |
| `start` answers with | `key(name)`, `paste(text)`, `click(col, row)`, `wheel(by)`, `resize(cols, rows)`, `pause()`, `resume()`, `stop()`; all but `stop` may be left out |

Keys arrive as `up`, `enter`, `esc`, `tab`, `ctrl+s`, `alt+z`, `f1`, or the character.

| Import | What |
|---|---|
| `@kolkrabbi/kol-terminal/screen` | `screen(w, h)` with `put`, `box` and `toString`, the colours `C`, `fit`, `cellsOf`, `parseFrame`. Plain JS |
| `@kolkrabbi/kol-terminal/run` | `run(program)`: Node only. It puts the terminal back on quit, Ctrl+C and a crash |
| `TerminalWindow` | `program`, `size` (`s`, `m`, `l`), `fill`, `frameless`, `theme`, `className`. Make `program` outside the component |

The window starts when it is scrolled into view, takes keys once it is clicked, and gives them back on Ctrl+] or a click outside.

`fill` makes the window as large as its box, with its head and no line round it; S, M and L are then the size of the letters.

`frameless` is the program alone, filling the box it is put in: no head, no sizes, no line round it. The box sets the columns and the rows. There is no Run to press again, so a program that asks to quit stays on.

## Home screen and TUI parts

`TerminalHome` is the screen the terminal opens on; its parts are exported for a host's own programs: `Box` (a panel, the title in its border), `Tabs`, `KeyBar`, `Facts`, `Actions`, `TuiTable` (one lit row), `Meter`, `Spark` (a braille line, `brailleLines`), `Banner` (figlet letters, full and half blocks drawn as solid cells, sized to its box, `shadow` `drop`, `hatch` or `shade`), `Art` (text art in the accent, sized to its box). `Banner under={text}` puts the word over text art the way a terminal must: one grid, the letters and shadow cutting their shape out of the picture (`composeUnder`); `cellsText` and `cellsAnsi` turn cells into a text or ANSI file. `node scripts/export-home-art.mjs <folder>` writes the banner, the octopus and the home screen as `.txt` and `.ans` files. Fonts: `FONTS`, `figletLines(text, font)`; `TG Gullhamrar` (12 rows), `TG Gullhamrar 8` and `TG Gullhamrar 16` are his typeface in blocks, made with `python3 scripts/figlet-from-font.py <font.otf> <name> <rows> <out.js>` (needs Pillow), which turns any font into a figlet font.

## Node core

`@kolkrabbi/kol-terminal/core` is plain JS with no React. What it may import: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/06-terminal/01-overview.md).

```js
import { createShell, createFs, homeProvider } from '@kolkrabbi/kol-terminal/core'

const store = new Map()
const fs = createFs({ home: homeProvider({ getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }) })
const shell = createShell({ programs: {}, fs })
const out = []
await shell.exec('seq 3 | sort -r > ~/n && grep 2 ~/n', {
  out: (l) => out.push(l), err: console.error, signal: new AbortController().signal, fs, env: { cwd: '/home/guest' },
})
```

| Export | What |
|---|---|
| `tokenize`, `parseLine`, `wordAt` | The line reader; `wordAt` finds the word under the cursor for Tab |
| `createShell({ programs, fallback, fs, aliases })` | `{ exec(line, io), names(), table }` |
| `FILTERS` | The built-in commands |
| `createFs`, `homeProvider`, `filesProvider`, `resolve`, `HOME`, `MAX_FILE` | The tree |
| `createHistory`, `complete` | History and Tab matching |
| `KEYMAP`, `keyFor`, `keyRows`, `matches` | The key table |

The package test, `src/core/shell.check.mjs`, also proves the core imports nothing outside itself.

## Changes

See `CHANGELOG.md`.
