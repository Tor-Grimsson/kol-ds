# FigmaLibraryGapsFinalPass — what the library still draws otherwise than the code on fxr's nine screens

**Staged:** 2026-12-06, from kol-fxr (plan 96, the last pass)
**Change:** one library pass in Figma, then one publish (his click).

## The problem

fxr redrew all nine screens in fxr--kol (`uaSKxmR49yOgWg9c3fTwpi`) on the library published after FigmaLibraryGapsAllScreens. Every screen's checker now reads wrong set 0, retired 0, icons 0; editor-frame, editor-export and Trash read 0 throughout. Every line still left on Home, Main menu, Search, All folders, Deck and Type is one of the seventeen below. Numbers are under `kolbox dark`, screen coordinates from the bills in `_assets/FigmaLibraryGapsFinalPass/` (`bill-<screen>.json`; the checker's lines in `check-<screen>.json`).

1. Button `state=disabled` is a fixed 0.5 opacity. Under kolbox the code draws it at 0.4 (`--kol-btn-disabled-opacity: 0.4`, kol-components-atoms.css:1979; default `--kol-opacity-disabled` 0.5). Seen: Home, Main menu, Search, All folders, Trash back/forward (260,12.5 and 284,12.5). The Home screens carry a 0.4 instance override (the checker's hand-opacity lines); Type keeps the library's 0.5.
2. MenuRow `icon=false` keeps its `lead` frame visible (24x100, empty), so the label sits 32 right of the code's (code: no lead, label at the row's padding). fxr hides it per instance on the Settings… row.
3. MenuRow `kbd` is a boolean wired to nothing: the Kbd layer has no property reference, so `kbd=true` draws no key (code: `⌘,` at the row's right, kol-kbd-md, ink oq/64). Seen on Main menu and All folders, the Settings… row.
4. MenuRow's lead glyph ink is bound to oq/96 (#f6f6f6); the code draws `.kol-menu-icon` in the row's ink, white (kol-color/menu/row-ink). Seen on all eight menu items on Main menu and All folders.
5. Dropdown xs (kolbox) draws no border: its Button's stroke is tone/border at 0 weight. The code's `.kol-dd` field under kolbox has a 1px #444 border and radius 4. Seen on All folders' sort Dropdown at 1254.4,81.
6. OptionRow's `hint` text is JetBrains Mono 12; under kolbox the code sets it in the UI face, Inter 11/16 at 450, ink fg-72. Seen on Search's three filter rows.
7. ButtonGroup has no kolbox variant, and its pressed Button keeps the glyph at fg-72 #b2b2b2; the code's active segment (`ButtonGroup variant="kolbox"`) draws the glyph white. Seen on Deck's Background group, paint-bucket at 1242.3,295.
8. Dropdown sm is padded 12 and 4 with its chevron at oq/96 #f6f6f6; the code's kolbox Dropdown is padded 9 (the screen carries that override) with the chevron at fg-72 #b2b2b2, after a 12 colour swatch the Figma Dropdown has no slot for. Seen on Deck's Background colour Dropdown, chevron at 1403,329.
9. Button `tone=ghost` draws its iconRight glyph at fg-72 #b2b2b2; the code draws a ghost Button's trailing icon in the label's ink, white (tone=default already does). Seen on Deck's New slide button, chevron at 180.3,86.
10. TabsDocumentTab always draws a file glyph before its label and has no property to drop it; the code's kolbox document tabs show the label alone, centred, with the close button right after the label (Type's active tab: close at 945.8,2); Figma's close sits after a left-aligned label (781.5). Seen on Type's Font and hello tabs.
11. RailHeader's subtitle is a text property with no leading slot; the code puts a 14 `check` glyph at fg-72 before "Saved just now". Seen on Type at 65,41.
12. OriginPicker has no size property: it draws 26; the code's `size="xs"` is 22. Seen on Type's bottom info bar at 770,796.5.
13. ButtonGroup has no disabled state, so a disabled group is drawn as three disabled Buttons at 0.4; the code dims the whole group to 0.4 over its own disabled buttons, 0.16 in all. Seen on Type's Stroke corners group at 1285,716.
14. EditorShell's canvasFooter is a slot property, so it can't be switched off; the code renders no canvas footer (`canvasFooter=false`). In Figma the slot is left empty at 0 high. Seen on Type.
15. TreeRow xs draws its leading slot absolute at 1px above the row (y -1), so its IconToggle sits 3px high; the code centres it (row 133, toggle 135). The position can't be overridden in an instance. Seen on Type's Versions row at 1212,132.
16. A pressed Button (not in a group) keeps its glyph at #b2b2b2; the code lights it to white. Seen on Type's Transformations lock at 1233,359.
17. ButtonSplit sm's chevron segment is 22 wide and can't be resized in an instance; the code's is 24 (Type's project title, chevron at 129.4,12,24,24).

