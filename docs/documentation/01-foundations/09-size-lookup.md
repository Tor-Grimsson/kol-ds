---
title: Size lookup
type: reference
status: canonical
created: 2026-09-03
updated: 2026-12-20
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
same size — so a Button, a MenuDropdown and an Input in one row are one box (user
ruling 2026-09-03: *"xs sm md and lg all have height in pixels that has to
match"*).

## Heights

| Family | xs | sm | md | lg |
|---|---|---|---|---|
| `.kol-control` (Textarea, Search…) | **20** | **24** | **32** | **40** |
| Input | **24** | **28** | **32** | **40** |
| Button, text | **24** | **28** | **32** | **40** |
| Button `iconOnly` | **24** | **28** | **32** | **40** |
| IconFrame | **22** | **24** | **32** | **40** |
| MenuDropdown trigger | **24** | **28** | **32** | **40** |
| SegmentedToggle | **24** | **28** | **32** | **40** |

> ⚠️ **MISMATCH at xs, sm** — the families disagree. One height per size is the law; see the control chrome page.

## Derivation

Padding-driven families derive it; pinned boxes copy the derived number because
they have no line box of their own.

| Size | Padding | Type | Line height | + ring | = height |
|---|---|---|---|---|---|
| xs | `3px` | `kol-mono-8` | 12px | 2px | **20** |
| sm | `3px` | `kol-mono-12` | 16px | 2px | **24** |
| md | `6px` | `kol-mono-14` | 18px | 2px | **32** |
| lg | `8px` | `kol-mono-16` | 21px | 2px | **39** |

## Glyphs

Glyphs are their own scale and never follow the box. `iconSize` overrides
either ladder and is almost always a mistake — change the size, not the glyph.

| Ladder | xs | sm | md | lg |
|---|---|---|---|---|
| SOLO | 16 | 16 | 20 | 24 |
| ADJACENT | 14 | 16 | 16 | 18 |
| INDICATOR | 12 | 12 | 14 | 16 |
| INSET | 14 | 14 | 18 | 22 |
