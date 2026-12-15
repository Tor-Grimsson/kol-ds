---
title: Library gaps across all nine plan 96 screens
type: ticket
date: 2026-12-06
---

# Library gaps across all nine plan 96 screens

From `check-<screen>.json` for editor-frame, editor-export, home, home-menu, home-search, all-folders, trash, deck and type (the checker now leaves out parts that are invisible at rest). 597 checker lines, each put in one group: library, drawing, follows or checker. Classifier and its line-by-line result: `classified.json` beside this file.

## 1. Library gaps (30 sets)

| # | Set | Node | Code draws | Library has | Lines (screen count) |
|---|---|---|---|---|---|
| 1 | ButtonSplit | 1632:8621 | sm ghost, the RailHeader title. Code: the menu half is a Button with iconLeft chevron-down, a 12 white glyph (editor-frame and editor-export box 126.7,18,12,12; deck and type 135.4,18,12,12). | The menu half is an iconOnly Button with a 16 #b2b2b2 glyph, and iconLeft is false (law 9 wants 12). | editor-frame 3, editor-export 3, deck 3, type 3 |
| 2 | LabeledControlSection | 1417:14004 | The section head end buttons eye-on and circles-grid draw white, 4 apart (box 1380,413 and 1380,498, 24 by 24; editor-frame and editor-export). | The end buttons are #b2b2b2 and sit 4 further right (1384), with no 4 gap. | editor-frame 6, editor-export 6 |
| 3 | LayerRow | 3131:11509 | The trailing slot sits 2 in: the IconToggles at 239 and 259, y 156 and 188; the 16 buttons at 1384 and 1412, y 538 (editor-frame and editor-export). | The trailing slot sits 6 in: the IconToggles at 235 and 255, the buttons at 1392 and 1416. | editor-frame 8, editor-export 8 |
| 4 | TreeRow | 2927:14211 | The lead glyph sits at +20 (box 77,158,16,16 on editor-frame and editor-export). On Type, the Layers row leads with an IconToggle at 1212,135,20,20. | The glyph sits at +26 (83,158) and takes no override; there is no leading slot for an IconToggle. | editor-frame 1, editor-export 1, type 1 |
| 5 | MenuTrigger | 2909:7875 | A nested Button: 8,8,184,32 on the five Home screens and 1208,93,73.3,24 on the editor. Its chevron is a 12 at 85.1,18 drawn white at 80 %. | No nested Button. The chevron sits at 79,18 and is #ffffff at full ink. | editor-frame 1, editor-export 1, home 3, home-menu 2, home-search 3, all-folders 2, trash 3 |
| 6 | ColorInputRow | 3097:11114 | Nests a FieldPair at 1216,534,216,24 (editor-frame and editor-export). | Has no FieldPair inside. | editor-frame 1, editor-export 1 |
| 7 | PanelShellHeader | key 4cc1dd650dd9b6f62d9c72031fceb9138880fc50 | The Export panel's first row (Input) sits at 304,299 (editor-export). | No kind-text slot. The header is 4 short, so the row sits at 304,295. | editor-export 1 |
| 8 | LabeledControl | 22:34 | The stacked row is 44 tall: 304,440,560,44 on editor-export, with a mono label. | 42 tall. | editor-export 1 |
| 9 | Button | 8:32 | Reset is 53.6 wide (296,738, editor-export). Disabled glyphs are at 0.4 (chevron-left and chevron-right at 266 and 290, y 18.5, on the Home screens). The sm iconOnly glyph is 12 (266,18.5,12,12). The More chevron is 12 (1380,18.5 on Home; 180.3,86 and iconRight on Deck). The md primary is 83.2 with a 16 glyph (1260.3,8.5 on all-folders). The 16 by 16 size-4 buttons sit at 1216, 1240 and 1416, y 165 (Type). The glyph ink follows the code: bell #b2b2b2; download and plus #ffffff. | Reset is 56. Disabled is 0.5. The sm iconOnly glyph is 16. The More chevron is 8 and is not iconRight. The md primary is 85 with an 18 glyph. There is no 16 size, so the smallest is 24 to 26. Every glyph is #f6f6f6. | editor-export 2, home 6, home-menu 6, home-search 6, all-folders 7, trash 4, deck 2, type 6 |
| 10 | Dropdown | 9:63 | The xs filters hug their label: Type is 71.9 and Sort is 97.6 at 1172.6 and 1252.4, y 69 (home, home-menu, home-search; trash at 1176.6 and 1256.5). The xs chevron is 12 (843,245 and 843,466 on editor-export). The kolbox zoom is 49.4 at 1382.6,52 (deck and type). | Fixed at 145 wide, so the first filter lands at 1052 and is not found. The xs chevron is 10. The zoom is 57 to 58 at 1375.3,48. | editor-export 2, home 2, home-menu 2, home-search 2, trash 2, deck 1, type 1 |
| 11 | ToggleSwitch | 9:88 | 472,500,36,24 on editor-export. | Carries a labelWidth, so it is not the bare 36 switch. | editor-export 1 |
| 12 | Menu | 1311:11714 | 224 wide, 8,8,224,398, with a head node when closed (home, home-search, trash). | 184 wide by 370, and no closed head. | home 1, home-menu 1, home-search 1, all-folders 1, trash 1 |
| 13 | MenuHead | key 6df0953b1d4189a1d76f8285e14ec6ef16dfa618 | 16,60,208,84 on home-menu and all-folders. | 12,48,216,80. | home-menu 1, all-folders 1 |
| 14 | MenuList and PopoverPanel | 1591:9345 and 1218:114 | Rows at x 16, 208 wide, glyph at 28, list at 8,152,224,246 (home-menu and all-folders). | The panel pads 4 against the code's 8: rows at 12, 216 wide, glyph at 24, list at 12,128. | home-menu 13, all-folders 13 |
| 15 | AccountMenu | 2910:7878 | 12,864,216,24 on all five Home screens. | 20 tall, at 12,866. | home 1, home-menu 1, home-search 1, all-folders 1, trash 1 |
| 16 | Breadcrumb | 2910:7794 | 316,13.5,496.2,22 (home, home-menu, home-search); 1076 wide on trash. | 506 wide, and 1092 on trash. | home 1, home-menu 1, home-search 1, trash 1 |
| 17 | Table | 23:60 | A sort icon at 936.6,126.5,12,12 (936.6,158.5 on all-folders). An IconFrame lead (16) holding a 12 glyph on each of 13 rows: 281,168 down to 281,792 (home, home-menu, home-search). | No sort icon and no IconFrame lead. | home 29, home-menu 29, home-search 29, all-folders 1 |
| 18 | Input | 9:20 | md is 32 tall (12,48,364,32 on home-search), with a 24 leading glyph at 20,52. On Type the value and the placeholder are separate: value 62, placeholder Mixed. | md is 36. The leading glyph is 16 at 16,56. There is only a placeholder, so the value is carried in it. | home-search 2, type 2 |
| 19 | OptionRow | key 565cc816bf41fde4b439e34a754badf2aebb2c22 | A Tag label slot (21,96; 21,136; 21,176). An IconFrame 3xs lead holding a 12 glyph (25,259 and 27,261, five rows). The hint is text ("Filter by resource type") (home-search). | No Tag slot and no IconFrame lead slot; an IconLoader 18 sits there instead. The hint is a boolean with no text. | home-search 21 |
| 20 | SectionText | 197:1153 | fxr's kolbox variant: 240,61,1200,64, a headline node with a Tag and a glyph, the actions on the right (all-folders). | No kolbox variant and no glyph or headline node slot. It is 94 tall, and the actions stack under the headline. | all-folders 2 |
| 21 | TabsRow | 9:123 | The chip xs is 117.6 wide (272,65 on trash). The right rail track hugs at 1204,48,125.9,32 (deck and type). | No xs size, and fixed at 360. The track is 136 wide at y 44. | trash 1, deck 1, type 1 |
| 22 | RailSwitcher | 3064:14525 | Deck shows create rows: tool-text at 15,147 and two more at 15,187 and 15,227. | Fixed at 3 rows, so the third is plus-square and the rest are missing. | deck 3 |
| 23 | MediaTile | 2906:8513 | 85,128,188,105.8 on deck, pick variant, selected. | 92 tall, and the pick variant has no selected state. | deck 1 |
| 24 | Textarea | 21:42 | Empty value with the placeholder "Add presenter notes..." (deck). | No placeholder property, so the value carries the text. | deck 1 |
| 25 | ButtonGroup | 21:174 | Joined kolbox groups: 85 by 24 for two (126.5,72 on type), 78 by 24 for three (1216,652; 1285,684; 1285,716 on type), 208 wide for three (1216,291 on deck). A pressed segment glyph is #ffffff and a rest one #b2b2b2 (grid and list-bullet on Home; grid, rows and cap-* on type). Disabled at 0.4 (join-* x0.16 on type). | icons is fixed at 2 segments of 24 (48 wide). default has 3 slotted segments that are 24 by 26 and do not fill. Neither has a disabled state, default has no sunken state, and every glyph is #f6f6f6. | home 3, home-menu 3, home-search 3, all-folders 1, trash 3, deck 1, type 12 |
| 26 | OriginPicker | 283:1047 | xs is 22: 770,796.5,22,22 (type). | No xs size; the smallest is 26. | type 1 |
| 27 | RailHeader | 3130:34791 | The subtitle leads with a 14 check glyph at 65,41 (type). | The subtitle is text only. | type 2 |
| 28 | TabsDocument | key 5411151809acddf1843f449053905b2d433b805c | The tabs share the bar's width: the tab close is at 945.8,2 and new tab at 1168,2, with 16 glyphs (type). | The tabs hug their labels, so close sits at 386 and new at 426, with 20 glyphs. Check whether shrink=true covers this before ticketing. | type 4 |
| 29 | Rail (right, kolbox) | 54:301 | The children slot starts under a header 88 tall: the first section at 1200,88 on type and 1200,137 on deck. | The header row of AccountMenu, Preview, Export, TabsRow and Dropdown is 105 tall, so the first section is at 105 and 146. | deck 1, type 1 |
| 30 | IconLoader tones | 1234:22012 | The code's ink per glyph: #ffffff on the Home rail nav (13 glyphs at 15,95 to 15,447 on five screens), the menu items (28,156 to 28,315) and the Starred chevron; #b2b2b2 on the search glyph at 16,52 (home-search); #8f8f8f on the Type info box (866,793.5; 864,807.5; 939,793.5). | Every standalone glyph resolves to #f6f6f6. There is no fg-100, oq-70 or oq-56 tone to pick. | home 12, home-menu 17, home-search 12, all-folders 17, trash 11, type 3 |

