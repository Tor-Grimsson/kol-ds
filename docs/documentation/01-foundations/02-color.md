---
title: Color
type: reference
status: active
created: 2026-07-09
updated: 2026-12-28
description: The theme's one accent and base colours
aliases:
  - color
  - ramps
sources:
  - packages/theme/kol-color.css
  - packages/theme/kol-color-bases.css
  - packages/brand/src/index.js
tags:
  - domain/tokens
  - domain/color
related:
  - "[[19-styles|The two Styles]]"
  - "[[01-tokens|foundations]]"
  - "[[10-opacity|opacity]]"
  - "[[20-effects|Effects]]"
---

# Color: accent and bases

Both Styles side by side, every value computed: [[19-styles|The two Styles]]. An app can pick its colours apart from its Style (`data-theme-colors`): [[01-tokens|Tokens]], Colour sets.

Two layers: **the theme's colours** (its one accent and its base colours below) and **UI chrome**, surfaces and state colors in [[01-tokens|tokens]], ink weight in [[10-opacity|opacity]]. This page is hue; that one is neutral ink at a strength. The CSS (`kol-color.css`, `kol-color-bases.css`) is the runtime source of truth. The brand colours live in kol-branding's `kol-brand` (Brand colours, below). The showcase renders the accent and the bases live at `/foundations/color`.

## Accent

The accent is the theme's, one per theme:

| Token | light | dark | kolbox light | kolbox dark | folio light | folio dark |
|---|---|---|---|---|---|---|
| `--kol-accent-primary` | `#0d99ff` | `#0c8ce9` | `#0d99ff` | `#0c8ce9` | `#365f49` | `#a1b4a8` |
| `--kol-accent-on-primary` | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` | `#faf9f5` | `#1b1d19` |

### Accent tints

`--kol-accent-tint` (accent at 25%, the selected wash) and `--kol-accent-tint-soft` (accent at 15%, the soft selected wash) are `color-mix` of `--kol-accent-primary` into transparent, in `kol-color.css` beside `--kol-accent-primary-strong`, defined in every theme and variant; the `folio` variant's `--kol-accent-tint` is a solid mint, worked out from its accent (`oklch(from var(--kol-accent-primary) …)`, the same `#e0eee2` and `#243128` as before) ([[01-tokens|tokens]], Theme variants). Library names: `accent/tint`, `accent/tint-soft`.

### One accent

