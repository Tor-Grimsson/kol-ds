---
title: Terminal overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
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

## Rules

| Rule | Why |
|---|---|
| The terminal is a window, never an edge rail | A rail opens at 380 at most, and the terminal needs more room (2026-12-26) |
| One `TerminalRail` per page, near the root | It is mounted once |
| Esc never closes the terminal | The shell and its programs need it |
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
| Showcase | A Terminal page under Components, Organisms |
| Pulse | Its `/cells` and `/figlet` modules, see [[../07-pulse/INDEX\|Pulse]] |
