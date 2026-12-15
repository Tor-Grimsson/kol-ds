---
title: Color
type: reference
status: active
created: 2026-07-09
updated: 2026-12-13
description: Four identity anchors and seven brand ramps
aliases:
  - color
  - ramps
sources:
  - packages/framework/kol-brand-color.css
  - packages/theme/kol-color.css
  - packages/brand/src/index.js
tags:
  - domain/tokens
  - domain/brand
  - domain/color
related:
  - "[[19-styles|The two Styles]]"
  - "[[01-tokens|foundations]]"
  - "[[10-opacity|opacity]]"
  - "[[20-effects|Effects]]"
---

# Color — anchors and ramps

Both Styles side by side, every value computed: [[19-styles|The two Styles]].

Two layers: **brand identity** (the anchors + hue ramps below) and **UI chrome** — surfaces and state colors in [[01-tokens|tokens]], ink weight in [[10-opacity|opacity]]. This page is hue; that one is neutral ink at a strength. The CSS (`kol-brand-color.css`) is the runtime source of truth; `@kolkrabbi/kol-brand` carries the same values as portable data. The showcase renders all of this live at `/foundations/color`.

## Anchors

Semantic identity tokens — consume these, not raw stops, for brand-tinted UI:

| Token | Resolves to | Value | Use |
|---|---|---|---|
| `--kol-accent-primary` | `yellow-300` | `#FFCF33` | Dominant identity color (kicker, link, accents) |
| `--kol-accent-on-primary` | `blue-400` | `#222D3D` | Ink on top of accent-primary |
| `--kol-accent-secondary` | `red-200` | `#AD5038` | Secondary identity color |
| `--kol-accent-on-secondary` | `cream-100` | `#FAF7F0` | Ink on top of accent-secondary |

### Accent tints

`--kol-accent-tint` (accent at 25%, the selected wash) and `--kol-accent-tint-soft` (accent at 15%, the soft selected wash) are `color-mix` of `--kol-accent-primary` into transparent, in `kol-color.css` beside `--kol-accent-primary-strong`, defined in every theme and variant; the `folio` variant sets `--kol-accent-tint` to folio's solid mint instead ([[01-tokens|tokens]], Theme variants). Library names: `accent/tint`, `accent/tint-soft`.

### The second accent and `accent="secondary"`

| Token | Default (`kol-color.css`, `:root`) | Set by |
|---|---|---|
| `--kol-accent-secondary` | `var(--kol-accent-primary)` | the brand layer (`red-200`), the kolbox theme (`#fabd2f` dark, `#9c4a1e` light) |
| `--kol-accent-on-secondary` | `var(--kol-accent-on-primary)` | the brand layer, the kolbox theme (`neutral-129` dark, `#ffffff` light) |
| `--kol-accent-secondary-strong` | the secondary at 80% into the surface | (mixed) |
| `--kol-accent-secondary-tint` | the secondary at 25% (kolbox dark 16%) | (mixed) |
| `--kol-accent-secondary-tint-soft` | the secondary at 15% | (mixed) |

Every base part that draws the accent (Button, ButtonSplit, ToggleSwitch, ToggleCheckbox, Slider, TabsRow, Menu and the rest)
takes `accent="primary" | "secondary"` (default primary). `secondary` stamps `data-accent="secondary"` on the part, and ONE
rule (`[data-accent="secondary"]`, `kol-color.css`) points `--kol-accent-primary`, `-on-primary`, `-primary-strong`, the two
tints and `--kol-focus-ring` at the secondary's, on the part and inside it. A theme with no secondary
draws its primary. Added 2026-11-28 (KolboxAccentBlueAndSecondary, kol-fxr).

## The ramps

Seven hue families × 5 stops (100–500) + cream + a 10-stop grey. **Anchor positions vary per ramp** (yellow at 300, red at 200, blue at 400 — marked •). Tokens: `--kol-color-<ramp>-<stop>` (grey: `--grey-<stop>`).

| Stop | Yellow | Orange | Red | Blue | Teal | Green | Purple | Cream |
|---|---|---|---|---|---|---|---|---|
| 100 | `#FFEA57` | `#F5CF81` | `#CC7762` | `#497DA2` | `#9BCCCD` | `#A8CBA0` | `#B9A8D6` | `#FAF7F0` • |
| 200 | `#FFDF43` | `#E3A054` | `#AD5038` • | `#3F6485` | `#6FB6B7` | `#7FB073` | `#9179B8` | `#F5F0E6` |
| 300 | `#FFCF33` • | `#DF760B` • | `#913F2B` | `#314152` | `#49A0A2` • | `#4C9A5F` • | `#6B4E9E` • | `#F5EBD8` |
| 400 | `#FFBC1F` | `#A54209` | `#662C1E` | `#222D3D` • | `#387E7F` | `#37733F` | `#4E3873` | `#F0E0C0` |
| 500 | `#FFA113` | `#7C2900` | `#522418` | `#181F29` | `#275A5B` | `#285229` | `#38285A` | `#EBD5A9` |

