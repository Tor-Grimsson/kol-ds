---
title: Terminal look
type: reference
status: active
created: 2026-12-26
updated: 2026-12-31
description: How Terminal looks
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Terminal]]"
  - "[[01-overview|Overview]]"
  - "[[02-references|References]]"
---

# Terminal look

| Part | Rule |
|---|---|
| Type | `--kol-font-family-mono` at 14px on a line of 1.6, as `CodeBlock`. A program in `TerminalWindow` keeps rows of 18 / 13 of its letters, 19 at 14px, so box drawing joins |
| Colour | Seven themes. `kol` is the page's own surface, light or dark |
| Home screen | The banner in TG Gullhamrar 16 with the hatch shadow; no picture unless the app passes one (`OCTOPUS` is in the package) |
| Parts | `Box`, `Tabs`, `KeyBar`, `Facts`, `Actions`, `TuiTable`, `Meter`, `Spark`, `Banner`, `Art` |
| Views | `side` and `wide` are centred windows; `full`, `overlay` and `inline` |
| Art | One character to a cell, as `Banner` |

| Theme | Ground, ink, accent |
|---|---|
| `kol` | The page's surface |
| `terminal` | #121215, #fafafa, #497da2 |
| `patchbay` | #121215, #faf7f0, #ffcf33 |
| `groovebox` | #f5f0e6, #121215, #7c2900 |
| `livecode` | #121215, #fafafa, #ffdf43 |
| `tui` | #121215, #fafafa, #df760b, teal lines |
| `bluescreen` | #0f1fb4 into black, white |

![[../../06-research/_assets/terminal-art/export/home.png]]
