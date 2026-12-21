---
title: Animated states
type: reference
status: active
created: 2026-12-20
updated: 2026-12-20
description: Where other systems keep state-change timing
aliases:
  - icon reveal
  - motion research
  - state transitions
tags:
  - domain/research
  - domain/components
  - domain/tokens
related:
  - "[[INDEX|research]]"
  - "[[../01-foundations/08-motion|motion]]"
---

# Animated states

How other systems keep the motion of a part that goes from one state to another: an icon that turns into another icon, a button that opens into a field. Read on 2026-12-20 from each system's own docs. Read this before writing a duration in a component.

## Taken

What KOL takes.

| Rule | From |
|---|---|
| A duration and its curve are one named token, in `kol-animation.css`. A part never writes its own number | Carbon, Material |
| One token for each kind of change, not for each component: swap, fold and open | Carbon names its durations by the kind of change |
| A part says which state it is in with `data-state`, and the stylesheet does the moving | Radix |
| Both states are in the page at once and the browser moves between them, so a press halfway turns round from where it is | CSS transitions |
| Every one stops under `prefers-reduced-motion: reduce` | Chrome's guide |

## Motions

The three motions.

| Name | Time | For |
|---|---|---|
| `--kol-motion-swap` | 200 ms | a small thing turns into another: Button's tick, a chevron that turns |
| `--kol-motion-fold` | 300 ms | the chevron of something that folds, with the fold |
| `--kol-motion-open` | 600 ms | an icon opens into its part: the search that opens |

| Class | How to use it |
|---|---|
| `.kol-motion-swap` | on a span with two children and `data-state="off"` or `"on"`: the first child shows when off, the second when on |
| `.kol-motion-turn` | on the chevron; the part sets `rotate`. `.kol-motion-turn--fold` gives it the fold's time |
| `.kol-motion-open` | on the box, with `data-state="closed"` or `"open"`, `--kol-open-from` and `--kol-open-to` as its two widths |

## Findings

| System | Where the timing is | What it says |
|---|---|---|
| Carbon | Shared tokens | Six durations from 70 to 700 ms, each with its use: 70 for a button or a toggle, 150 for a small expansion, 240 for expansion, 400 for a large one. Curves are shared too, a calm set and a lively set |
| Material (Android) | Shared tokens | Sixteen durations from 50 to 1000 ms and named curves. Its container transform, a button that grows into its part, comes in over 300 and leaves over 250. Motion of your own should use the same tokens |
| Radix | Each part's own CSS | No tokens. A part carries `data-state="open"` or `"closed"`, and is only taken off the page when its closing motion is over |
| shadcn | Not found | Its pages do not show where the accordion's timing is written |
| Chrome's guide | Each element's own CSS | A start state for what enters, `allow-discrete` for what leaves, and a shorter or no motion when the reader asks for less |

The two large systems share their timing, and the two that leave it to each part are toolkits with no look of their own. KOL has a look, so it shares.

## Moved

What moved here before.

| Part | Its timing was written in | Now |
|---|---|---|
| Search that opens | 600 and 400 in a components sheet, and a wait of 520 in its code | `--kol-motion-open` |
| Button's tick | 200 in its own classes | `--kol-motion-swap` |
| Chevrons that turn | 150, 160, 200 and 300, in nine files | `--kol-motion-swap` or `--kol-motion-fold` |
| ThemeToggle's roll | 500 in `kol-animation.css` | the same: a roll is its own motion |
| Toggle's icon when on | it changes at once | the same |

## Sources

| Page | Address |
|---|---|
| Carbon, motion | `https://carbondesignsystem.com/elements/motion/overview/` |
| Material Components for Android, motion | `https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md` |
| Radix, animation | `https://www.radix-ui.com/primitives/docs/guides/animation` |
| Chrome, entry and exit | `https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/animate-element-entry-exit` |
