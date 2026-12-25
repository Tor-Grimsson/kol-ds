---
title: Style pages
type: reference
status: draft
created: 2026-12-23
updated: 2026-12-24
description: Style pages of the library, as built
aliases:
  - figma style pages
  - styles pages
  - colors page
  - typography page
  - effects page
tags:
  - domain/figma
  - domain/tokens
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[08-variables|Variables]]"
  - "[[06-page-setup|Page setup]]"
  - "[[10-atoms|Atoms]]"
  - "[[14-showcase-pages|Showcase pages]]"
---

# Style pages

Built 2026-12-23 in the rebuilt library (`pkH8n7uJB7rIZltD92GtFk`): Colors is page `17:4`, Typography `17:5`, Effects `17:6`. Unpublished, waiting on his review. The values and names are in [[08-variables|Variables]] and are not repeated here.

| Page | Frames | Rows | Reads |
|---|---|---|---|
| Colors | 8, one for each group of `color` | 60 | the `color` variables |
| Typography | 3: fonts, ramp, text styles | 2, 48, 16 | the `type` variables and the 16 text styles |
| Effects | 1 | 5 | the 5 shadow styles |

The file's page list, as every KOL file is built (a cover, a divider, a `➤` group page, its `↳` pages):

```text
Cover
---
➤　Styles
　　↳　Colors
　　↳　Typography
　　↳　Effects
---
_trash
```

`➤　Library` and its `↳` pages go above `➤　Styles` when the atoms start, as in the old library.

`size` and `spacing` get no page. `primitives` is hidden and gets no frame.

## Page parts

Parts from library--util (`l0tvnukIzRz2TzVCfmJhav`), checked 2026-12-23, and nothing else:

| Part | Columns | Used for |
|---|---|---|
| `Header`, `Footer` | | Every doc frame. |
| `Role row` | Role, Light, Dark, Variable | Colors. The Light and Dark cells each hold a 24 chip and its value. |
| `Type row` | Style, Sample, Size / line / weight | Fonts and text styles. |
| `Token row` | Token, Specimen (a slot, 320 by 40), Value, Variable | The ramp. |

Each row has a head variant. No specimen sheets, no diagrams, no annotations, no loose text.

**Added to util 2026-12-23, published by him:**

1. `Effect row` (set `126:302`): Style 360, Light 240, Dark 240, Value 280, Variable 288; the head 32 high, the row 128. Light and Dark are slots on `Role row`'s grounds, and they clip.
2. `Type row` has a `variable` switch, off by default, that shows a Variable cell of 280 taken from Sample.

The Light and Dark cells of `Effect row` and `Role row` set the mode of the old `kol-color` collection only; the build also sets the rebuilt `color` collection's mode on each.

## Colors

One doc frame for each group, in the collection's order: surface, fg, oq, accent, status, ui, focus, shadow. The layout is the old library's Colors page (`n48kE2bJtrFjl7wxst30xH`, node `3546:3325`).

Built on `Role row`.

| Column | Holds |
|---|---|
| Role | The variable's name. |
| Light | A chip in light mode and its value. |
| Dark | A chip in dark mode and its value. |
| Variable | The code's token, as in the variable's code syntax field. |

Light comes first, as the util part has it.

## Typography

The old page's specimen sheets are dropped. Three frames:

**Fonts**, 2 rows, on `Type row`.

| Column | Holds |
|---|---|
| Style | `font/sans`, `font/mono`. |
| Sample | One line set in the font. |
| Size / line / weight | The family. |

**Ramp**, 48 rows, in four blocks of twelve (D and H, T, U, L), on `Token row` with the Specimen slot empty.

| Column | Holds |
|---|---|
| Token | The ramp step's name. |
| Value | Its size in pixels. |
| Variable | The code's token. |

**Text styles**, 16 rows, `ui` then `hw`, on `Type row`.

| Column | Holds |
|---|---|
| Style | The text style's name. |
| Sample | One line set in the style. |
| Size / line / weight | The ramp step, size over line height, the weight Figma shows and the tracking, as `T7  11 / 16  Regular  0`. |
| Variable (switch on) | The code's class. |

## Effects

One frame, 5 rows: `shadow/float`, `shadow/menu`, `shadow/modal`, `shadow/tooltip`, `shadow/rail-up`. The layout is the old library's Elevation frame (page node `1453:66453`).

Built on `Effect row`.

| Column | Holds |
|---|---|
| Style | The effect style's name. |
| Light | A plain surface carrying the style, on the light ground. |
| Dark | The same on the dark ground. |
| Value | Offset, blur, spread and the `color/shadow` variable it reads. |
| Variable | The code's token. |

## Open

- The audit fails `list-no-gap` on `Effect row`: the script exempts `Role row`, `Type row` and `Token row`, not the new row.
