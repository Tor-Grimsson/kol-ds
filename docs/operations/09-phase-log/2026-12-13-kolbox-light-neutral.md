---
title: Kolbox light neutral
type: log
status: active
created: 2026-12-13
updated: 2026-12-13
description: Kolbox light white and black, dark's ground untinted
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
---

# Kolbox light neutral

**Run:** 2026-12-13. **Plan:** `_files/plan-2026-12-13-kolbox-light-is-figma-light.md`. **State:** published (kol-theme 0.278.0, kol-folio 0.8.0).

## How

Figma light was read in Chrome: its computed `--color-*` values on the home page and in a file. The values were mapped onto KOL's roles; where KOL's neutral ramp sat within a few steps, the ramp was used instead.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | page and rails `#ffffff`, inverse `#2c2c2c` | computed 255 and 44 |
| 1.2 | ink `#000000`, the fg ladder its shares | fg-48 5 off Figma's 50%, fg-32 6 off its 30% |
| 1.3 | fills from the ramp: field `neutral-949`, hover `neutral-933`, deep `neutral-878` | Input fill 242 |
| 1.4 | the oq ladder black shares on white | each step grey |
| 1.5 | the mode track off the canvas, which is the user's | canvas red, track unchanged |
| 1.6 | Kolbox dark's page ground `#1d2021` (green cast) to `neutral-129` | computed 33; 0 copies left |
| 1.7 | folio's canvas pairs; `02-color.md`; fxr ticket KolboxLightNeutral | published |

## Decisions

| Decision | Who | When |
|---|---|---|
| Page and rails `#ffffff`; the rest close, from KOL's ramp | him | 2026-12-13 |
| Dark stays as fxr has it, its darker ground untinted | him | 2026-12-13 |
| No source named in the theme comment | him | 2026-12-13 |
