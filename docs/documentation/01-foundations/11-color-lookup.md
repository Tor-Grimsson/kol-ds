---
title: Color lookup
type: reference
status: canonical
created: 2026-09-03
updated: 2026-12-27
verified: 2026-09-03
description: Every color value in the system
aliases:
  - color-lookup
  - colors-lookup
  - color-values
sources:
  - packages/theme/kol-color-bases.css
  - packages/theme/kol-base-tokens.css
  - packages/theme/kol-color.css
tags:
  - domain/tokens
  - domain/color
related:
  - "[[02-color|color]]"
  - "[[10-opacity|opacity]]"
  - "[[01-tokens|tokens]]"
---

> **Generated** by `pnpm lookups` from the theme CSS: every value below is
> parsed, never typed. Edit the token, re-run, do not hand-edit this file.

# Color lookup

Hue and surface values. **Ink weight is not here**: the `fg-*` / `oq-*`
ladders and the eight ink roles live in [[10-opacity|opacity]], because they are
neutral ink at a strength rather than colour.

## Surfaces

| Token | Dark | Light |
|---|---|---|
| `--kol-surface-primary` | `#121215` | `#fafafa` |
| `--kol-surface-on-primary` | `#fafafa` | `#121215` |
| `--kol-surface-secondary` | `#19191d` | `#f2f2f2` |
| `--kol-surface-on-secondary` | `#fafafa` | `#19191d` |
| `--kol-surface-tertiary` | `#0b0b0c` | `#ffffff` |
| `--kol-surface-on-tertiary` | `#ffffff` | `#0b0b0c` |
| `--kol-surface-sunken` | `var(--kol-oq-ab-96)` | `var(--kol-surface-ab-split)` |
| `--kol-surface-deep` | `var(--kol-surface-sunken)` | `var(--kol-surface-sunken)` |
| `--kol-surface-inverse` | `#fafafa` | `#0b0b0c` |
| `--kol-surface-on-inverse` | `#0b0b0c` | `#fafafa` |
| `--kol-surface-contrast` | `#0b0b0c` | `#f2f2f2` |
| `--kol-surface-ab-split` | `#000000` | `#ffffff` |

## Absolutes

Theme-invariant poles. `ab` is pure; `--kol-color-white/black` are the
theme's own near-white and near-black.

| Token | Value | Flips? |
|---|---|---|
| `--kol-color-ab-white` | `#ffffff` | theme-invariant |
| `--kol-color-ab-black` | `#000000` | theme-invariant |

## Bases

Every theme colour names one of these (`kol-color-bases.css`).

