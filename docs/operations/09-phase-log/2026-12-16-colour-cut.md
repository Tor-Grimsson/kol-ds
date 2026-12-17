---
title: Colour cut
type: log
status: active
created: 2026-12-16
updated: 2026-12-16
description: Colour names cut in code and Figma
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[../../documentation/01-foundations/02-color|Color]]"
  - "[[../01-release/04-retirements|Retirements]]"
---

# Colour cut

**Run:** 2026-12-16. **Plans:** `_files/plan-2026-12-16-colour-tokens.md`, `_files/plan-2026-12-16-colour-cut.md`, `_files/plan-2026-12-16-figma-colour-cut.md`. **State:** code published; the Figma library waits on his publish. **Shipped:** kol-theme 0.295.0, kol-component 0.455.0, kol-framework 0.89.0.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| One accent | The second accent gone; every theme has one | 0 parts take an `accent` prop |
| Brand colours | Ramps and the brand sheet moved to kol-branding's `kol-brand` | 0 brand files in KOL |
| Starred | `--kol-status-starred`, `IconToggle tone="starred"`, from kol-fxr's ticket | the stars in four parts |
| Dead names | Ladder steps, roles, aliases and bases nothing draws | 675 names to 474 |
| Repeats and greys | Names that only repeated another; greys closer than 0.02 merged | 474 to 399; hexes 117 to 102; greys 48 to 36 |
| The check | `scan-theme-unused.mjs` fails on an unread or repeating colour name | proven with two throwaway names |
| Figma | Library colours to the code's, readers moved first, Sets page trashed, Colors page redrawn | 412 to 193; 802 layers moved; styles 72 to 45 |
| Picker | Component colours hidden from Figma's colour picker | 86 hidden, 107 shown |

## Decisions

| Who | What |
|---|---|
| Him | One accent per theme |
| Him | No brand colours in KOL; fxr ships no swatches, the user saves his own |
| Him | Cut the useless names: 675 names on about 112 hexes is too many |
| Him | The close greys merge |
| Him | `_trash`, `_stash` and Sets are left alone in Figma |
| Him | No full Figma audit for a colour change |

## Found

- The unused-names check had a KEEP list that excused every ladder step and theme name; that is why dead colours piled up.
- About 70 part names stay because default and kolbox colour the same part differently. Going lower is a design talk.
- Figma 3.2: about 30 values the code sets only inside a part or as a `color-mix`; listed in the plan, not guessed.
- `.bg-surface-inverse` set two surfaces to themselves; fixed in 0.295.0.
