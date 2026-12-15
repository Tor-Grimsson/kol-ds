---
title: Family pages
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: The previews, family pages and Styles page
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-13-tracker-to-green|Tracker to green]]"
---

# Family pages

**Run:** 2026-12-13. **Plan:** `_files/plan-2026-12-13-family-pages.md`. **State:** built. **Shipped:** kol-theme 0.280.0, kol-framework 0.85.0, kol-component 0.441.1.

## How

The site's Style became Settings' alone before any card changed, so every picture after it shows one Style at a time. The previews were then split by a static count that is now a gate, and the family pages and the Styles page were generated from the code, never written by hand.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | the card's Theme column out | the Style is Settings' (⌘ + ,) |
| 1.1b | ramps into kol-theme, brand import and patches out, the showcase's palette copy out, the reference pages read the Style, the Style stamped before first paint | 40 ramps used, 0 unresolved; no Style written on `<html>` outside the boot script and Settings |
| 1.2 | `default` draws one, `examples` the rest behind Show all; 156 previews split | STACKED 0 (gate) |
| 1.2b | mono and typed colours over previews | 0 typed mono; typed colours only in 64 listed content previews (gate) |
| 1.3 | the 52 placed: 45 in a host, 3 new previews, 3 reasons, Growth no UI | UNDRAWN 0 (gate) |
| 2.1 | `pnpm picture:families`, also the empty-card run | pictures in both Styles |
| 2.2 | `pnpm extract:families`, 14 pages and an INDEX | validate:families |
| 2.3 | seven system docs link their family, both ways | |
| 3.1 to 3.3 | `pnpm extract:styles` computes both Styles in Chrome; `/foundations/styles`; 19-styles.md | validate:styles |

## Decisions

| Decision | Who | When |
|---|---|---|
| One component per card, the rest behind Show all | his rule P20 | 2026-12-13 |
| `kol-mono-*` and `kol-helper-*` follow the Style, so they are not typed mono; the plan's count of 75 was those classes | agent, measured | 2026-12-13 |
| The fxr reference pages note Kolbox instead of setting it | agent | 2026-12-13 |
| The Styles page draws from computed data, so each column is its Style whatever the site is on | agent | 2026-12-13 |
