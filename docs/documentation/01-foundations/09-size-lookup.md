---
title: Size lookup
type: reference
status: canonical
created: 2026-09-03
updated: 2026-12-13
verified: 2026-09-03
description: One height per size, every family
aliases:
  - size-lookup
  - sizes
  - size-ladder
  - control-sizes
sources:
  - packages/theme/kol-components-atoms.css
  - packages/theme/kol-components-molecules.css
  - packages/component/src/hooks/glyphLadders.js
tags:
  - domain/tokens
  - domain/forms
related:
  - "[[../03-components/05-control-chrome|control chrome law]]"
  - "[[12-typography-lookup|type lookup]]"
---

> **Generated** by `pnpm lookups` from the theme CSS — every value below is
> parsed, never typed. Edit the token, re-run, do not hand-edit this file.

# Size lookup

**A size is a HEIGHT**, and every control family hits the same number at the
same size — so a Button, a Dropdown and an Input in one row are one box (user
ruling 2026-09-03: *"xs sm md and lg all have height in pixels that has to
match"*).

## Heights

| Family | xs | sm | md | lg |
|---|---|---|---|---|
| `.kol-control` (Textarea, Search…) | **24** | **24** | **24** | **32** |
| Input | **24** | **24** | **24** | **32** |
| Button, text | **24** | **24** | **24** | **32** |
| Button `iconOnly` | **24** | **24** | **24** | **32** |
| IconFrame | **24** | **24** | **24** | **32** |
| Dropdown trigger | **24** | **24** | **24** | **32** |
| SegmentedToggle | **24** | **24** | **24** | **32** |

> ✅ All families agree at all four sizes.

## Derivation

Padding-driven families derive it; pinned boxes copy the derived number because
they have no line box of their own.

| Size | Padding | Type | Line height | + ring | = height |
|---|---|---|---|---|---|
| xs | `4px` | `kol-mono-8` | 12px | 2px | **22** |
| sm | `3px` | `kol-mono-12` | 16px | 2px | **24** |
| md | `6px` | `kol-mono-14` | 18px | 2px | **32** |
| lg | `8px` | `kol-mono-16` | 21px | 2px | **39** |

## Glyphs

Glyphs are their own scale and never follow the box. `iconSize` overrides
either ladder and is almost always a mistake — change the size, not the glyph.

| Ladder | xs | sm | md | lg |
|---|---|---|---|---|
| SOLO | 12 | 16 | 20 | 24 |
| ADJACENT | 10 | 14 | 16 | 18 |
| INDICATOR | 8 | 12 | 14 | 16 |
| INSET | 12 | 14 | 18 | 22 |
