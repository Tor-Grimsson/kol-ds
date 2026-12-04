---
component: AccountMenu
source: kol-fxr/src/editor/ui/HomeRail.jsx
staged: 2026-12-03
status: draft
deps: [AccountMenu]
---

# AccountMenuCompactShowNameCaret

DEFECT: `AccountMenu compact showName` under kolbox draws the caret's disc over the name (AccountMenuShowsName's two halves meet). From kol-fxr plan 90 § 4.9: what the 17 returns of 2026-12-03 did not fit, read on kol-component 0.399.0 and kol-theme 0.243.0.

## Purpose
Home's rail foot: Figma's chip (the picture, the chevron disc 3 over its edge) with the name after it, one button.

## KOL today
In `AccountMenu.jsx` the compact form with `showName` orders picture, name, caret. kolbox's caret has a negative left margin (`--kol-account-chip-caret-ml`, the 28 box 3 over the picture's edge), so after the name it lies over the name's last letters. Seen at 1440 in fxr on 0.399.0: "Not signed in" reads "Not signed ir" under the disc. Also `.kol-account-chip > .kol-avatar` does not match the picture inside the name's span.

## The ask
With `showName` the caret's disc stays on the picture's edge and the name follows the chip: picture, caret, then the name 8 after, truncating.

## Why
fxr uses the full form meanwhile (one button, no chevron).

## Recreation notes
- Acceptance: In fxr's rail foot at 240 wide, "Not signed in" is whole and no box overlaps another.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.401.0. `AccountMenu.jsx` compact chip now reads picture, caret, then the name (`ml-1`, 8 after the caret, truncating); the picture is the button's own child again, so `.kol-account-chip .kol-avatar` matches it. Measured at 240 wide with "Not signed in", kolbox and default, light and dark: the name is whole, caret and name do not overlap, 8 between them.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.401.0

Fixed: the compact chip with a name reads picture, caret, then the name 8 after; nothing overlaps at 240 wide. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.401.0 and kol-theme 0.245.0.