## 2. Drawing fixes (8)

| # | Fix | Detail | Lines |
|---|---|---|---|
| 1 | RailHeader title ButtonSplit, RailHeader.jsx (src/editor/nav): -ml-1.5 and [&>button]:px-[5px] not set | editor-frame, editor-export, deck, type: code 59,12 (85.7 or 94.4 wide); Figma 65,12 (79 or 87). | editor-frame 2, editor-export 2, deck 2, type 2 |
| 2 | HomeRail.jsx:125 search glyph 24 not applied | Code 16,52,24,24. Figma 16,56,16,16 on home, home-menu, all-folders and trash; on home-search it is 24 but placed at 20,54. | home 1, home-menu 1, home-search 1, all-folders 1, trash 1 |
| 3 | HomeRail.jsx:52 Starred chevron opacity 0.4 not applied | chevron-down at 2,484 is x1 on home-menu, home-search, all-folders and trash (home has it). | home-menu 1, home-search 1, all-folders 1, trash 1 |
| 4 | Account menu list not rebuilt to the code (home-menu and all-folders) | Glyphs are one row off (image at 28,156 shows library … book-open at 28,315 shows home). The dividers are drawn as 15-tall MenuDropdownItems at 272 and 335 where the code has rows. The code's row 28,276, Divider 8,303, row 28,339, Divider 8,366 and item 16,374 are missing. | home-menu 13, all-folders 13 |
| 5 | Deck section end button not drawn | LabeledControlSection end=<node>: the code button is at 1408,146,24,24 with a glyph at 1412,150; Figma has endButton off. | deck 3 |
| 6 | Type: SectionSplit not used (it exists in the library, 472:15120) | Code SectionSplit 1200,88,240,812; Figma put a LabeledControlSection there. | type 2 |
| 7 | Type: Rail footer search Input padding (Rail.jsx, src/editor/nav) | Code 57,868,224,24; Figma 49,876,240,24 (the footer slot has no px-2 pb-2). | type 1 |
| 8 | Type: Stroke letter FieldPair trailing not drawn | Code first Button 1216,897,184,24 plus the trailing part; Figma spans the Button to 216. | type 1 |

