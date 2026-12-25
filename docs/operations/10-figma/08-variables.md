---
title: Variables
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-25
description: Variables in the KOL library file
aliases:
  - figma variables
  - variable collections
  - variable list
tags:
  - domain/figma
  - domain/tokens
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[01-file-setup|Figma file setup]]"
  - "[[09-style-pages|Style pages]]"
  - "[[10-atoms|Atoms]]"
  - "[[11-molecules|Molecules]]"
  - "[[../../documentation/06-research/13-figma-variable-collections|Figma variable collections (research)]]"
---

# Variables

The end state of the variables in the rebuilt library (`pkH8n7uJB7rIZltD92GtFk`). Built 2026-12-23 and read back from the file; waiting on his review. Plan: `.kol/llm-context/plan-2026-12-23-library-rebuild.md`.

Five collections and 197 variables, and no new collection without his yes. A sixth, `_palette` (one variable), is unused and hidden from publishing; it is left for him to delete. Kolbox only. Values are the code's; the code's own name for each variable sits in its code syntax field and is not shown here.

| Collection | Modes | Groups | Variables |
|---|---|---|---|
| `primitives` (hidden) | one | white, black, blue, red, green, yellow | 13 |
| `color` | dark, light | surface, fg, oq, accent, status, ui, focus, shadow, hardware, palette, page | 90 |
| `size` | xs, sm, md, lg | ctl | 6 |
| `type` | one | font, ramp | 50 |
| `spacing` | one | space, radius, layout | 38 |

## primitives

Hidden from publishing and from every picker. White, black and the hues. No greys and no see-through steps: those hold their own value in `color`.

| Name | Value |
|---|---|
| `white` | #ffffff |
| `black` | #000000 |
| `blue/100` | #7cc4f8 |
| `blue/200` | #0d99ff |
| `blue/300` | #0c8ce9 |
| `blue/400` | #007be5 |
| `green/100` | #22c55e |
| `green/200` | #15803d |
| `red/100` | #fb5f4c |
| `red/200` | #9d0006 |
| `yellow/100` | #fabd2f |
| `yellow/200` | #b57614 |
| `yellow/300` | #9f6812 |

Hues are numbered light to dark in hundreds.

## color

A grey and a see-through step hold their own value. Every solid colour points at a primitive.


### surface

| Name | dark | light |
|---|---|---|
| `surface/primary` | #212121 | `white` |
| `surface/on-primary` | `white` | `black` |
| `surface/secondary` | #282828 | `white` |
| `surface/on-secondary` | `white` | `black` |
| `surface/tertiary` | #1e1e1e | #f2f2f2 |
| `surface/on-tertiary` | `white` | #0b0b0c |
| `surface/sunken` | #161616 | #eeeeee |
| `surface/deep` | #0f0f0f | #e6e6e6 |
| `surface/inverse` | #e6e6e6 | #282828 |
| `surface/on-inverse` | #212121 | `white` |

### fg

| Name | dark | light |
|---|---|---|
| `fg/01` | white at 1 % | black at 1 % |
| `fg/02` | white at 2 % | black at 2 % |
| `fg/04` | white at 4 % | black at 4 % |
| `fg/06` | white at 6 % | black at 6 % |
| `fg/08` | white at 8 % | black at 8 % |
| `fg/12` | white at 12 % | black at 12 % |
| `fg/16` | white at 16 % | black at 16 % |
| `fg/24` | white at 24 % | black at 24 % |
| `fg/32` | white at 32 % | black at 32 % |
| `fg/40` | white at 40 % | black at 40 % |
| `fg/48` | white at 48 % | black at 48 % |
| `fg/64` | white at 64 % | black at 64 % |
| `fg/72` | white at 72 % | black at 72 % |
| `fg/80` | white at 80 % | black at 80 % |
| `fg/88` | white at 88 % | black at 88 % |
| `fg/96` | white at 96 % | black at 96 % |

### oq

| Name | dark | light |
|---|---|---|
| `oq/01` | #232323 | #fcfcfc |
| `oq/02` | #252525 | #fafafa |
| `oq/04` | #2a2a2a | #f5f5f5 |
| `oq/06` | #2e2e2e | #f0f0f0 |
| `oq/08` | #393939 | #eeeeee |
| `oq/12` | #3c3c3c | #e0e0e0 |
| `oq/16` | #444444 | #d6d6d6 |
| `oq/24` | #5c5c5c | #c2c2c2 |
| `oq/32` | #6d6d6d | #b2b2b2 |
| `oq/40` | #7a7a7a | #999999 |
| `oq/48` | #8f8f8f | #858585 |
| `oq/64` | #b2b2b2 | #5c5c5c |
| `oq/72` | #c1c1c1 | #474747 |
| `oq/80` | #d3d3d3 | #333333 |
| `oq/88` | #e4e4e4 | #1f1f1f |
| `oq/96` | #f6f6f6 | #0a0a0a |

### accent