| Token | Value |
|---|---|
| `--kol-base-default-grey-1000` | `#ffffff` |
| `--kol-base-default-grey-985` | `#fafafa` |
| `--kol-base-default-grey-961` | `#f2f2f2` |
| `--kol-base-default-grey-805` | `#bfbfbf` |
| `--kol-base-default-grey-569` | `#667799` |
| `--kol-base-default-grey-215` | `#19191d` |
| `--kol-base-default-grey-184` | `#121215` |
| `--kol-base-default-grey-150` | `#0b0b0c` |
| `--kol-base-default-grey-000` | `#000000` |
| `--kol-base-default-blue-851` | `#c8caf4` |
| `--kol-base-default-blue-670` | `#0d99ff` |
| `--kol-base-default-blue-627` | `#0c8ce9` |
| `--kol-base-default-blue-546` | `#2563eb` |
| `--kol-base-default-blue-470` | `#3740d3` |
| `--kol-base-default-green-904` | `#d4e6cb` |
| `--kol-base-default-green-656` | `#66a44c` |
| `--kol-base-default-green-723` | `#22c55e` |
| `--kol-base-default-green-627` | `#16a34a` |
| `--kol-base-default-green-527` | `#15803d` |
| `--kol-base-default-red-871` | `#f0caca` |
| `--kol-base-default-red-585` | `#ce4646` |
| `--kol-base-default-red-577` | `#dc2626` |
| `--kol-base-default-yellow-912` | `#ffe32e` |
| `--kol-base-default-yellow-860` | `#d0d79d` |
| `--kol-base-default-yellow-640` | `#b88003` |
| `--kol-base-default-orange-907` | `#f5ddb3` |
| `--kol-base-default-orange-684` | `#db8000` |
| `--kol-base-default-teal-914` | `#d0e8e9` |
| `--kol-base-default-teal-654` | `#49a0a2` |
| `--kol-base-default-purple-871` | `#e0c8ff` |
| `--kol-base-default-purple-579` | `#9437ff` |
| `--kol-base-default-brown-610` | `#a67a33` |
| `--kol-base-default-magenta-703` | `#fa5cab` |
| `--kol-base-kolbox-grey-1000` | `#ffffff` |
| `--kol-base-kolbox-grey-961` | `#f2f2f2` |
| `--kol-base-kolbox-grey-949` | `#eeeeee` |
| `--kol-base-kolbox-grey-925` | `#e6e6e6` |
| `--kol-base-kolbox-grey-894` | `#e6e6e6` |
| `--kol-base-kolbox-grey-876` | `#d6d6d6` |
| `--kol-base-kolbox-grey-814` | `#c2c2c2` |
| `--kol-base-kolbox-grey-764` | `#b2b2b2` |
| `--kol-base-kolbox-grey-650` | `#8f8f8f` |
| `--kol-base-kolbox-grey-619` | `#928374` |
| `--kol-base-kolbox-grey-617` | `#858585` |
| `--kol-base-kolbox-grey-535` | `#6d6d6d` |
| `--kol-base-kolbox-grey-475` | `#5c5c5c` |
| `--kol-base-kolbox-grey-387` | `#444444` |
| `--kol-base-kolbox-grey-345` | `#393939` |
| `--kol-base-kolbox-grey-277` | `#282828` |
| `--kol-base-kolbox-grey-248` | `#212121` |
| `--kol-base-kolbox-grey-235` | `#1e1e1e` |
| `--kol-base-kolbox-grey-200` | `#161616` |
| `--kol-base-kolbox-grey-168` | `#0f0f0f` |
| `--kol-base-kolbox-grey-000` | `#000000` |
| `--kol-base-kolbox-blue-670` | `#0d99ff` |
| `--kol-base-kolbox-blue-627` | `#0c8ce9` |
| `--kol-base-kolbox-green-765` | `#b8bb26` |
| `--kol-base-kolbox-green-546` | `#79740e` |
| `--kol-base-kolbox-red-660` | `#fb4934` |
| `--kol-base-kolbox-red-437` | `#9d0006` |
| `--kol-base-kolbox-yellow-832` | `#fabd2f` |
| `--kol-base-kolbox-yellow-618` | `#b57614` |
| `--kol-base-kolbox-orange-731` | `#fe8019` |
| `--kol-base-kolbox-orange-513` | `#af3a03` |
| `--kol-base-kolbox-teal-756` | `#8ec07c` |
| `--kol-base-kolbox-teal-534` | `#427b58` |
| `--kol-base-kolbox-purple-705` | `#d3869b` |
| `--kol-base-kolbox-purple-489` | `#8f3f71` |
| `--kol-base-folio-grey-982` | `#faf9f5` |
| `--kol-base-folio-grey-939` | `#ecebe3` |
| `--kol-base-folio-grey-872` | `#d4d6cc` |
| `--kol-base-folio-grey-723` | `#a4a79c` |
| `--kol-base-folio-grey-560` | `#73766d` |
| `--kol-base-folio-grey-361` | `#3b3f35` |
| `--kol-base-folio-grey-275` | `#262922` |
| `--kol-base-folio-grey-227` | `#1b1d19` |
| `--kol-base-folio-green-752` | `#a1b4a8` |
| `--kol-base-folio-green-448` | `#365f49` |

## Accents

The default theme's one accent, in `kol-color.css`.

| Token | Resolves to |
|---|---|
| `--kol-accent-primary` | `#0d99ff` |
| `--kol-accent-on-primary` | `#ffffff` |
| `--kol-accent-primary-strong` | `color-mix(in srgb, var(--kol-accent-primary) 80%, var(--kol-surface-primary))` |
| `--kol-accent-tint` | `color-mix(in srgb, var(--kol-accent-primary) 25%, transparent)` |
| `--kol-accent-tint-soft` | `color-mix(in srgb, var(--kol-accent-primary) 15%, transparent)` |

## State

| Token | Dark | Light |
|---|---|---|
| `--ui-error` | `none` | `#dc2626` |
| `--ui-warning` | `none` | `#b88003` |
| `--ui-info` | `none` | `#2563eb` |
| `--ui-success` | `none` | `#16a34a` |

## Control fills

What a Button's looks come out as in kolbox, measured on the running page (2026-12-20); Dropdown, Input and Textarea take the same fills. A grey fill is the ink laid over the ground, `#282828` dark and `#FAFAFA` light; the hover is a layer over the rest, never stored as a solid, and the table gives what it comes out as. Outline and ghost hover over the canvas, `#212121` dark.

| Look | Dark rest | Dark hover | Light rest | Light hover | Hover layer |
|---|---|---|---|---|---|
| primary | `#353535` | `#414141` | `#F2F2F2` | `#E4E4E4` | 6% ink |
| secondary | `#424242` | `#4D4D4D` | `#E6E6E6` | `#D8D8D8` | 6% ink |
| inverse | `#FFFFFF` | `#D6D6D6` | `#000000` | `#292929` | 16% of the opposite |
| accent | `#0C8CE9` | `#096AB1` | `#0D99FF` | `#47B1FF` | 24% black dark, 24% white light |
| outline | line `#444444` | `#2E2E2E` | line `#E6E6E6` | `#EBEBEB` | 6% ink |
| ghost | none | `#2E2E2E` | none | `#EBEBEB` | 6% ink |
| danger | `#3D2D2C` | `#48302E` | `#F5E6E6` | `#F0D8D9` | 6% red |
