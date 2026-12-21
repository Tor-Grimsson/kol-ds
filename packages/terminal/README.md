# @kolkrabbi/kol-terminal

A shell any KOL app can host: a real line reader (pipes, `&&` `||` `;`, `>` `>>`, Ctrl+C, Tab, Ctrl+R, kept history, aliases) over a file tree made of mounts, on an edge Rail. The host plugs in its own programs and mounts. kol-website's terminal (Option+L) is its first consumer.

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
| Mount once | One `TerminalRail` per page, near the root |
| Open it | Option+L, or `toggleTerminal()` (no argument flips, `true` opens, `false` closes) |
| Run a line | `runInTerminal('ls')` opens the rail and runs it |
| Test | `pnpm --filter @kolkrabbi/kol-terminal test` |

## Views

| `variant` | Width | Pushes the page | How |
|---|---|---|---|
| `side` (default) | `min(36rem, 100vw)` | Yes, from md (768px) up | `<html data-terminal="open">` sets `--kol-terminal-push`; `body` takes it as `padding-right` |
| `wide` | `min(64rem, 100vw)` | Yes, from md up | `data-terminal="wide"`. A side rail turns wide by itself while an app is open (`io.openApp`) |
| `full` | `100vw` | No | `data-terminal="full"` sets the push to 0 |
| `overlay` | `min(40rem, 100%)`, at most 70vh | No, it goes over | Always open, no edge slide, no close or whole-screen buttons; the host places it (a centred window) |

Below md nothing pushes: the rail goes over the page. Option+F or the `[+]` button flips a side or wide rail to full and back. While a rail is open the page gives up `--kol-terminal-push`; the transition is off under reduced motion.

## Props

| Prop | Default | What |
|---|---|---|
| `variant` | `side` | `side`, `wide`, `full`, `overlay` |
| `programs` | none | `{ [name]: (argv, io) => code }`; a name is matched in lower case |
| `mounts` | `home` only | `{ [name]: provider }` beside `/home` |
| `fallback` | none | `(raw, io) => code` for a word that is not a program; without it the shell prints `zsh: command not found: <word>` and returns 127 |
| `prompt` | `guest@host ~ %` | A string, or `(cwd) => string` |
| `welcome` | none | The first lines (strings or `{ text, href }`) |
| `keymap` | the core table | Entries appended to `KEYMAP`; an entry's `run(e)` fires on its key. Alt+[ and Alt+] stay free for the rails |
| `storageKey` | `kol-cli` | Prefix of the `-history`, `-home` and `-aliases` keys in localStorage |
| `renderApp` | none | `(id, { close }) => node`, drawn in the body while `io.openApp(id)` is open |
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
| `clear()`, `close()` | Clear the lines, close the rail |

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

These ship in the core and run in any host: `echo`, `grep`, `head`, `tail`, `wc`, `sort`, `uniq`, `seq`, `sleep`, `true`, `false`. They read files or the pipe.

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
| Tab | Complete a command, alias or path; a second Tab lists up to 60 choices |
| Up, Down | Walk the kept history (500 lines; never a secret or `login <x>`) |
| Esc | Innermost first: the editor (its own Esc), then a question, then the running program, then an open app, then the terminal |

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

Type is `--kol-font-family-mono` at 13px. The package sets no per-version colours.

## Node core

`@kolkrabbi/kol-terminal/core` is plain JS with no React and no import outside itself, so it runs in node, a worker or a test.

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
