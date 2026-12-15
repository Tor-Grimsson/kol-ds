# The kolbox Dropdown's and ButtonSplit's chevron is drawn at 1.25 px; fxr's and Figma's are 1 px

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** the caret of `Dropdown variant="kolbox"` and the menu half of `ButtonSplit variant="kolbox"` (kol-component), and their rule in kol-theme

---

## The problem, in one case
In fxr's right rail the Preview split button (fxr's own `SplitButton`) stands a hand from the zoom (`Dropdown variant="kolbox"`). The user, 2026-11-28, with the two side by side: *"2 different treatment of the small chevron WHYYYYY"*.

Read in the browser the same day, at 1x:

| chevron | drawn | line |
|---|---|---|
| Figma's Present arrow | 6 by 3.5 | 1 px |
| Figma's zoom | 5.2 by 3.1 | 1 px |
| fxr's `SplitButton`, fxr's account chip (`IconLoader` 8, `kol-kolbox-icon`) | 6 by 3 | 1 px, non-scaling |
| DS `Dropdown` kolbox caret (`.kol-dd-caret--kolbox`) | 6 by 3 | 1.25 px (a 3.75 line in the 24 box, drawn at 8, scaling) |
| DS `ButtonSplit` kolbox menu half | 6 by 3 | 1.25 px, the same |

Same glyph, same size, a quarter of a pixel heavier, and it reads as a second treatment.

## The fix
The two kolbox carets take the 1 px non-scaling line the rest of kolbox's icons have (`.kol-kolbox-icon`, the stroke lift already in kol-components-atoms.css).

## Rejected alternative
A rule in fxr on `.kol-dd-caret--kolbox`: an override of a DS part from outside, which fxr's law forbids.

## Definition of done
- [ ] `Dropdown variant="kolbox"`: the caret's computed line is 1 px on screen at its drawn size
- [ ] `ButtonSplit variant="kolbox"`: the same for its menu half's chevron
- [ ] Drawn size unchanged (6 by 3)
- [ ] The version is named in the return, so fxr can bump

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

`.kol-dd-caret--kolbox` and the chevrons in `.kol-btn-split--kolbox` (the text split's ⌄ and the icon split's menu half) draw the 1px non-scaling line. Measured at 1x: all three 6 by 3, `stroke-width` 1px, `vector-effect: non-scaling-stroke`.

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.