A theme has one accent, and nothing beside it sets another: not the brand layer, not the editor, not the markdown page (`.kol-sheet`'s `--accent`), not the lit inline control. A brand that wants another colour sets `--kol-accent-primary` and nothing else. Status colours and the tile palette are not accents. His ruling, 2026-12-16: *"there should only be one accent"*.

The second accent of 2026-11-28 is gone: no part takes an `accent` prop, and the `[data-accent="secondary"]` rule is retired. Its names ship as aliases of the primary's in every theme ([[../../operations/01-release/04-retirements|retirements]]):

| Alias | Reads |
|---|---|
| `--kol-accent-secondary` | `--kol-accent-primary` |
| `--kol-accent-on-secondary` | `--kol-accent-on-primary` |

The selected row (`--kol-ui-selected`, `--kol-ui-selected-ink`) is worked out from the accent with `oklch(from var(--kol-accent-primary) …)`: a set lightness, a share of the accent's chroma and its hue turned a few degrees, the numbers fitted so the blue themes keep their values to the byte. A green accent gives a green row.

## Base colours

Every theme colour names a base in `packages/theme/kol-color-bases.css`: `--kol-base-<theme>-<hue>-<step>`. Each theme (default, kolbox, folio) has its own set, made of the values it drew before 2026-12-16, none new and none rounded (plan-2026-12-16-colour-tokens 3.1). The hue is the one the role names: `--kol-palette-purple` reads that theme's purple, whatever its measured hue; a role that names no hue (surface, line, ink, `--kol-palette-neutral`) reads the theme's grey; `--ui-warning` reads yellow. The step is the value's OKLCH lightness × 1000 (`#fafafa` is `985`). `kol-color.css` types no hex outside the reader's palettes.

| Theme | Hue | Steps |
|---|---|---|
| default | grey | 1000 `#ffffff`, 985 `#fafafa`, 961 `#f2f2f2`, 805 `#bfbfbf`, 569 `#667799`, 215 `#19191d`, 184 `#121215`, 150 `#0b0b0c`, 000 `#000000` |
| default | blue | 851 `#c8caf4`, 670 `#0d99ff`, 627 `#0c8ce9`, 546 `#2563eb`, 470 `#3740d3` |
| default | green | 904 `#d4e6cb`, 656 `#66a44c`, 627 `#16a34a` |
| default | red | 871 `#f0caca`, 585 `#ce4646`, 577 `#dc2626` |
| default | yellow | 912 `#ffe32e`, 860 `#d0d79d`, 640 `#b88003` |
| default | orange | 907 `#f5ddb3`, 684 `#db8000` |
| default | teal | 914 `#d0e8e9`, 654 `#49a0a2` |
| default | purple | 871 `#e0c8ff`, 579 `#9437ff` |
| default | brown | 610 `#a67a33` |
| default | magenta | 703 `#fa5cab` |
| kolbox | grey | 1000 `#ffffff`, 961 `#f2f2f2`, 949 `#eeeeee`, 925 `#e6e6e6`, 894 `#ebdbb2`, 876 `#d6d6d6`, 814 `#c2c2c2`, 764 `#b2b2b2`, 650 `#8f8f8f`, 619 `#928374`, 617 `#858585`, 535 `#6d6d6d`, 475 `#5c5c5c`, 387 `#444444`, 345 `#393939`, 277 `#282828`, 248 `#212121`, 235 `#1e1e1e`, 000 `#000000` |
| kolbox | blue | 670 `#0d99ff`, 627 `#0c8ce9` |
| kolbox | green | 765 `#b8bb26`, 546 `#79740e` |
| kolbox | red | 660 `#fb4934`, 437 `#9d0006` |
| kolbox | yellow | 832 `#fabd2f`, 618 `#b57614` |
| kolbox | orange | 731 `#fe8019`, 513 `#af3a03` |
| kolbox | teal | 756 `#8ec07c`, 534 `#427b58` |
| kolbox | purple | 705 `#d3869b`, 489 `#8f3f71` |
| folio | grey | 982 `#faf9f5`, 939 `#ecebe3`, 872 `#d4d6cc`, 723 `#a4a79c`, 560 `#73766d`, 361 `#3b3f35`, 275 `#262922`, 227 `#1b1d19` |
| folio | green | 752 `#a1b4a8`, 448 `#365f49` |

Every `--kol-neutral-*` name left on 2026-12-16 (the last two, `-980` and `-076`, in kol-theme 0.296.0); the default greys are `--kol-base-default-grey-*`. `--kol-color-ab-white`, `-ab-black`, `--kol-color-white` and `--kol-color-black` read them too. The brand ramps below (`--grey-*` among them) are not bases; nothing in KOL reads them.

Each dark theme is written once, for `[data-theme="dark"]`; its copy for the system's dark setting (`@media (prefers-color-scheme: dark)` on a root with no `data-theme`) is generated by `pnpm scheme-copies` (`scripts/generate-scheme-copies.mjs`, run by `pnpm lookups`) and checked by `pnpm validate:scheme-copies`. The copy is the media block right under its source rule, marked `GENERATED`; edit the source, never the copy. The copy has to ship: the showcase, folio, metric, tools and kol-chess stamp `data-theme` only from a saved choice, and `useTheme().clear()` removes it, so those pages follow the system. Plain CSS cannot say "this attribute or this media query" in one rule, and `light-dark()` holds colours only.

### Tile ink

A colour tile (`IconFrame color`, `.kol-icon-frame--color`) works its glyph out from the fill: the theme's dark ink when the fill's OKLCH lightness is over `--kol-palette-ink-cut`, else white. `--kol-palette-ink-floor` is the dark ink's lightness. No theme sets a colour's ink by hand (plan-2026-12-16-colour-tokens 3.4).

| Theme | `--kol-palette-ink-cut` | `--kol-palette-ink-floor` |
|---|---|---|
| default, folio, kolbox light | `0.67` | `0` (black) |
| kolbox dark | `0` (every tile dark) | `0.247757` (`#212121`) |

In kolbox dark every tile draws the ink with the higher WCAG 2 contrast. In default, folio and kolbox light, 23 tiles draw white where WCAG 2 gives black a little more contrast (green, teal, red, brown and neutral; kolbox light's blue, brown and yellow) (plan-2026-12-16-colour-tokens 3.4); they keep white until he rules.

## Brand colours

The brand ramps and the brand sheet left KOL on 2026-12-16 for kol-branding's `@kolkrabbi/kol-brand` (`kol-color-ramps.css`, `kol-brand-color.css`), on his word: *"are brand colors defined in ds? because we dont need that, that can be ported to kol-branding? right?"*. KOL ships no brand colour; an app that wants the brand loads kol-brand.

## Chart palette

The dashboards chart classes consume a categorical `--kol-palette-<hue>` scale (7 hues) plus `--kol-font-family-heading` and `--kol-status-danger` / `-muted`. Each theme sets the palette from its own bases; where the leaving `kol-brand-color.css` is loaded it repoints the seven at the brand ramps: chart-legible mid-stops, **not** the identity anchors (blue → `blue-200`, others → their `-300`, red → `-200`). `--kol-font-family-heading` → `--kol-font-family-sans-narrow`; `--kol-status-danger` → `--ui-error`. Before 2026-07-09 these resolved to nothing, collapsing every chart series onto the accent color.

### Grey (10 stops)

| 50 | 100 | 200 | 300 | 400 | 500 • | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|
| `#FCFBFB` | `#EBEBEB` | `#DBDBDB` | `#A3A3A4` | `#5B5B5D` | `#363639` | `#2E2E30` | `#242427` | `#1B1B1E` | `#131316` |

## UI roles

A component's ground or line names a role. The skin sets the value in `packages/theme/kol-color.css`.

| Role | Utility | What it is |
|---|---|---|
| `--kol-ui-base` | none | the solid color every dark fill below is mixed over, so nothing shows through a fill |
| `--kol-ui-field` | `bg-ui-field` | a filled part at rest: a button, an input, a cell, a well |
| `--kol-ui-field-hover` | `bg-ui-field-hover` | its hover |
| `--kol-ui-field-strong` | `bg-ui-field-strong` | a stronger fill, or the picked cell in a track |
| `--kol-ui-field-deep` | `bg-ui-field-deep` | a strong fill's own hover or press |
| `--kol-row-fill` | none | a row's hover, its stripe and its grey picked state: 4% of the ink over whatever ground the row is on, never mixed over `--kol-ui-base`. Table, the file list, tree rows, nav rows and the Files browser use it. A row state is a wash of the ink, not a surface (2026-12-30) |
| `--kol-ui-card` | none | a dashboard card's ground, set by kolbox: the ink over `--kol-surface-tertiary`, 2% in light and 4% in dark; a theme without it draws `--kol-surface-secondary` |
| `--kol-ui-line` | `border-ui-line` | a divider or a part's edge |
| `--kol-ui-line-strong` | `border-ui-line-strong` | an edge on hover or focus |
| `--kol-ui-icon` | none | a bare icon button's ink at rest, opaque; lit it is `--kol-surface-on-primary` |
| `--kol-ui-selected`, `--kol-ui-selected-ink` | none | a picked row, tile or cell, and the glyph on it, worked out from the accent (One accent, above): with the blue accent light `#e5f4ff` and `#007be5`, dark `#394360` and `#7cc4f8` |
| `--kol-surface-secondary` | `bg-surface-secondary` | anything raised: a window, a menu, a rail |

Each utility has `hover:` and `active:` forms. Text reads the ink roles in [[10-opacity|opacity]] (`text-meta`, `text-body` and on); an icon stays on the opaque ladder (`text-oq-*`).

Every fill role is a wash of the ink, so a fill shows on the page and on a raised window alike. A ladder step typed as a ground, a line or a text ink (`bg-fg-08`, `border-oq-08`, `text-fg-64`, `var(--kol-oq-08)` in a base rule) fails `pnpm validate:colour-roles`.

## Status

One set for every Style and mode, set once on `:root` in `packages/theme/kol-color.css`; no Style or mode overrides it. Each holds at least 3:1 on every page ground (white, `#fafafa`, `#121215`, `#212121`).

| Token | Utility | Value |
|---|---|---|
| `--ui-success` | none | `#16A34A` (`--kol-base-default-green-627`) |
| `--ui-warning` | none | `#B88003` (`--kol-base-default-yellow-640`) |
| `--ui-error` | `text-ui-error`, `bg-ui-error` | `#DC2626` (`--kol-base-default-red-577`) |
| `--ui-info` | none | `#2563EB` (`--kol-base-default-blue-546`) |

`--kol-status-danger` reads `--ui-error`.

`--kol-status-starred` is a starred item's star (`Toggle color="starred"`, the stars of `FilesList`, `FolderCard`, `ContentCard` and `MobileFileRow`): `#B57614` (`--kol-base-kolbox-yellow-618`) in light, `#FABD2F` (`--kol-base-kolbox-yellow-832`) in dark, in every theme. It is a meaning, not an accent (ticket StarredColourRole).

## Known gap

KOL is **sRGB, not OKLCH**: flagged in the shadcn benchmark ([[../06-research/01-comparison|benchmark]], gap 4). A future ramp regeneration in OKLCH would keep perceptual lightness even across stops.
