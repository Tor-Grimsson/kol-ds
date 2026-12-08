# FigmaLibraryGapsAllScreens — every library gap left on fxr's nine screens, in one pass

**Staged:** 2026-12-06, from kol-fxr (plan 96 3.1c to 3.3)
**Change:** one library pass in Figma, then one publish (his click). It replaces another round of single tickets: his word, *"why dont you run those and collect other issues in the same ticket?"*

## The problem

fxr drew nine screens in fxr--kol from the code's parts lists, on the library published after FigmaLibraryGapsThirdPass. The screens are the editor with a frame selected, the editor with Export open, Home and its menu, search, All folders and Trash, Deck and Type. Every instance is live and published, and the audit is clean. A checker compares each screen with the code part by part. Of its 597 lines, 386 trace to the library, in 31 items, one per set: `_assets/FigmaLibraryGapsAllScreens/ticket-all-screens.md` §1. Each item gives the node id, what the code draws (screen and box) and what the library has. The rest are fxr's own drawing (8 fixes), parts pushed by another miss, or checker mistakes, which fxr fixes itself.

The checker (`check.mjs`), the code's parts lists (`bill-*.json`), the Figma readbacks (`readback-*.json`), the checker's output (`check-*.json`), the line-by-line causes (`classified.json`) and the screen pictures are all beside it.

Three items are marked uncertain in §1: Type's tabs (TabsDocument, maybe `shrink=true` already covers it), the Export panel's first row (PanelShellHeader) and the Deck dock's 2.5 offset. Check those three first.

## Definition of done

- [x] Every item in §1 matches the code's numbers in the library under `kolbox dark`, proven against the bill's numbers in the library file.
- [x] Published once. Close only when every item is "landed as asked". An item that lands differently stays open, named.

## Addressed

Kolbox-ui agent, 2026-12-06. Detail per item: `_local/tmp/160-allscreens/landed.md`. Not published.

- Landed as asked: 1 ButtonSplit, 5 MenuTrigger, 8 LabeledControl (also fixes 7 and 11), 9 Button, 10 Dropdown, 15 AccountMenu, 18 Input, 19 OptionRow leading slot, 21 TabsRow, 22 RailSwitcher, 23 MediaTile.
- Differs, code wins (fxr copy, className or prop): 2, 3, 6, 12, 16, 17, 20, 27, 28, 29, 30, Deck dock 2.5.
- 4 TreeRow: leading=true members, pl 28, absolute leading slot at x 4 holding an IconToggle sm (26).
- 13 MenuHead: top pad bound to menu/head-pt (8 default, 16 kolbox), label line menu/row-lh 16 in kolbox.
- 14 MenuList and PopoverPanel: Menu's panel already binds menu/pad (8 in kolbox); fxr's 4 is a screen outside kolbox mode.
- 19 OptionRow: children slot (a Tag as the label) behind showChildren, beside the leading slot.
- 24 Textarea: empty=true members show the placeholder property in textarea/placeholder ink (white 50 %, as the code).
- 25 ButtonGroup: variant=track member, pad 2, gap 1, three equal 54 cells (px 12) in a 168 track under kolbox dark, last cell at the disabled opacity.
- 26 OriginPicker: kol-origin-picker collection, modes sm and xs (22, pad 2, radius 2, cells 6, dot 4).
- _Knob: un-retired as KnobPanel (the code's Knob variant="panel") on Molecules, Inputs section.
- MediaTile: variant default/pick is now pick=false/true.

## ✅ RESOLUTION — 2026-12-06

Every library item landed as the code draws it under kolbox dark, and he published the library. TreeRow's new variant is `hasLeading` (it clashed with the `leading` slot). The items where fxr's own copy, className or prop draws otherwise stay fxr's: 2, 3, 6, 12, 16, 17, 20, 27, 28, 29, 30 and the Deck dock's offset (fxr's ToolRail, end gap 4 in code).

**Remainder at kol-fxr:** fix its own drawing for those items; the library is right.
