---
title: Terminal overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-29
description: What Terminal is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Terminal]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../06-research/12-terminal-art|Terminal art]]"
  - "[[../../00-overview/01-package-topology|Package topology]]"
---

# Terminal overview

## Parts

| Part | From | What it is |
|---|---|---|
| `TerminalRail` | `@kolkrabbi/kol-terminal` | The terminal's window, mounted by the app |
| `toggleTerminal`, `runInTerminal` | `@kolkrabbi/kol-terminal` | Opening it, and running a line, from code |
| `TerminalHome` | `@kolkrabbi/kol-terminal` | The screen it opens on |
| `@kolkrabbi/kol-terminal/core` | `@kolkrabbi/kol-terminal` | The shell alone, plain JS |
| `TerminalWindow` | `@kolkrabbi/kol-terminal` | A program running on a page, in a window with stop, run and three sizes; `fill`, the window as large as its box, its sizes the letters'; `frameless`, the program alone in the box it is put in |
| `run` | `@kolkrabbi/kol-terminal/run` | The same program in a real terminal, Node only |
| `screen`, `fit`, `parseFrame` | `@kolkrabbi/kol-terminal/screen` | What a program draws with, plain JS |

## Adding it

```sh
pnpm add @kolkrabbi/kol-terminal
```

```jsx
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const programs = { hello: (argv, io) => { io.out('hello'); return 0 } }

<TerminalRail programs={programs} welcome={['type hello']} />
```

It opens on Option+L, or `toggleTerminal()`. The consumer is Vite and Tailwind v4 with `@source` on the package's `src`; the peers, props and program contract are in `packages/terminal/README.md`.

## Screen programs

A program that draws its own screen is written once and runs in a terminal and on a page.

```js
const clock = {
  title: 'clock',
  start({ cols, rows, draw, exit }) {
    const show = () => draw(new Date().toLocaleTimeString())
    const timer = setInterval(show, 1000)
    show()
    return { key: (k) => k === 'q' && exit(0), resize: show, stop: () => clearInterval(timer) }
  },
}
```

`run(clock)` runs it in the terminal and `<TerminalWindow program={clock} />` on a page. Every field: `packages/terminal/README.md`. Pulse and the database viewer are made this way.

## Rules

| Rule | Why |
|---|---|
| The terminal opens as a window | A rail opens at 380 at most, and the terminal needs more room (2026-12-26). An app that wants it at the right edge passes `variant="slide-in"`: 36rem wide, the screen's height, a line at its left only |
| One `TerminalRail` per page, near the root | It is mounted once |
| Esc ends one thing at a time, innermost first: the editor, a question, the running program, a history search, an open app. With none of those it closes the terminal | His word 2026-12-29: "esc also should always close popovers". `overlay` and `inline` have no close of their own and stay with their host |
| A program takes the mouse in the terminal only with `mouse: true` | A terminal that gives up its mouse needs Shift to select text |
| `TerminalWindow` takes keys only once it is clicked, and Ctrl+] gives them back | The page keeps its own keys, and Esc and Tab stay the program's |
| On the `banner` home the word stands in the middle and the key hints at the foot, over the prompt. What a command prints comes under the hints and takes the word's room first | His word 2026-12-29 |
| `frameless` keeps a program that asks to quit running | It has no Run to start it again |
| A program cleans up in `stop` | Stop, a new size of page and leaving it all end there |
| The core imports nothing outside itself | It runs in node, a worker or a test |

## Where

| What | Where |
|---|---|
| Install, views, props, keys, themes, the program contract | `packages/terminal/README.md` |
| The pictures for its home screen | [[../../06-research/12-terminal-art\|Terminal art]] |
| Its place among the packages | [[../../00-overview/01-package-topology\|Package topology]] |
| The core alone, plain JS | `@kolkrabbi/kol-terminal/core` |

## Users

| App | How |
|---|---|
| kol-website | The first consumer, `TerminalRail` on Option+L; a centred window since 2026-12-26, no longer an edge rail |
| Showcase | Terminal under Products, in four versions: floating, slide-in, whole screen, and the window with S, M and L; its parts on the Terminal page under Components, Organisms |
| Pulse | The program parts, `/cells` and `/figlet`, see [[../07-pulse/INDEX\|Pulse]] |
| kol-database-cli | The program parts, see [[../01-database/01-overview\|Database overview]] |
| Showcase, pulse.kolkrabbi.io | `TerminalWindow` |
