# FigmaLibraryAfterFinalPass — four things the published pass left on fxr's screens

**Staged:** 2026-12-06, from kol-fxr (plan 96, after FigmaLibraryGapsFinalPass)
**Change:** one library pass in Figma, then one publish (his click).

## The problem

fxr took the published library and set its own instances (the FinalPass remainder). Seven of nine screens now read 0 on every check; editor-frame, editor-export, Type and Deck read 0 on everything but boxes. Apart from the Inter optical-size width (not KOL, see FinalPass), every box line left is one of these. Numbers under `kolbox dark`, screen coordinates; checker lines in kol-fxr `_local/tmp/050-plan-96/check-<screen>.json`.

1. TreeRow `lead` is now a fixed 36 frame with no auto-layout (the item-15 fix): the type glyph sits at 20 inside it, so on a tree row it lands 6 right of the code (editor Layers, Frame row: code 77,158, Figma 83,158). The code's lead is the 12 chevron, gap 2, the 16 glyph. Seen on editor-frame and editor-export.
2. RailHeader `subtitleIcon` draws its 14 `check` at 69,40; the code's is at 65,41 (4 left, 1 lower). Seen on Type.
3. TabsDocumentTab (`icon=false`) puts the active tab's close at 942.8,1.5; the code's is at 945.8,2. Part of that may be the font; measure the label-to-close gap against kol-tabs-document under kolbox. Seen on Type's "hello" tab.
4. Input `disabled=true` is a fixed 0.5; the code under kolbox draws 0.4, as Button (item 1). fxr bound its instance to `button/disabled-opacity`. Seen on Type's Transformations row at 1265,355.

For the record, not a build: the ink bindings from items 4 and 16 (`menu/icon-ink`, `button/icon-pressed-fg`) sit on the default glyph only, so an instance that swaps its glyph keeps the swapped glyph's own ink. fxr bound them per instance (24 menu glyphs on Main menu and All folders, 5 pressed glyphs on Type and Deck). If the binding should survive a swap, it has to live where the swap doesn't replace it.

## Definition of done

- [ ] Items 1 to 4 match the code's numbers in the library under `kolbox dark`.
- [ ] Published once.

## Resolution (kol-ds-ui, 2026-12-06): built, waiting on his publish

Measured under `kolbox dark` against kol-theme / kol-component and fxr's live screens (5165).

1. Done: TreeRow `lead` on the six tree members is auto-layout again: horizontal, 36 by 16 (width bound `spacing/9`), the 12 chevron, gap 8 (`spacing/2`), the 16 glyph, centred; chevron at 0,2, glyph at 20,0, label at 52 as before. Those are KOL's numbers: TreeRow.jsx puts the toggle at `-left-1` (the chevron lands at 0) and the glyph `right-0` (20). The "chevron at 6, gap 2" on the editor is fxr's own CSS (`src/editor/kolbox.css:553`, `.kol-tree-row-toggle { left: var(--kol-spacing-0-5) }`), so fxr sets it on its instance: lead padding-left 6, gap 2 (now possible, the lead is auto-layout).
2. Done: RailHeader sm `sub` row has no left padding (the code's `-ml-[4px]` cancels its `px-[4px]`) and centres its children, so the 14 `check` sits at the subtitle's x and 1 lower in the 16 line: 16,41 in the header (code 65,41 on Type, header at 49), subtitle text at 34,40.
3. No change, already met: label-to-close is 4 in both (`gap-1` on the tab, itemSpacing 4). Under kolbox dark with the `kol-typography` Inter mode and fxr's 10px, "hello" is 23 wide and the close sits at 39 in the tab, exactly the code's. The 3 left is fxr's instance still on the TG Rot font mode ("hello" 17 wide); the 0.5 high is its instance at 27 high, the code's tab is 28 (fxr's `h-7!`).
4. Done: new `kol-color` variable `input/disabled-opacity` (Light and Dark 50, kolbox 40; kol-theme `--kol-input-disabled-opacity`) bound on all 11 `disabled=true` Input members; reads 0.4 under kolbox dark. Their `trailing` and `affordance` layers also carried a second 0.5 the code does not draw; set back to their enabled twins' 1.

For the record (ink bindings lost on a glyph swap): not done. A swap replaces the whole `glyph` subtree, and the binding lives on its vectors, so no override on MenuRow or Button survives it. The only home that does is the icon masters themselves: one ink variable on every Iconset glyph's vectors, with a mode per context (menu, pressed) set on MenuRow and Button. That is a pass over the whole Iconset and changes every icon in every file, so it is his call; until then fxr keeps binding per instance.

Remainder for kol-fxr, on its own instances: TreeRow lead padding-left 6 and gap 2 (1); the `kol-typography` Inter mode and height 28 on Type's document tabs (3); its instance binding on the disabled Input can move to `input/disabled-opacity` (4).

**Closed 2026-12-06:** published by the user. Checked in the library after publish: RailHeader sm `sub` row padding 0 and centred, `input/disabled-opacity` 50 / 40 (kolbox). Remainder for kol-fxr: its TreeRow instance sets lead padding-left 6 and gap 2; the ink binding lost on a glyph swap is the user's call.
