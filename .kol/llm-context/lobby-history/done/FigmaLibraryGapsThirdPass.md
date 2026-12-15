# FigmaLibraryGapsThirdPass — the last library misses on fxr's editor screen

**Staged:** 2026-12-06, from kol-fxr (plan 96 3.1c)
**Change:** one library pass in Figma, then one publish (his click).

## The problem

fxr redrew "Editor, frame selected" (`317:4374` in fxr--kol) on the library published after FigmaLibraryGapsSecondPass. The checker now reads wrong set 0, retired 0, icons 0. What the library still draws otherwise than the code, under `kolbox dark` (numbers from `_assets/FigmaLibraryGapsThirdPass/bill-editor-frame.json`, the checker's lines in `check-editor-frame.json`):

1. **Icon tones, 19 misses.** RailSwitcher's glyphs are #f6f6f6 where the code draws white, and its lit row's glyph is not the code's blue (rgb 124 196 248). The glyphs of a LabeledControlSection head's end buttons are #b2b2b2 where the code draws white. Input's leading glyphs are #f6f6f6 where the code draws #b2b2b2.
2. **TreeRow `2927:14211`:** no member with `tree` and `active` both true, so a selected layer row can't be drawn (code: the selected row is TreeRow tree, active, 224 by 24).
3. **MenuTrigger `2909:7875`:** its chevron is a bare 5 by 7 glyph, where the code draws a 12 chevron IconLoader; 67 wide where the code is 73.3 for the label "100%" ([1208, 93, 73.3, 24]).
4. **Dropdown sm `9:63`:** 53 wide where the code is 56.8 ([1375.3, 48, 56.8, 24]); it has a filled background where the code's kolbox sm has none at rest.
5. **ColorInputRow `3097:11114`:** doesn't nest a FieldPair; the code's row is a FieldPair 216 by 24 at [1216, 534].
6. **RailSwitcher `3064:14525`:** the foot row (settings) sits 8 below the code's (glyph at y 867 in the code).
7. **ButtonSplit's 32 icon:** the size-32 IconLoader has no glyph binding, so the icon can't be swapped by property.

## Definition of done

- [ ] Each of the seven matches the code's numbers in the library under `kolbox dark`, proven against the bill.
- [ ] Published once.

## 🟠 Addressed — 2026-12-06

Measured in kol-ds-ui's code under `data-theme-variant="kolbox"` dark, built in the library under `kolbox dark`. Not published: that is his click.

1. RailSwitcher `3064:14525` icon tone: row glyphs (members 3064:14510, 3064:14517) and the mark glyph 3064:14527 bound to surface/on-primary (#ffffff), as the code (rgb 255). The lit row is not blue in kol-ds-ui: RailSwitcher.jsx lights with the field wash and plain ink; the blue is fxr's copy, not built.
2. LabeledControlSection `1417:14004` rail head end buttons (white): not done. The code makes them white by a context rule (`.kol-section--rail > header .kol-btn-icon` gives on-primary); Figma can't recolour a slot's content by its parent, and the bare Button kolbox iconOnly glyph is #b2b2b2 (rgb 178), as the library. Needs his ruling: fxr sets its head Buttons' glyph to surface/on-primary, or the section gets a built-in end Button.
3. Input `9:20` leading glyph: every member's leading slot now holds a default IconLoader 16 (26 members, 3170:38016 to 3170:38116) bound to input/glyph, #b2b2b2 under kolbox at x 8, as the code (rgb 178, 16 at x 8). fxr's own IconLoaders in the slot keep their own ink: take the default or set input/glyph.
4. ButtonSplit `1632:8621` action iconOnly: the 16 members' main glyph ink copied from their non-action twins (surface/on-primary rest, accent/on-primary pressed); play 32 draws #ffffff, as the code (rgb 255).
5. TreeRow `2927:14211`: new member `list, xs, tree, expanded, active` true 3170:23302, 224x32, fill tree-row/field (fg 06), label and glyphs surface/on-primary, as kol-ds-ui's TreeRowList (224x32, weight 550 drawn Medium). The 24 row is fxr's `h-6!`, not built. Label and icon property refs rebound on all six xs members.
6. MenuTrigger `2909:7875`: the bare chevron on all 16 members is an IconLoader size 12 (chevron-down, 3170:36071 to 3170:36146), width and height bound as TreeRow's chevron, ink = the label's. "Frame" 67x24, chevron 12 at x 48, as the code (67, pl 12, pr 7, gap 3, chevron 12 at 48). The 73.3 for "100%" is fxr's label and font (kol-ds-ui gives 63.6); no width change.
7. Dropdown sm (9:21, 1287:9244, 9:42, 1593:8421): root and Button hug, gap spacing/1, label fills; "63%" 57x24, as the code (56.8, pl 12, pr 4, gap 4, caret 12). The fill at rest stays: kol-ds-ui's kolbox sm draws fg 06; no fill is fxr's `bg-transparent` className.
8. ColorInputRow `3097:11114` on FieldPair: not done. Figma refuses a component property on a nested instance's sublayer, so a nested FieldPair would lose hex, opacity and actions. The joined member already draws FieldPair's span: 208 = field 160 + gap 8 + actions 40, as the code in a rail. 216 is fxr's section inset (kol-ds-ui's px-4 gives 208).
9. RailSwitcher foot row: frame 3064:14553 y 324 to 316 (constraint bottom); glyph at y 867 in a 900 instance, as the code (867).
10. IconLoader `1234:22012` size 32 (3144:52261, 3144:52263) and size 8 (2642:1604, 2642:1610): glyph instance bound to `glyph`, so ButtonSplit's 32 icon swaps by property.
11. No property changed, so no `figma/*.figma.js` edit; `figma connect parse` exit 0, `pnpm validate` all 40 gates clean.

12. LabeledControlSection `1417:14004` rail head end Button (item 2, his ruling): built into the section's head after the `end` slot on both rail members (3172:10041 open, 3172:10047 closed), shown by the new boolean `endButton` (default on; the code renders it only when `end` is passed). Button md iconOnly default, 24x24 bound to ctl/24 at 208,9, transparent (tone mode ghost, as the code's rgba 0), radius 4, plus glyph 16 at 212,13 in surface/on-primary #ffffff, as the code (24 at 208,9, glyph 16 at 212,13, rgb 255; one end Button in the code). The Button is exposed so its glyph swaps. `figma/LabeledControlSection.figma.js` maps `endButton`; parse exit 0, validate 40 clean, audit of the set 0 errors.

Audit of the 8 touched sets: 0 errors, 9 text-unstyled warnings (TreeRow labels bind the font family, standing).

## ✅ RESOLUTION — 2026-12-06

Published by him 2026-12-06. Built in the library under `kolbox dark` (see Addressed): icon tones on RailSwitcher, ButtonSplit and Input; TreeRow tree+active; MenuTrigger's 12 chevron; Dropdown sm hugs; RailSwitcher's foot row; IconLoader 32 and 8 bound to `glyph`; LabeledControlSection's rail head carries its end Button (`endButton`, white glyph). Left at kol-fxr as its own overrides: the lit RailSwitcher row's blue, Dropdown sm with no fill at rest, MenuTrigger 73.3 for "100%", TreeRow 24, ColorInputRow's 216 (the library draws 208 without a nested FieldPair).
