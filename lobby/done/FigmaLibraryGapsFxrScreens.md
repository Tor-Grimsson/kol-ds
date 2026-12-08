# FigmaLibraryGapsFxrScreens — 37 gaps in `❖ library--kol-ds-ui` against the code, from seven fxr screens

**Staged:** 2026-12-06, from kol-fxr (plan 96 2.2)
**Change:** one library pass in Figma, then one publish (his click). No code changes.

## The problem

fxr's Figma screens must be drawn from live, published KOL masters whose properties are the code's props (plan 96). fxr read the parts of seven built screens straight from React (every KOL component, its props, its box, its colour) and checked each against the library under the kolbox mode. 37 things the code draws have no master, a stale or dead master, a missing property, a size more than 2 px off, or a missing icon. The full list, with node ids and the bill's numbers, is `_assets/FigmaLibraryGapsFxrScreens/gaps.md`. The bills and the code-to-set map it came from are beside it.

In short:
- **No live set:** EditorShell, LayerRow, KolboxShell (PanelShell).
- **Stale `figma/` url rows (live set under another id):** TreeRow `2927:14211`, ToolRailSlot `2919:8189`, FieldPair `3060:51320`, Breadcrumb `2910:7794`, PopoverPanel `1218:114`.
- **Missing properties that change the look:** Button `tone` and `iconSize=12`, Button `variant=tab` at xs; ButtonSplit `tone` and `iconSize=32`; ButtonGroup `tone=sunken`; TreeRow `tree`, `depth`, `expanded` (and a 24 high member); Rail `side`; ToolRailSlot `disabled`; Divider `ink=oq`; TabsRow chip `size=xs`.
- **Sizes off under kolbox:** RailHeader sm (240 by 64), ToggleSwitch (36 by 24), Breadcrumb lg (22), MenuHead (84), Tag tertiary (24), SectionText's 64 head.
- **Icons missing from Iconset `29:2`:** `font-01`, `home-01`, `nav-settings`, `paint-drop`, `x`, `rack-h`, `grid-2x2`, `settings-01`.

Tag `tertiary`, Avatar's icon middle and Button lg narrow's label are already in [FigmaAvatarTagButtonCatchUp](FigmaAvatarTagButtonCatchUp.md); fold both into the same pass and publish once.

## Rejected alternative

fxr fixing the library itself, or drawing local copies over the gaps: the library is KOL's, and local copies are the drift plan 96 ends.

## Definition of done

- [ ] Every line of `gaps.md` fixed in the library, each proven against the bill's numbers in the library file.
- [ ] The stale `url=` rows in `figma/` point at the live sets.
- [ ] Published once, together with FigmaAvatarTagButtonCatchUp.

## Build note 2026-12-06 (the `url=` line, by kol-build-agent; the Figma half stays open)

Every node id in `figma/` checked against the library: a row is live when its node sits on a library page with no `_trash` ancestor. Before: 91 of the 296 non-kolbox component rows were dead, not five. Now 225 of 271 rows are live (after the library pass below).
- 16 repointed to their live set: the five named here (TreeRow 2927:14211, ToolRailSlot 2919:8189, FieldPair 3060:51320, Breadcrumb 2910:7794, PopoverPanel 1218:114) and Tooltip 1218:89, ColorInputRow 3097:11114, CommandOverlay 2930:12204, Card 563:19082, ContentCollection 2741:24310, LinkAddRow 1256:4861, MediaTile 2906:8513, RankedList 563:19222, RankedListRow 739:55391, and ButtonFloat and PageHeaderFloat onto Button 8:32 and PageHeader 1007:134240 (float is a theme). The file bodies were not re-read against the new sets' properties.
- 28 files whose `source=` code is no longer in this repo moved to `_local/retired/154-figma-code-gone/`.
- 46 rows have no live set, left as they are: AccountFooter, CalendarDay, CalendarMonth, CalendarTimeline, CalendarWeek, CanvasHint, DataStatus, DocumentCapsule, EmptyState, FlyoutRow, FooterStrip, GlobalActions, Header, IndexRow, InlineAddRow, KeylineGuide, ModalDialog, NavDrawer, NoticeBanner, PanelsRestore, PeriodNav, ProgressDock, RailDisplayControls, RailFloat, RailFlyout, RailTrigger, ReaderBar, ReadingColumn, ReadingContents, ReadingOverview, ReadingPanel, SceneBreadcrumb, SelectionMeasure, SettingsDisclosure, SettingsFieldMap, SettingsGroup, SettingsLights, SettingsPoint, SettingsRamp, SettingsRampHead, StatusStrip, SummaryLine, TaskRow, ToolRail, TopControlsBar, ZoomReadout. Each gets its url when its set is built.
- `figma/icons/`: 369 of 1007 icon rows are on missing, orphaned or `_trash` nodes; not touched here.