| Name | dark | light |
|---|---|---|
| `accent/primary` | `blue/300` | `blue/200` |
| `accent/on-primary` | `white` | `white` |
| `accent/tint` | blue/300 at 16 % | blue/200 at 25 % |
| `accent/tint-soft` | blue/300 at 15 % | blue/200 at 15 % |
| `accent/primary-strong` | #1077c1 | #3dadff |

### status

| Name | dark | light |
|---|---|---|
| `status/error` | `red/100` | `red/200` |
| `status/warning` | `yellow/100` | `yellow/300` |
| `status/success` | `green/100` | `green/200` |
| `status/info` | `blue/100` | `blue/400` |
| `status/danger` | `red/100` | `red/200` |
| `status/starred` | `yellow/100` | `yellow/200` |
| `status/error-tint` | #3d2d2c | #f5e5e6 |
| `status/error-tint-hover` | #49302e | #f0d8d9 |

### ui

| Name | dark | light |
|---|---|---|
| `ui/field` | #353535 | #f2f2f2 |
| `ui/field-strong` | #4a4a4a | #eeeeee |
| `ui/tooltip` | #1e1e1e | #1e1e1e |
| `ui/on` | #4a4a4a | #e6e6e6 |
| `ui/field-hover` | #424242 | #eeeeee |
| `ui/line` | #444444 | #e6e6e6 |
| `ui/line-strong` | white at 24 % | black at 24 % |
| `ui/primary-hover` | #d6d6d6 | #292929 |
| `ui/canvas` | #393939 | #f2f2f2 |
| `ui/track` | `surface/primary` | #ededed |
| `ui/track-active` | `ui/field` | `surface/primary` |
| `ui/card` | #272727 | #ededed |

