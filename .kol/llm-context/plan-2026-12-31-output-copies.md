# Plan: the other copies use the one output (3 of 3)

**Raised:** 2026-12-31, his words: "if output, preview and thumbnail screens cant be consolidated in one component at worst using variants, then what are we even doing here?". Cut out of `plan-2026-12-31-one-window-one-output.md` on his word. It runs after plans 1 and 2 have closed.
**Status:** FOLDED 2026-12-31 into `plan-2026-12-31-fills-effects-tuner.md` as W7, on his word. This file is kept as the record; the loop runs from that one.
**Shape:** W › phase › list.
**Laws carried:** the design system owns the UI. An app holds no UI: it hands in data and callbacks. One component with content in it, never one component per content. A count is read from the code, never from names. A theme is values only. A renamed or replaced part keeps its old name working for one release, with a ledger row. Nothing is deleted. A part that changes gets its showcase page and its inventory row changed in the same phase. No Figma library work here.
**How a phase closes:** on its acceptance line, read once by the agent that built it. No checks, no validate, no test scripts, on his word 2026-12-31. The pictures he looks at are the only run.

## What stands when this starts

- `Output` exists (plan 1, 1.1) and the window's preview column uses it.
- The table of every output, preview and thumbnail is in `docs/operations/10-figma/16-design-tools.md`, under Outputs: 8 kinds and 4 one-offs.
- If plan 1 added a prop to `Output` for one member only, it is written in plan 1 under 1.1. Read it first.

## W1: The copies

One cause: a part drew its own picture box where one part can.

### 1.1 The module screens

- Nine files in `packages/hardware/src/modules/` each write the same canvas with a hairline and a radius. Each draws `Output` with the screen variant and hands it its canvas ref.
- `ModuleBody`'s own `screen` does the same.
- **Closes when:** `grep -c "<canvas" packages/hardware/src/modules/*.jsx` reads 0 in every file, the Modular page draws with 0 console errors, and each module's screen measures the same as before to 1 px.

### 1.2 The tiles and the covers

- The slide tile in `WindowNewSlide`, and the covers written inline in `HomeSections`, `FolderCard` and `ContentCard`, draw `Output`.
- `ContentMedia` stays a part and draws `Output` inside: it is the picture box of cards, with a ring, a fit and a placeholder of its own.
- **Closes when:** none of the four files holds an `aspect-` box of its own round a picture, and each place measures the same as before to 1 px.

### 1.3 The two that become variants

- `OutputFrame` (the floating one) and `MediaTile` (the pressed one) become old names over `Output` with the matching variant, each with a ledger row, if `Output` covers all they do.
- If one does more, it stays a part and draws `Output` inside, and the reason is written here. Nothing is forced.
- **Closes when:** for each of the two, either the file is a thin old name with its ledger row and its showcase page draws the same to 1 px; or this phase carries the line of what it does that `Output` does not.

## Left alone

Not this box, by the read of 2026-12-31: `KindPreview` (it reads a file and decides what to draw), `NoteThumb` and `SheetPicture` (a real page shrunk to fit), `MobileThumbnail` (a fixed size with a kind badge), `Figure`, the editor's main stage, a loader, a scope, a terminal.

## Not in this plan

- The outputs that kol-fxr, kol-monitor and kol-hq build by hand: they follow the audit of plan 1.
- The release, on his word.

## The loop

- [ ] 1.1 The module screens
- [ ] 1.2 The tiles and the covers
- [ ] 1.3 The two that become variants

It ends with one report and one sheet: each place before and after.

## Who does what

Agents on Opus.

| Lane | Who | Phases | Owns |
|---|---|---|---|
| A | one `kol-build-agent` | 1.1 | `packages/hardware/src` |
| B | one `kol-build-agent` | 1.2, 1.3 | the tiles, the covers, `OutputFrame`, `MediaTile` |
| C | the main thread | the ledger, the changelog lines, the docs, every report read against its line | the rest |

A and B run at the same time and share no file. An agent is not stopped in the middle of its work.
