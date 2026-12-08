---
title: One control build
type: log
status: active
created: 2026-12-08
updated: 2026-12-08
description: Default and Kolbox draw one control build
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-06-media-one-build|Media one build]]"
  - "[[2026-12-06-validate-green|Validate green]]"
---

# One control build

**Run:** 2026-12-08. **Plan:** `.kol/llm-context/plan-2026-12-08-one-build-per-control.md` (W1 to W5; W6, Figma, parked). **State:** built in the tree, not published. Kolbox's geometry is every theme's; a skin sets colour, font, radius and its density.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | `scripts/measure-skins.mjs` opens each control's preview on both skins and lists the geometry that differs; `--all` takes every preview | baseline 1129 differences in five families |
| 2.1 to 2.3 | Kolbox's build wins; the skin keeps colour, font and radius; density is the skin's as one ladder (`--kol-rung-*`, the glyphs and insets beside it), so kol-fxr's 341 size-less buttons stay 24 | ruled and decided 2026-12-08 |
| 3.1 | Default has `--kol-ui-field`, `-field-strong`, `-line`, `-track`, `-track-active` and `-canvas`; 22 Kolbox-only colour pointers read a role in every theme; two literal fallbacks on the absolutes | reads with no fallback 38 to 0; literal fallbacks 2 to 0 |
| 4.1 | Button, the icon button, ButtonSplit and ButtonGroup are a pinned rung with no block padding; the glyph and the chevron are the ladder's | Button 262 to 0 |
| 4.2 to 4.5 | 192 geometry values moved out of Kolbox's rules into the components'; Input, the control shell and the Dropdown's trigger on the rung; 25 emptied rules removed | Input 374, Dropdown 151, Toggle 187, Rest 155, all to 0; every preview (451) 0 |
| 4.5 | Three named exceptions: Tag (fxr's chip against a four-size pill), and the line a skin draws or leaves out on XYPad and ColorSwatch | listed in the measure and the gate |
| 5.1 | The `skin-geometry` gate fails on a geometry value in a skin's rule | clean on the tree; red on a test rule setting `--kol-btn-py` under Kolbox |

## What moved

Kolbox: a Dropdown at lg is 32, as its Button (was 24). Nothing else in the five families.

Default: every control takes Kolbox's box. Button and Input are pinned, Input lg is 44 (was 40), a Button's glyph beside a label at sm is 16 (was 14), chevrons are an 8 glyph in a 12 box, ToggleSwitch is 28 by 16 in a 24 hit.
