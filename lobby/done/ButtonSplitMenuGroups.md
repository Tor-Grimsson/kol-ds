---
component: ButtonSplit
source: kol-fxr/src/editor/ui/SplitButton.jsx
staged: 2026-12-03
status: draft
deps: [ButtonSplit, Menu]
---

# ButtonSplitMenuGroups

`ButtonSplit`'s menu takes `Menu`'s `groups` with checked rows (plan 90 gap 4, `variant="action"` did not fit fxr's one caller). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
fxr's `SplitButton` (Preview and its options, the right rail) is the last desk caller; `variant="action"` shipped for it.

## KOL today
`ButtonSplit` takes plain `items` rows for its menu. fxr's Preview menu passes `groups` (groups with rules between, rows with a check).

## The ask
`ButtonSplit` accepts `groups` (and `onSelect`) as `Menu` does, or hands its menu half to the caller (`onMenu`, `menuOpen` with the caller's own `Menu`) in the `action` variant too.

## Why
Every control is KOL's.

## Recreation notes
- Acceptance: fxr's `RightRail.jsx` Preview draws `<ButtonSplit iconOnly variant="action">` with its checked rows, and `src/editor/ui/SplitButton.jsx` has no desk caller.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.401.0. `ButtonSplit` takes `groups` and `onSelect`: the ⌄ opens the one `Menu` (anchored under it, rules between groups, checked rows) in every shape that opens its own menu, `variant="action"` included; `items` and `onMenu` unchanged. Preview `iconOnly` has a groups row. Checked: the menu opens with its three rows and closes on a second press, kolbox light and default dark.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.401.0

ButtonSplit takes groups and onSelect; the chevron opens the one Menu in every shape, variant="action" included, with checked rows and a rule between groups. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.401.0 and kol-theme 0.245.0.

