---
title: Typography lookup
type: reference
status: canonical
created: 2026-09-03
updated: 2026-12-16
verified: 2026-09-03
description: Every type class, with its real values
aliases:
  - typography-lookup
  - type-lookup
  - type-values
sources:
  - packages/theme/kol-typography.css
  - packages/theme/kol-type-mono-classes.css
  - packages/theme/kol-type-roles.css
tags:
  - domain/tokens
  - domain/typography
related:
  - "[[03-typography|type classes]]"
  - "[[09-sizes|sizes]]"
---

> **Generated** by `pnpm lookups` from the theme CSS — every value below is
> parsed, never typed. Edit the token, re-run, do not hand-edit this file.

# Typography lookup

The fault line decides which family you want: **`kol-helper-*` is
`line-height: 1`** and takes single-line chrome only; everything else carries
leading and takes anything that can wrap. See [[03-typography|type classes]].

**Which sets follow the Style** (Default or Kolbox): `kol-helper-*`, `kol-mono-*`, `kol-ui-*` (but rail-title and brand) and `kol-hw-*` do, drawing mono on Default and Inter on Kolbox at the same sizes; the sans sets follow the font mode, not the Style. The measured table is in [[03-typography|type classes]].

## Mono

| Class | Family | Size | Line height | Weight | Tracking | Transform |
|---|---|---|---|---|---|---|
| `.kol-mono-8` | `var(--kol-type-text-font, mono)` | `8px` | 12px | 400 | — | — |
| `.kol-mono-10` | `var(--kol-type-text-font, mono)` | `10px` | 13px | 400 | — | — |
| `.kol-mono-12` | `var(--kol-type-text-font, mono)` | `12px` | 16px | 400 | — | — |
| `.kol-mono-14` | `var(--kol-type-text-font, mono)` | `14px` | 18px | 400 | — | — |
| `.kol-mono-16` | `var(--kol-type-text-font, mono)` | `16px` | 21px | 400 | — | — |
| `.kol-mono-20` | `var(--kol-type-text-font, mono)` | `20px` | 26px | 400 | — | — |

Each reads its [[15-type-ramp|type ramp]] step: 8 T10, 10 L8, 12 L6, 14 L5, 16 L4, 20 L2.

## Helper

Single-line chrome. Weight 500, no leading, letter-spaced. Each reads its Utility step: 8 U10, 10 U8, 12 U6, 14 U5, 16 U4, 20 U2.

| Class | Family | Size | Line height | Weight | Tracking | Transform |
|---|---|---|---|---|---|---|
| `.kol-helper-8` | `var(--kol-type-label-font, mono)` | `8px` | 1 | 500 | var(--kol-type-label-ls, 0.10em) | — |
| `.kol-helper-10` | `var(--kol-type-label-font, mono)` | `10px` | 1 | 500 | var(--kol-type-label-ls, 0.10em) | — |
| `.kol-helper-12` | `var(--kol-type-label-font, mono)` | `12px` | 1 | 500 | var(--kol-type-label-ls, 0.06em) | — |
| `.kol-helper-14` | `var(--kol-type-label-font, mono)` | `14px` | 1 | 500 | var(--kol-type-label-ls, 0.06em) | — |
| `.kol-helper-16` | `var(--kol-type-label-font, mono)` | `16px` | 1 | 500 | var(--kol-type-label-ls, 0.06em) | — |
| `.kol-helper-20` | `var(--kol-type-label-font, mono)` | `20px` | 1 | 500 | var(--kol-type-label-ls, 0.06em) | — |

## Mono roles

| Class | Family | Size | Line height | Weight | Tracking | Transform |
|---|---|---|---|---|---|---|
| `.kol-mono-heading-03` | `var(--kol-type-text-font, mono)` | `heading-03` | 110% | 500 | — | — |
| `.kol-mono-display-03` | `var(--kol-type-text-font, mono)` | `display-03` | 100% | 500 | — | — |
| `.kol-mono-display-02` | `var(--kol-type-text-font, mono)` | `display-02` | 100% | 500 | — | — |

## Sans

