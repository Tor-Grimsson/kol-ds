---
title: Fxr kolbox tickets
type: log
status: active
created: 2026-11-28
updated: 2026-11-28
description: Six kolbox base-part fixes for kol-fxr
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
---

# Fxr kolbox tickets

**Run:** 2026-11-28. **Plan:** `.kol/llm-context/plan-2026-11-28-fxr-tickets-and-doc-frame.md` (W1; W2 runs on its own). **State:** published, kol-theme 0.228.0 and kol-component 0.382.0; the six tickets closed with receipts to kol-fxr.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | Kolbox primary accent the repo's blue (`#3b82f6` dark, `#1d4ed8` light, white ink); the yellow and rust are `--kol-accent-secondary`; one `[data-accent="secondary"]` remap rule; `accent` on 25 base parts | Button primary dark `rgb(59, 130, 246)` on white; `accent="secondary"` `rgb(250, 189, 47)` on `rgb(29, 32, 33)`; kolcore, minimal and folio accent tokens identical to before in dark and light |
| 1.2 | Dropdown's caret and ButtonSplit's chevrons on the 1px non-scaling line | all three 6 by 3, stroke 1px, non-scaling |
| 1.3 | Dropdown kolbox list under its field (`PopoverLayer` `bottom-start` / new `bottom-end`) | mid-page gap 4, field uncovered; at the bottom the list ends 4 over the field; `align="right"` right edges 0 apart |
| 1.4 | Input md with no glyph `px-2`; `text` prop, sans 11 / 16 | md text 8 from each edge; `sm text` Inter 11 / 16; `sm` JetBrains Mono 12 / 16 |
| 1.5 | Tooltip kolbox: `delay` 1000, 500 ms warm hand-off, close on leave, press, blur; 24 box, 4 by 8, radius 5 on `--kol-kolbox-tooltip`, the point, under 6 clear | absent at 600 ms, present at 1200 ms; 24 high, gap 6; hand-off 3 ms; gone on leave and on press; 30 fps recording watched |
| 1.6 | Modal: Enter arms on key down, acts on key up, default and kolbox looks | prompt from a Dropdown resolves "Clients", the Dropdown's list not in the DOM 300 ms later (was reopened) |

## Decisions

| Who | Ruling |
|---|---|
| user | Kolbox is a theme; new props and tokens generic (`accent`, `text`, `delay`) |
| user | The primary blue is the repo's own, not Figma's |
| agent, for review | The three secondary mixes are mixed from the secondary at `:root`, so a theme or the brand layer that sets only the pair gets its own hover and washes; folio's `accent="secondary"` tint is then a 25% mix, not its solid mint |
| agent, for review | `accent` reaches the parts' roots in atoms and molecules; organisms and kol-shell parts (Timeline, SpectrumControls, LayerStack, ToolRail and the like) take no prop; TabsRow's prop reaches its kolbox look only, the other looks draw tones |
| agent, for review | `--kol-radius-5` added for the tooltip (kolbox only, as 13); the point overlaps the box by 1 so it reaches across the 6 gap; a tip inside a rail keeps its place at the trigger's left, its point to the right |