`ui/track` is the TabsRow track. The document tab bar takes `ui/card`: its code reads the same track token, but in dark that token is empty and the bar falls back to `surface/secondary` (#282828), not `surface/primary`.

### page

| Name | dark | light |
|---|---|---|
| `page/ground` | #161616 | #ffffff |

### focus

| Name | dark | light |
|---|---|---|
| `focus/ring` | `oq/64` | `oq/64` |

### shadow

The black of a shadow, at its strength in each mode. The five effect styles (`shadow/float`, `shadow/menu`, `shadow/modal`, `shadow/tooltip`, `shadow/rail-up`) read these, so one style follows the mode.

| Name | dark | light |
|---|---|---|
| `shadow/float` | black at 40 % | black at 16 % |
| `shadow/float-near` | black at 30 % | black at 12 % |
| `shadow/menu` | black at 35 % | black at 6 % |
| `shadow/rail-up` | black at 45 % | black at 16 % |

### hardware

The colours of the hardware controls, the same in both modes.

| Name | dark | light |
|---|---|---|
| `hardware/cap` | black at 90 % | black at 90 % |
| `hardware/cap-on` | white at 72 % | white at 72 % |
| `hardware/cap-edge` | white at 16 % | white at 16 % |
| `hardware/shade` | black at 40 % | black at 40 % |
| `hardware/well` | black at 95 % | black at 95 % |
| `hardware/led-red` | #e74c3c | #e74c3c |
| `hardware/led-yellow` | #f1c40f | #f1c40f |
| `hardware/led-green` | #2ecc71 | #2ecc71 |
| `hardware/led-blue` | #3b82f6 | #3b82f6 |

### palette

The eight colours an IconFrame can take; a Tag takes all but neutral. The ink on a coloured IconFrame is `surface/primary`. On an IconFrame, pick one as the fill of the instance. On a Tag, copy a coloured example from its doc frame: the fill is the colour at 18 % and the ink is the colour under `fg/24` and `fg/08`.

| Name | dark | light |
|---|---|---|
| `palette/blue` | #0c8ce9 | #0c8ce9 |
| `palette/teal` | #8ec07c | #427b58 |
| `palette/green` | #b8bb26 | #79740e |
| `palette/yellow` | #fabd2f | #b57614 |
| `palette/red` | #fb4934 | #9d0006 |
| `palette/orange` | #fe8019 | #af3a03 |
| `palette/purple` | #d3869b | #8f3f71 |
| `palette/neutral` | #928374 | #5c5c5c |

`surface/inverse` dark is `#e6e6e6`, as the code since kol-theme 0.303.0 (it was the cream `#ebdbb2`). `oq` is the hex that the same `fg` step makes on `surface/primary`.

## size

One ladder shared by every control. A part's size is set by the mode. `icon` is the icon alone in a control; `icon-with-label` is the icon beside a label.

| Name | xs | sm | md | lg |
|---|---|---|---|---|
| `ctl/height` | 24 | 28 | 32 | 40 |
| `ctl/padding` | 10 | 12 | 14 | 16 |
| `ctl/icon` | 16 | 16 | 20 | 24 |
| `ctl/icon-with-label` | 16 | 16 | 16 | 18 |
| `ctl/text` | 11 | 11 | 11 | 11 |
| `ctl/line-height` | 16 | 16 | 16 | 16 |

## type

### font

The two fonts the kolbox style uses.

| Name | Value |
|---|---|
| `font/sans` | Inter |
| `font/mono` | TG Rot Mono Variable |

### ramp

The code's ramp (`packages/theme/kol-type-ramp.css`): 48 steps, each one size. Line height, weight and tracking are set in the text style, not here.

| Step | Size | | Step | Size | | Step | Size | | Step | Size |
|---|---|---|---|---|---|---|---|---|---|---|
| `ramp/D1` | 128 |  | `ramp/T1` | 24 |  | `ramp/U1` | 24 |  | `ramp/L1` | 24 |
| `ramp/D2` | 112 |  | `ramp/T2` | 20 |  | `ramp/U2` | 20 |  | `ramp/L2` | 20 |
| `ramp/D3` | 96 |  | `ramp/T3` | 18 |  | `ramp/U3` | 18 |  | `ramp/L3` | 18 |
| `ramp/D4` | 80 |  | `ramp/T4` | 16 |  | `ramp/U4` | 16 |  | `ramp/L4` | 16 |
| `ramp/D5` | 72 |  | `ramp/T5` | 14 |  | `ramp/U5` | 14 |  | `ramp/L5` | 14 |
| `ramp/D6` | 64 |  | `ramp/T6` | 12 |  | `ramp/U6` | 12 |  | `ramp/L6` | 12 |
| `ramp/H1` | 56 |  | `ramp/T7` | 11 |  | `ramp/U7` | 11 |  | `ramp/L7` | 11 |
| `ramp/H2` | 48 |  | `ramp/T8` | 10 |  | `ramp/U8` | 10 |  | `ramp/L8` | 10 |
| `ramp/H3` | 40 |  | `ramp/T9` | 9 |  | `ramp/U9` | 9 |  | `ramp/L9` | 9 |
| `ramp/H4` | 36 |  | `ramp/T10` | 8 |  | `ramp/U10` | 8 |  | `ramp/L10` | 8 |
| `ramp/H5` | 32 |  | `ramp/T11` | 7 |  | `ramp/U11` | 7 |  | `ramp/L11` | 7 |
| `ramp/H6` | 28 |  | `ramp/T12` | 6 |  | `ramp/U12` | 6 |  | `ramp/L12` | 6 |

## spacing

The name is the pixel value.

### space

`space/1`, `space/2`, `space/4`, `space/6`, `space/8`, `space/10`, `space/12`, `space/14`, `space/16`, `space/20`, `space/24`, `space/32`, `space/40`, `space/48`, `space/64`, `space/80`, `space/96`

### radius

`radius/0`, `radius/2`, `radius/3`, `radius/4`, `radius/5`, `radius/6`, `radius/8`, `radius/10`, `radius/12`, `radius/14`, `radius/16`, `radius/20`, `radius/full` (`full` is 9999)

### layout

| Name | Value |
|---|---|
| `layout/rail-docked` | 240 |
| `layout/rail-folded` | 49 |
| `layout/docs-rail` | 264 |
| `layout/rail-app` | 380 |
| `layout/popover` | 240 |
| `layout/popover-lg` | 320 |
| `layout/modal` | 480 |
| `layout/command` | 576 |

The folded rail is 49: 48 and its 1px line, as the code.

## Text styles

A style takes its size from a ramp step and its font from `font`. Line height, weight and tracking are the style's own, copied from the code.

| Style | Size from | Size | Line height |
|---|---|---|---|
| `ui/label` | `ramp/T7` | 11 | 16 |
| `ui/title` | `ramp/T4` | 16 | 22 |
| `ui/rail-title` | `ramp/T5` | 14 | 20 |
| `ui/body` | `ramp/T5` | 14 | 20 |
| `ui/document` | `ramp/T5` | 14 | 22 |
| `ui/brand` | `ramp/T4` | 16 | 21 |
| `ui/section` | `ramp/T7` | 11 | 16 |
| `ui/row` | `ramp/T7` | 11 | 16 |
| `ui/help` | `ramp/T7` | 11 | 15 |
| `ui/value` | `ramp/T7` | 11 | 16 |
| `ui/meta` | `ramp/T7` | 11 | 16 |
| `hw/label` | `ramp/U7` | 11 | 11 |
| `hw/tip` | `ramp/U7` | 11 | 11 |
| `hw/head` | `ramp/U7` | 11 | 11 |
| `hw/read` | `ramp/T7` | 11 | 16 |
| `hw/micro` | `ramp/U12` | 6 | 7.5 |

`ui/document` is 14 and `ui/brand` 16 since kol-theme 0.303.0 (they were 13 and 15, off the ramp).

**Open, his call:** the code's 450 and 550 weights. Inter in Figma has no such style without a weight variable, so 450 shows as Regular (`ui/label`, `ui/value`, `ui/meta`, the `hw` styles) and 550 as Medium (`ui/title`, `ui/rail-title`, `ui/document`, `ui/section`, `hw/head`).