Not a library item, for the record: Not KOL, the font: Figma's Inter has only wght and slnt, no optical size, while the browser sets Inter 13px at opsz auto, so a 13px label is about 4% wider in Figma (Deck's project title "Untitled 1": code 57.4, Figma 60, which moves the ButtonSplit, its two Buttons and the chevron 2.6 right: four box misses). It can't be fixed in the file.

## Definition of done

- [ ] Each of the seventeen matches the code's numbers in the library under `kolbox dark`, proven against the bill.
- [ ] Published once.

## Resolution (kol-ds-ui, 2026-12-06): built, waiting on his publish

Measured under `kolbox dark` against fxr's live screens (5165) and kol-theme.

1. Already met: all 16 disabled Button members bind `button/disabled-opacity` (0.4 under kolbox). Type's 0.5 is its instances missing the kolbox mode.
2. Done: MenuRow `lead` hidden on the 13 default icon=false rows; label at 8.
3. Done: Kbd wired to `kbd` on all 37 icon=false rows (⌘, at 185, Inter 11/16, #b2b2b2).
4. Done: new `menu/icon-ink` (kolbox = menu/row-ink, white) on the lead glyphs.
5. Done: new `dropdown/field-line` (kolbox = ui/line #444) on xs and sm outlined fields, radius 4, xs hugs, 24 high, pad 7/3.
6. Done: OptionRow hint binds new `option-row/hint-font, -style, -size, -lh, -ink` (kolbox Inter 11/16, fg-72).
7. Done: ButtonGroup track Tab cells show the icon (`icon`, 16), glyph follows the label ink (active white, rest #b2b2b2), padding 12.
8. Part: sm outlined pad 8 inside the line, gap 8, label at 9, chevron oq/64 #b2b2b2 on every Dropdown. Not done: the colour swatch. The code's swatch rides in the field's label node; the Figma Dropdown is a Button instance, which takes no new layer, so a leading slot means rebuilding the field as its own frame. His call.
9. No change: a ghost Button's glyph is already the label's ink (oq-64). Deck's white comes from fxr's own `--kol-btn-ghost-fg` override, which fxr applies to the glyph too.
10. Done: TabsDocumentTab boolean `icon` (on by default) on the file glyph; members centre their content.
11. Done: RailHeader `subtitleIcon` (off by default) shows a 14 `check` at oq/64, 4 before the subtitle (sm member).
12. Already met: OriginPicker binds `origin/*` in `kol-origin-picker`, modes sm 26 and xs 22. Set the xs mode on the instance.
13. Done: Tab has `disabled` true/false (0.4); ButtonGroup track sample shows a disabled cell. The extra group 0.4 is fxr's `Dim` wrapper, not a KOL prop: fxr sets 0.4 on its instance.
14. Done: EditorShell boolean `showCanvasFooter` on the canvasFooter slot (on by default so other screens keep theirs); Type sets it off.
15. Done: TreeRow xs leading slot at y 0, row height, content centred.
16. Done: new `button/icon-pressed-fg` (kolbox = on-primary) on the pressed iconOnly glyphs.
17. Done: `btn-split/menu-w` is 24 under kolbox (22 elsewhere).

## ✅ RESOLUTION — 2026-12-06

Closed: ❖ library--kol-ds-ui published by him on 2026-12-06 with the sixteen changes above. Item 8's colour swatch is not a build but a decision (rebuild the Dropdown field as its own frame so it takes a swatch slot); it moves to his decisions, not this ticket. Remainder for kol-fxr, all on its own instances: the kolbox mode on Type's disabled Buttons (1), the xs mode on OriginPicker (12), 0.4 on the Dim wrapper of the disabled group (13), `showCanvasFooter` off on Type (14), `subtitleIcon` on in Type's RailHeader (11), `icon` off on Type's document tabs (10).