Ramp notes: yellow is a **pure-yellow lock** (`#FF` red channel through all stops, no orange contamination); blue is a **hybrid hue lock** (light tints + deep stops, no yellow lean at saturated mid). **Green + purple (added 2026-07-09)** are chart-categorical hues, not core identity anchors — they complete the 7-hue `--kol-palette-*` chart scale (below); the four identity anchors stay yellow / red / blue / teal.

## Chart palette

The dashboards + chess chart classes consume a categorical `--kol-palette-<hue>` scale (7 hues) plus `--kol-font-family-heading` and `--kol-status-danger` / `-muted`. All live in `kol-brand-color.css` and alias the ramps/theme tokens — chart-legible mid-stops, **not** the identity anchors (blue → `blue-200`, others → their `-300`, red → `-200`). `--kol-font-family-heading` → `--kol-font-family-sans-narrow`; `--kol-status-danger` → `--ui-error`. Before 2026-07-09 these resolved to nothing, collapsing every chart series onto the accent color.

### Grey (10 stops)

| 50 | 100 | 200 | 300 | 400 | 500 • | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|
| `#FCFBFB` | `#EBEBEB` | `#DBDBDB` | `#A3A3A4` | `#5B5B5D` | `#363639` | `#2E2E30` | `#242427` | `#1B1B1E` | `#131316` |

## UI roles

A component's ground or line names a role. The skin sets the value in `packages/theme/kol-color.css`.

| Role | Utility | What it is |
|---|---|---|
| `--kol-ui-field` | `bg-ui-field` | a filled part at rest: a button, an input, a cell, a well |
| `--kol-ui-field-hover` | `bg-ui-field-hover` | its hover |
| `--kol-ui-field-strong` | `bg-ui-field-strong` | a stronger fill, or the picked cell in a track |
| `--kol-ui-field-deep` | `bg-ui-field-deep` | a strong fill's own hover or press |
| `--kol-ui-line` | `border-ui-line` | a divider or a part's edge |
| `--kol-ui-line-strong` | `border-ui-line-strong` | an edge on hover or focus |
| `--kol-ui-icon`, `--kol-ui-icon-hover` | none | a bare icon button's ink at rest and lit, opaque |
| `--kol-ui-selected`, `--kol-ui-selected-ink` | none | a picked row, tile or cell, and the glyph on it: the blue in both skins since 2026-12-08 (light `#e5f4ff` and `#007be5`, dark `#394360` and `#7cc4f8`) |
| `--kol-surface-secondary` | `bg-surface-secondary` | anything raised: a window, a menu, a rail |

Each utility has `hover:` and `active:` forms. Text reads the ink roles in [[10-opacity|opacity]] (`text-meta`, `text-body` and on); an icon stays on the opaque ladder (`text-oq-*`).

Every fill role is a wash of the ink, so a fill shows on the page and on a raised window alike. A ladder step typed as a ground, a line or a text ink (`bg-fg-08`, `border-oq-08`, `text-fg-64`, `var(--kol-oq-08)` in a base rule) fails `pnpm validate:colour-roles`; `pnpm measure:skins <showcase url> --colour` reads every part's fill against its ground, at rest and on hover, on both surfaces and in both skins. The script names the parts a skin still draws its own way.

## Status

One set for every Style and mode, set once on `:root` in `packages/theme/kol-color.css`; no Style or mode overrides it. Each holds at least 3:1 on every page ground (white, `#fafafa`, `#121215`, `#212121`).

| Token | Utility | Value |
|---|---|---|
| `--ui-success` | `text-ui-success`, `bg-ui-success` | `#16A34A` |
| `--ui-warning` | `text-ui-warning`, `bg-ui-warning` | `#B88003` |
| `--ui-error` | `text-ui-error`, `bg-ui-error` | `#DC2626` |
| `--ui-info` | `text-ui-info`, `bg-ui-info` | `#2563EB` |

`--kol-status-danger` reads `--ui-error`.

## Known gap

KOL is **sRGB, not OKLCH** — flagged in the shadcn benchmark ([[../06-research/01-comparison|benchmark]], gap 4). A future ramp regeneration in OKLCH would keep perceptual lightness even across stops.