## 🟠 Addressed — 2026-12-06 (built in the library; waits on his publish)

Built in `❖ library--kol-ds-ui` by kol-figma-agent, together with FigmaAvatarTagButtonCatchUp, not yet published (his click; 🟢 on publish). Measured under the kolbox modes.

- New: PanelShell `3131:110` with PanelShellHeader `3133:178` (header, body and footer slots), EditorShell `3131:231` (`docked`: 240, 911, 240), LayerRow `3131:11509` (a TreeRow xs, 224 by 24, eye and lock at 12, `selected` the fg-12 fill); RailHeader is a set `3130:34791` (docked md 240 by 48, sm 240 by 64).
- Properties: Button tab xs (24, and 61 by 24 with a label); ButtonGroup `sunken`; TreeRow tree rows 32 with a 12 chevron, depth as left padding (8 plus 24 a level); Rail `docked` 240 with its edge line; ToolRailSlot `disabled` at 0.4; Divider `oq`; SectionText `pageHeader` 1200 by 64.
- Sizes: ToggleSwitch 36 by 24 (track 28 by 16, knob 12); Breadcrumb lg 13 / 22 at 450, gap 16.
- Icons: seven of the eight resolve to cells already in Iconset (`font`, `home`, `drop`, `multiply`, `rows`, `grid-two-by-two`, `gear`); `settings-sliders` added as `3135:877` from the code SVG.
- Two-value lists became toggles (law 7): Breadcrumb `lg`, TreeRow `xs`, ToolRailSlot `action`; the `figma/` files follow.
- Not gaps: MenuHead is 80, the bill's 84 is the Avatar's `mb-1` in fxr's HomeRail. Not built: ButtonSplit's icon-size 32 mode (the icon collection is at Figma's 10-mode limit; an instance rebinds ctl/32) and SectionText's menu slot.

**Follow-up 2026-12-06, after the library pass:** every property each file reads was checked against its live set: 0 reads of a missing property or value left. LayerRow and RailHeader point at their new sets (3131:11509, 3130:34791); `figma/PanelShell.figma.js` (3131:110) and `figma/EditorShell.figma.js` (3131:231) are new. The new toggles are mapped: TreeRow `xs`, `tree`, `expanded`; ToolRailSlot `action` and `disabled`; Breadcrumb `lg`; Divider `oq`; Rail and RailHeader `docked`; ButtonGroup `sunken`; SectionText `pageHeader`; Button `variant` (was `role`). ButtonFloat and PageHeaderFloat moved to `_local/retired/155-figma-float-files/` (float is a theme; Button and PageHeader keep their own files). Avatar's `glyph` is not mapped: the code's Avatar takes no glyph.

## ✅ RESOLUTION — 2026-12-06

The library was published (kol-fxr drew "Editor, frame selected" from the published parts, per FigmaLibraryGapsSecondPass). What landed differently or not at all is carried whole by [FigmaLibraryGapsSecondPass](../inbox/FigmaLibraryGapsSecondPass.md), filed by kol-fxr the same day; nothing is left on this entry.