## 3. Checker problems (1)

| # | Problem | Lines |
|---|---|---|
| 1 | A slot the bill writes as `<node>` is compared with a Figma boolean that shows it (Menu.head, MenuTrigger.leading, OptionRow.description = true). That is a match, not a miss. | home 1, home-menu 2, home-search 6, all-folders 2, trash 1 |

## 4. Follows (parts pushed out of place)

| Screen | Lines | Pushed by |
|---|---|---|
| editor-export | 3 | PanelShellHeader and LabeledControl 42 (TabsRow, Dropdown, row below 5 to 7 high) |
| home | 2 | Dropdown fixed 145 (its chevrons) |
| home-menu | 4 | Dropdown 145 (chevrons); D4 missing rows (PopoverPanel height); MenuHead (Avatar) |
| home-search | 15 | Input md 36 (every OptionRow and IconFrame 4 low); Dropdown chevrons |
| all-folders | 10 | SectionText 94 tall (actions Dropdown, ButtonGroup, Table 18 low); MenuHead (Avatar); D4 (PopoverPanel) |
| trash | 2 | Dropdown 145 (chevrons) |
| deck | 19 | Rail header 105 and the Template style card that is not KOL (sections below 9 to 19 low; Background and Selection colours not found); the dock centres a row 5 narrower (ToolRailSlots 2.5 left); Dropdown (zoom chevron) |
| type | 94 | D6 SectionSplit and the Rail header (every part of Layers, Transformations, Stroke and Stroke letter 10 to 26 off, including the Dropdown read as an Input and the disabled Input matched to its neighbour); D7 (footer search glyph); ButtonGroup kolbox widths (their glyphs); Dropdown (zoom chevron) |

## 5. Count per screen

| Screen | Lines | Library | Drawing | Follows | Checker |
|---|---|---|---|---|---|
| editor-frame | 22 | 20 | 2 | 0 | 0 |
| editor-export | 32 | 27 | 2 | 3 | 0 |
| home | 62 | 58 | 1 | 2 | 1 |
| home-menu | 97 | 76 | 15 | 4 | 2 |
| home-search | 104 | 81 | 2 | 15 | 6 |
| all-folders | 73 | 46 | 15 | 10 | 2 |
| trash | 32 | 27 | 2 | 2 | 1 |
| deck | 38 | 14 | 5 | 19 | 0 |
| type | 137 | 37 | 6 | 94 | 0 |
| all | 597 | 386 | 50 | 149 | 12 |

Unclassified: 0. editor-frame's causes match plan 96 3.1c (third draw).
