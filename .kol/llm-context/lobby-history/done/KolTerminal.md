---
component: KolTerminal
source: kol-website/apps/cli/src/shared/cli/core/*.js (parse, shell, filters, fs, history, keymap) + kol-website/apps/cli/src/shared/cli/Rail.jsx#L61-L331 + kol-website/apps/cli/src/shared/cli/views.jsx#L1-L36
staged: 2026-12-21
status: draft
deps: []
---

# KolTerminal

## Reference
The behaviour to match is documented in `_assets/KolTerminal/16-terminal.md`, copied from kol-website `docs/documentation/08-cli/16-terminal.md` on 2026-12-21. It covers every key, how history works, the commands, the tree, the bucket-write rules, the games and the checks.

## Purpose
A new package, `@kolkrabbi/kol-terminal`: the kolkrabbi.io terminal (Option+L on every version of the site) as a shell any KOL app can host.

- The core is a real line reader: pipes, `&&` `||` `;`, `>` `>>`, Ctrl+C, a line editor, Tab, Ctrl+R, kept history, aliases, and a file tree made of mounts.
- The host plugs in its own programs and mounts.
- kol-website stays its first consumer (plan `2026-12-21-cli-terminal` W7).

## Anatomy
```
core (plain JS, no React, 0 imports outside itself: shell.check.mjs proves it)
├─ parse.js     tokenize, parseLine → [{ op, pipeline:[{ argv, raw, out? }] }], wordAt (for Tab)
├─ shell.js     createShell({ programs, fallback, fs, aliases }) → { exec(line, io), names() }
├─ filters.js   echo grep head tail wc sort uniq seq sleep true false
├─ fs.js        createFs(mounts), homeProvider(localStorage) (1 MB cap, rm → .trash), resolve(path, cwd)
├─ history.js   createHistory(store) (skips secrets and `login <x>`), complete(word, candidates)
└─ keymap.js    KEYMAP (one table, matched on e.code), keyFor(e, scope), keyRows()
react
├─ TerminalRail   aside.cli-rail
│  ├─ header.cli-head   path + [+] whole screen + [x]
│  ├─ div.cli-body      .cli-lines (Line: text or a safe <a>), Screen (pre, redrawn in place), app slot
│  ├─ Editor            nano-style textarea, Ctrl+S save, Esc twice to leave unsaved
│  └─ form.cli-form     label (prompt | question | Ctrl+R search) + input#cli-input[data-command]
└─ toggleTerminal / runInTerminal events
```

## Variants
- **Side** (default): `width: min(36rem, 100vw)`. From md up it docks, and the page gives up `--cli-push`.
- **Wide** (app open): `min(64rem, 100vw)`.
- **Full** (Option+F): `100vw`, no push.
- **Panel**: the same chrome as a centred window (Settings and Search on the site).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| programs | `{ [name]: (argv, io) => code }` | `{}` | the host's commands; io = { stdin, out, err, signal, ask, fs, env, screen, edit, openLink, download, legacy? } |
| mounts | `{ [name]: provider }` | `{ home }` | the tree; a provider has list/read/write?/remove? |
| fallback | `(raw, io) => code` | none | a host's own line reader for words that are not programs |
| prompt | `string` | `guest@host ~ %` | the prompt text |
| welcome | `string[]` | `[]` | the first lines |
| keymap | `KEYMAP` | the core table | extra keys appended; Alt+[ and Alt+] stay free (rails) |
| storageKey | `string` | `kol-cli` | prefix for history, home, aliases, best scores |

## Styling
From `apps/cli/src/shared/cli/cli.css`. It is cascade-level, so it stays CSS.
- `--cli-bg: var(--kol-surface-primary)`.
- `--cli-fg: var(--kol-surface-on-primary)`.
- `--cli-dim` and `--cli-line`: `color-mix(in oklab, var(--cli-fg) 55% / 30%, transparent)`.
- `--cli-accent: var(--cli-fg)`.
- `font-family: var(--font-mono)`, 13px, line-height 1.45.
- Slide: `transform: translateX(100%)` over 0.22s `cubic-bezier(0.2, 0.7, 0.2, 1)`, removed under reduced motion.
- Dock: `:root[data-cli='open'|'wide'|'full']` sets `--cli-push`, and `body { padding-right: var(--cli-push) }`.
- `.cli-input { min-width: 8ch }` keeps the input usable beside a long y/N question. The label shrinks while a question is open.
- Hanging indent per line: `paddingLeft` / `textIndent` in ch, from the line's own leading spaces or its second column.

**DROP on recreation:**
- `.cli-rail[data-v="<letter>"]`: each site version's colours. Make them a theme hook.
- The site's `useVersion`, dice and SketchPane.
- The site's legacy `run()` command reader.

## States & interactions
- **Option+L**: closed → open with focus; open elsewhere → focus; focused → close. Option+F toggles whole screen. Option+O opens the last link.
- **Ctrl+C**: aborts the line's AbortSignal (a running program stops in under 100 ms). With text selected it copies. On an empty prompt it prints `^C`.
- **Esc**, innermost first: editor, question, running program, app, terminal.
- **Line editing**: Ctrl+A, E, U, K, W and L. Tab completes; a second Tab lists. Ctrl+R searches back; again goes older. ↑ ↓ walk the kept history.
- **Questions**: `io.ask(label, { secret })` swaps the prompt for the question. A secret question is a password input and never reaches history.
- **Links**: only http and https render as `<a target=_blank rel=noreferrer noopener>`.
- **Focus**: `:focus-visible` gives a 1px dashed `--cli-accent` outline.

## Dependencies
- No DS components.
- React 19 for the frame only.
- Site helpers to replace: `cwd()` (site paths), `useVersion`, `APPS`/`App`. App slots become a render prop.

## Recreation notes
- A new package, not a component in kol-component. The core sits under `src/core/` and ships as a separate entry (`@kolkrabbi/kol-terminal/core`), usable in node.
- `shell.check.mjs` comes along as the package test.
- The React frame is an organism.
- Program output lines are strings or `{ text, href }`.
- kol-website keeps its own programs (site tree, buckets, ssh demo, memo/ticket, games) and swaps its `core/` for the package import when it publishes.
- Publish is `pnpm publish`.

## ✅ RESOLUTION — 2026-12-21 · kol-terminal@0.2.0

@kolkrabbi/kol-terminal 0.2.0 is published (checked on npm: latest 0.2.0, 51 files): the shell core (pipes, && || ;, > >>, Ctrl+C, line editor, Tab, Ctrl+R, kept history, aliases, a file tree of mounts) and the TerminalRail frame (side, wide, full, overlay, inline), with the host's programs and mounts plugged in. It also ships the games, the desk cards (ref, note) as a desk mount, ASCII video (watch), themes, figlet banners and the home screen: Kolkrabbi in TG Gullhamrar 16 with a hatch shadow, cut out of a braille octopus. Full validate clean (54 gates).

**Remainder here:** none — kol-website bump @kolkrabbi/kol-terminal to 0.2.0 and move apps/cli onto it (plan 2026-12-21-cli-terminal W7); serve the desk cards as a desk mount.

