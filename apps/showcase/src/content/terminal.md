---
aka: [TUI, CLI, Shell, Console, Command line]
title: Terminal
description: The command line in a window, and its parts.
related: [Rail, CommandOverlay, ModalShell]
source: packages/terminal/src/TerminalRail.jsx
parts:
  - TerminalRail
  - TerminalHome
  - TerminalEditor
  - TerminalWindow
  - Box
  - Tabs
  - KeyBar
  - Facts
  - Actions
  - TuiTable
  - Meter
  - Spark
  - Banner
  - Art
examples:
  - window
  - home
  - editor
  - tabs
  - facts
  - table
  - banner
  - themes
tags:
  - domain/components
---

```jsx
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

<Button onClick={() => toggleTerminal(true)}>Open the terminal</Button>
<TerminalRail programs={programs} />
```

Mount one TerminalRail near the root of the app. It is a window in the middle of the screen: Option+L opens and closes it. Escape ends what is running or asked, and with nothing of that it closes the window. `runInTerminal('ls')` opens it and runs the line.

`variant` says where it stands: `side` and `wide` in the middle, `slide-in` at the right edge with a line at its left, `full` over the whole screen.

TerminalWindow runs one program on a page, with S, M and L in its head. Add `fill` and it takes the whole box it is put in; S, M and L are then the size of the letters.

`programs` adds commands of your own, each `(argv, io) => code`. A program draws its screen from the parts below with `io.view`.

Every part takes its type and colours from the terminal around it. To draw one on a page, put it in `<div className="kol-terminal" data-variant="inline" data-open="true">`.
