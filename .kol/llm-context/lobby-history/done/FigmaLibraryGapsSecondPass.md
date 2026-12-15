# FigmaLibraryGapsSecondPass — what FigmaLibraryGapsFxrScreens left: the published library read against the code again

**Staged:** 2026-12-06, from kol-fxr (plan 96 3.1b)
**Change:** one more library pass in Figma, two `figma/` files, then one publish (his click).

## The problem

After the publish, fxr drew "Editor, frame selected" (`317:4374` in fxr--kol) from live published parts only. Its checker still finds 86 parts missing or out of place and 28 over 2 px off. A read of the published library against the 37 gaps and the three catch-up items: 26 landed, 8 landed differently, 6 not done. Some library causes were never in the first ticket. The full read, with every number, is `_assets/FigmaLibraryGapsSecondPass/landing.md` (§4 is the list). The bills and the checker output are beside it.

What is left, in short (each line in §4 has the code's numbers and the library's):
- **Not done:** Button `tone` (ghost, primary, outline) and `iconSize=12`; ButtonSplit `tone` (ghost) and the 32 icon; TabsRow chip at xs.
- **Landed differently:** TreeRow tree row 32 against the code's 24, with the lead at +8/+28 against +6/+20, and no `depth`; LayerRow nests TreeRow without `tree` or `active`, and its eye and lock are visible frames, not IconToggle 2xs hidden until hover; Tag tertiary 22 high with 16 padding and mono, against 24, 8 and the field fill; Button tab xs's label and icons not bound.
- **Not in the first ticket:** LabeledControlSection's kolbox head (40, body inset 16, end 8 in, fold chevron at the left and hidden until hover), which pushes the whole right rail; RailHeader sm's title is TEXT, where the code's is a ghost ButtonSplit, and its actions sit 8 off; ColorInputRow has no actions slot; EditorShell's toolbar sits 12 above the canvas bottom, the code's 20; Dropdown sm's caret 9 in against 4; Avatar's glyph #f6f6f6 at 12 against white at 14.
- **`figma/` files missing:** MenuTrigger (`2909:7875`) and RailSwitcher (`3064:14525`) exist and are published, but have no `figma/*.figma.js`, so a code-to-Figma map can't find them.

## Definition of done

- [ ] Every item of `landing.md` §4 matches the code's numbers in the library under `kolbox dark`, each proven against the bill.
- [ ] `figma/MenuTrigger.figma.js` and `figma/RailSwitcher.figma.js` exist with their headers.
- [ ] Published once.

## 🟠 Addressed — 2026-12-06

Measured in kol-ds-ui's code under `data-theme-variant="kolbox"` dark, built in the library under `kolbox dark`. Not published: that is his click.

1. Button `8:32`: `tone` ghost, primary, outline at rest, xs to lg, label, iconOnly and narrow (36 members). In the kolbox probe against the code: primary lg narrow "Export" 53x32 (52.5x32), outline lg narrow "Share" 49x32 (48.6x32), outline lg "Share" 57x32 (56.6x32), primary lg "Export" 61x32 (60.5x32); ghost no fill, oq/64 ink. The 24 label members' label, iconLeft, iconRight and chevron properties are bound (the clones had lost them).
2. Button `iconSize=12`: no property (law 7, a size is a mode). The nested IconLoader's `kol-components-atoms` mode 12 gives a 12 glyph at 6,6 in 24, as the code.
3. Button tab xs `3129:2269`, `3129:2285`, `3129:2301`: label, icons and chevron bound.
4. ButtonSplit `1632:8621`: `ghost` true/false (3157:60817, 3157:60839, 3157:60861); sm 92.2 in code, halves transparent, ink oq/64. Its old `variant` tool/action list is now `action` true/false (law 7).
5. ButtonSplit icon 32: already possible, IconLoader `size=32` gives 32x32 at 0,0 in 49x32, as the code. No change.
6. TabsRow `9:123` chip xs: code xs, sm and default are the same under kolbox (24 chips, gap 4, row 32). The empty trailing slot that added 100 is hidden in the chip members (row 34 and 26). No xs property (law 7).
7. TreeRow 24 row and lead +6/+20: not done. kol-ds-ui's TreeRowList draws 32 with the lead at +8/+28, as the library; 24 and +6/+20 are fxr's own `h-6!` override.
8. TreeRow `depth`: not done. A padding override, 24 a level, as the code; a property would be a spacing property (law 7).
9. LayerRow `3131:11509`: `active` follows `selected`. Eye and lock stay visible 20 boxes with a 12 glyph, as kol-ds-ui's LayerRow; IconToggle 2xs hidden until hover is fxr's LayersList.
10. LabeledControlSection `1417:14004`: `rail` true/false, members 3157:70193 (open) and 3157:70208 (no rows, 41 high): 1px rail/line rule on top, head 40, pl 16, pr 8, title 11/16 Medium in surface/on-primary, body inset 16, gap 8, pb 16, section gap 4. No chevron: kol-ds-ui's rail section has none, the left fold chevron is fxr's.
11. RailHeader sm `3130:34784`: `title node` slot holds the title (ButtonSplit goes in it), actions at y 8, title row at 13, pr 8, 240x64.
12. ColorInputRow `3097:11114` joined: `actions` slot plus `showActions`; at 208 wide the field is 160, the actions 40 at x 168, two ghost Buttons 16x16 eight apart (eye-on, minus).
13. EditorShell toolbar 12: not done. kol-ds-ui's EditorShell pads the toolbar by 12 (`pb-3`), as the library; 20 is fxr's.
14. Dropdown sm `9:21`: caret inset 12 to 4 (`spacing/1`), padding 12 / 4, gap 4, as the code.
15. Avatar `20:48` icon=true: ink fg/emphasis (white) on all 10 members; xs glyph 14 at 3,3 in 20.
16. Tag `9:140`: `row` true/false; row=true tertiary sm `3157:71193` 24 high, padding 0 8, radius 6, ui/field, Inter 11/16 in surface/on-primary. Inter at 450 is drawn Regular (Figma has no 450 style).
17. `figma/MenuTrigger.figma.js` (2909:7875) and `figma/RailSwitcher.figma.js` (3064:14525) written; Button, ButtonSplit, ColorInputRow, RailHeader, LabeledControlSection and Tag map the new properties. `figma connect parse` exit 0, `pnpm validate` all 40 gates clean.
18. MenuHead: fxr side, no library change.

Audit of the 9 touched sets after fixes: 0 errors; invalid assets 0 unused, 0 corrupt over 286 components on Atoms, Molecules and Organisms.

## ✅ RESOLUTION — 2026-12-06

Published by him 2026-12-06. Every §4 item handled in the library under `kolbox dark` (see Addressed above); `figma/MenuTrigger.figma.js` and `figma/RailSwitcher.figma.js` written; parse and validate clean. Left at kol-fxr as its own overrides: TreeRow's 24 row and +6/+20 lead with `depth`, LayerRow's eye and lock as hover IconToggles, EditorShell's toolbar at 20.