| Class | Family | Size | Line height | Weight | Tracking | Transform |
|---|---|---|---|---|---|---|
| `.kol-sans-display-01` | `sans-condensed` | `display-01` | 100% | var(--kol-text-display-weight) | — | — |
| `.kol-sans-display-02` | `sans-condensed` | `display-02` | 100% | var(--kol-text-display-weight) | — | — |
| `.kol-sans-display-03` | `sans-condensed` | `display-03` | 100% | var(--kol-text-display-weight) | — | — |
| `.kol-sans-display-04` | `sans-condensed` | `display-04` | 100% | var(--kol-text-display-weight) | — | — |
| `.kol-sans-heading-01` | `sans-semicondensed` | `heading-01` | 110% | 500 | — | — |
| `.kol-sans-heading-02` | `sans-semicondensed` | `heading-02` | 110% | 500 | — | — |
| `.kol-sans-heading-03` | `sans-set` | `heading-03` | 120% | 500 | — | — |
| `.kol-sans-heading-04` | `sans-set` | `heading-04` | 120% | 500 | — | — |
| `.kol-sans-heading-05` | `sans-set` | `heading-05` | 125% | 500 | — | — |
| `.kol-sans-body-01` | `sans` | `body-01` | 160% | 400 | — | — |
| `.kol-sans-body-02` | `sans` | `body-02` | 160% | 400 | — | — |
| `.kol-sans-body-03` | `sans` | `body-03` | 150% | 400 | — | — |

## Roles

| Class | Family | Size | Line height | Weight | Tracking | Transform |
|---|---|---|---|---|---|---|
| `.kol-doc-eyebrow` | `var(--kol-type-text-font, mono)` | `10px` | 1 | 500 | 0.1em | uppercase |
| `.kol-doc-heading` | `sans-set` | `heading-03` | 120% | 500 | — | — |
| `.kol-doc-section-title` | `sans-set` | `heading-04` | 100% | 500 | — | — |
| `.kol-doc-subsection-title` | `sans-set` | `16px` | 24px | 500 | — | — |
| `.kol-doc-lede` | `sans` | `body-01` | 160% | 400 | 0.04em | — |
| `.kol-doc-body` | `sans` | `body-02` | 160% | 400 | 0.04em | — |
| `.kol-doc-code` | `var(--kol-type-text-font, mono)` | `14px` | 1.6 | 400 | — | — |
| `.kol-doc-table` | `sans` | `body-02` | 160% | 400 | — | — |
| `.kol-doc-figure` | `inherit` | — | — | — | — | — |
| `.kol-doc-caption` | `var(--kol-type-text-font, mono)` | `12px` | 16px | 400 | 0.02em | — |
| `.kol-doc-footer` | `var(--kol-type-text-font, mono)` | `10px` | 14px | 400 | 0.02em | — |
| `.kol-card-title` | `sans-set` | `heading-05` | 125% | 500 | — | — |
| `.kol-eyebrow` | `var(--kol-type-text-font, mono)` | `12px` | 1 | 500 | 0.06em | uppercase |
| `.kol-card-kicker` | `var(--kol-type-text-font, mono)` | `12px` | 1 | 500 | 0.06em | uppercase |
| `.kol-card-meta` | `var(--kol-type-text-font, mono)` | `12px` | 1 | 500 | 0.06em | — |
| `.kol-card-excerpt` | `var(--kol-type-text-font, mono)` | `14px` | 18px | 400 | — | — |
| `.kol-card-value` | `var(--kol-type-text-font, mono)` | `16px` | 22px | 500 | — | — |
| `.kol-card-tag` | `var(--kol-type-text-font, mono)` | `10px` | 1 | 500 | 0.1em | uppercase |
| `.kol-hw-label` | `mono` (kolbox: the ui label font) | `8px` (kolbox 11) | 1 | 500 | — | — |
| `.kol-hw-tip` | `mono` (kolbox: the ui label font) | `10px` (kolbox 11) | 1 | 500 | — | — |
| `.kol-hw-head` | `mono` (kolbox: the ui section font) | `12px` (kolbox 11) | 1 | 500 | — | — |
| `.kol-hw-read` | `mono` (kolbox: the ui value font) | `10px` | the mono step's | 400 | — | — |

The `.kol-doc-*` values above are the doc half only. Their `.kol-prose` twins (code block, inline code, table, table head, caption, footer), every `.kol-prose` and `.kol-prose-*` class and the `.kol-sheet` rules take size and line height from the [[15-type-ramp|type ramp]], one step per role as listed in [[17-type-sets|type sets]] (since 2026-11-14).

## Size tokens

Mobile values. Display and `heading-01` step up at 768 and 1280 — see
`kol-typography.css`.

| Token | Mobile |
|---|---|
| `--kol-text-display-01` | `96px` |
| `--kol-text-display-02` | `64px` |
| `--kol-text-display-03` | `48px` |
| `--kol-text-display-04` | `40px` |
| `--kol-text-heading-01` | `64px` |
| `--kol-text-heading-02` | `40px` |
| `--kol-text-heading-03` | `32px` |
| `--kol-text-heading-04` | `24px` |
| `--kol-text-heading-05` | `20px` |
| `--kol-text-heading-06` | `16px` |
| `--kol-text-body-01` | `16px` |
| `--kol-text-body-02` | `14px` |
| `--kol-text-body-03` | `12px` |
