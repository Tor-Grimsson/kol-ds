---
title: Terminal
type: reference
status: active
updated: 2026-12-21
description: The kolkrabbi.io terminal (Option+L), its commands, keys, file tree and bucket writes, and where its code lives.
aliases:
  - terminal
  - cli rail
tags:
  - project/kol-monorepo
  - domain/pages
related:
  - "[[INDEX|cli]]"
  - "[[02-roadmap|roadmap]]"
  - "[[13-ascii|ASCII]]"
---

# Terminal

Option+L on every version of the site. It is a shell: pipes, chains, redirects, Ctrl+C, a line editor, kept history and one file tree. Plan: `.kol/llm-context/plans/2026-12-21-cli-terminal.md`.

## Keys

| Key | Does |
|---|---|
| Option+L | Closed: opens with focus. Open elsewhere: takes focus. Focused: closes |
| Option+F | The terminal over the whole screen, and back |
| Option+O | Opens the last link the terminal printed |
| Option+R | Rolls the dice (another version, same page) |
| Ctrl+C | Stops what runs; with text selected, copies |
| Ctrl+L | Clears the screen |
| Ctrl+R | Searches what you typed; again for older |
| Ctrl+A, Ctrl+E | Start and end of the line |
| Ctrl+U, Ctrl+K, Ctrl+W | Cut to start, cut to end, cut a word |
| Tab | Completes a command, slug or path; twice lists the choices |
| ↑ ↓ | History, kept between visits (never a password) |
| Esc | Leaves the innermost thing: editor, question, running program, game, then the terminal |

All of these come from one table, `core/keymap.js`. `keys`, `?` and the Settings Shortcuts tab read it too. Option+[ and Option+] stay free for the KOL apps' rails.

## Commands

| Group | Commands |
|---|---|
| The site | `help`, `find`, `cd`, `pwd`, `ls`, `open`, `subscribe`, `roll`, `theme`, `settings`, `keys`, `run`, `login`, `logout`, `clear`, `exit` |
| Files | `cat`, `echo`, `edit` (also `nano`, `vi`), `rm`, `cp`, `mv`, `get`, `touch` |
| Filters | `grep [-ivc]`, `head`, `tail`, `wc [-lwc]`, `sort [-rnu]`, `uniq`, `seq`, `sleep`, `true`, `false` |
| Shell | `alias`, `unalias`, `history`, `man` |
| Studio | `memo`, `ticket`, `lobby` (all need `login`) |
| Toys | `ssh demo`, `sun`, `cal`, `fortune`, `matrix`, `whoami` |
| Apps | `ascii`, `reel`, `synth`, `metrics`, `settings`, `life`, `snake`, `drop`, `mines`, `kol-media`, `kol-metrics` |

Operators: `|`, `&&`, `||`, `;`, `>`, `>>`, plus quotes and backslash. `ls work | grep 2024 | wc -l` counts projects, because a site listing piped on gives only its rows.

## The tree

| Path | What | Writes |
|---|---|---|
| `~` = `/home/guest` | The site's `work`, `stack`, `prints` and `apps`, plus your own files | Your files only, kept in this browser, 1 MB each; `rm` moves to `~/.trash` |
| `/buckets/<id>` | The media library through kol-media-client; `private` lists after `login` | `cp`/`mv` of text files only |

## Bucket writes

| Step | Rule |
|---|---|
| Who | Signed in (`login`), else refused before anything is asked |
| What | Text files only (.md, .txt, .json …); pictures go through the media app |
| Asks | `y/N`, naming the bucket and the full path |
| Same name | Refused; `cp -f` replaces |
| Delete | None from the terminal |
| memo, ticket | `private/lobby/<repo>/<date>-<slug>.md`, memos under `lobby/memo/`; the Mac's pickup is dotfiles ticket `lobby-bucket-pickup` |

## Games

| Game | Keys | Kept |
|---|---|---|
| life | space pause, n step, r random, c clear, 1 to 4 patterns, drag to draw | none |
| snake | arrows or wasd, 1 2 3 speed | best score |
| drop | arrows, space drop, c hold, p pause; ghost, next, levels every 10 lines | best score |
| mines | arrows, space open, f flag, click, right-click | best time |

All four run on the site's one clock (Tempus). q or Esc leaves a game. On a touch screen a row of keys sits under the board. No frame over 50 ms in the walk.

## Code

| File | Holds |
|---|---|
| `apps/cli/src/shared/cli/core/` | parse, shell, filters, fs, history, keymap: plain JS, no imports outside itself. Going to kol-ds-ui as `@kolkrabbi/kol-terminal` (ticket `KolTerminal`) |
| `core/shell.check.mjs` | `node apps/cli/src/shared/cli/core/shell.check.mjs` tests the core without a browser |
| `programs.js` | The tree's mounts (home, buckets) |
| `shellPrograms.js` | Files, links, cp/mv, alias, history |
| `morePrograms.js` | ssh demo, memo, ticket, lobby, sun, cal, fortune, matrix |
| `commands.js` | The site's own commands; a word the shell has no program for goes here |
| `Rail.jsx`, `views.jsx` | The frame, the line editor, the editor and the redrawn screen |
| `scripts/terminal-snapshot.mjs` | Every site command's output against a running dev server; `--save` re-takes it |

## Checks

```
node apps/cli/src/shared/cli/core/shell.check.mjs
node apps/cli/scripts/terminal-snapshot.mjs http://localhost:5179
```

The first prints `shell core: ok`. The second prints `same: 18 commands`.
