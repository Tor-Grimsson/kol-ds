# Plan — Figma follows the move

**Raised:** 2026-12-05, him: "what about figma sync?", after the brand side left, foundry retired, the apps joined and identity moved (plan-2026-12-05-brand-side-leaves-foundry-retires, CLOSED).
**Status:** CLOSED 2026-12-05
**Shape:** W › phase › list.
**Laws carried:** code first, Figma copies code and never chooses (LAW 21); measured from the live code, never drawn by eye; nothing is deleted, Figma to `_trash` with the `_` prefix; one Figma worker at a time; the library is `❖ kol-ds-ui--library` (`n48kE2bJtrFjl7wxst30xH`); publishing the library is his.
**How a phase closes:** measurable acceptance line first, gates green, then the library audit and a read back of the layer tree; a picture only where he asked to see one.

## Where Figma stands, 2026-12-05

- Done today: the brand side is out (22 masters to `_trash` in three dated sections; no foundry masters existed), the Iconset followed the Editor set's `kolbox` fold, `float/*` is `app/*`.
- Not done: everything the code shipped after that. kol-theme 0.252.1 to 0.256.0, kol-component 0.405.1 to 0.409.0, kol-icons 0.79.0 and 0.80.0. The lists below are from the changelogs; W1 measures them, it does not trust them.

## W1 — Measure first

### 1.1 — The gap, as a list

- Cause: the last parity read is from before today's releases, so nobody knows the gap as a number.
- Run the parity reads the playbook already has: icons code against Iconset, kol-color and kol-design-tokens against the variable collections in all four modes, exported parts against masters.
- Output one file, `_local/tmp/NNN-figma-follows/gap.json`: per kind, what is in code and not in Figma, what is in Figma and not in code, what differs in value.
- Acceptance: the file exists and every later phase's count is read from it, not from this plan.
- **Measured:** `_local/retired/412-figma-work/148-figma-follows/gap.json` written; Editor 197 = 197, Interface 484 against 486, Signal 178 against 120, External 69 = 69; 841 variables compared; 39 audit errors standing.

## W2 — Code that shipped today

### 2.1 — Icons

- Expected from the changelogs: `edit-object`, `flow-free`, `flow-vertical`, `flow-horizontal`, `flow-grid`, `resize-to-fit`, `gap-between`, `padding-horizontal`, `padding-vertical`, `padding-individual` new in Editor, design; `letter-a`, `collapse-all` and `collapse-layers` redrawn; `resize-to-fit` no longer an alias of `contract-cross`.
- Each cell is built from the SVG file, not redrawn.
- Acceptance: code-not-Figma is 0 and Figma-not-code is 0 for the Editor set; each redrawn cell's vector matches its SVG path data.

### 2.2 — Variables

- Expected: `palette/brown`, `palette/magenta`, `palette/light-gray` and the two inks (same value in every mode); `avatar/ring`; `menu/row-gap`; `menu/trigger-chevron` and its stretch; the color row's opacity font.
- Values are read from Chrome's computed kol-theme 0.256.0 in all four modes, as the 483 value diff was.
- Acceptance: 0 values differ between Figma and Chrome across every mode; every new variable carries its CSS name as code syntax.

### 2.3 — Parts

- Expected: new master `InputMode`; `OriginPicker` gets `flow`; `ButtonSplit` gets `size=sm`; Avatar's ring binds `avatar/ring`; the Home trigger's chevron at 5 by 3.5.
- Props that draw nothing get no variant: `tooltipPlacement`, `iconComponent`, the `mark` slots (a slot is an instance swap on `RailSwitcher`, `PortalFooter` and the app card, not a new variant).
- Each is measured in the showcase at 2x and built to the pixel.
- Acceptance: every measured box matches the code within 0.5 px; audit errors on Atoms, Molecules and Organisms do not rise above 31.
- **Measured:** Editor already equal; Interface file and folder solid built (3057:37428, 3057:37440), Signal 120 = code; 869 variables, 0 value diffs; the W2.3 parts were already built. Mark slots: ContentCardRecord 3063:9376, RailSwitcher 3064:14525, PortalFooter 3064:14560; MenuRow 273:323 icon true/false, 81 variants, 0 overlaps.

## W3 — What left the code and is still drawn

### 3.1 — Sets and screens of retired apps

- Cause: the library was drawn when the hubs and tools were nine apps and the brand side was here.
- Anything that shows a retired app as its own thing (a Sets tile, a screen, a cover line) either becomes its page under `layouts` or `tools`, or goes to `_trash`. The Styleguide and Type specimen tiles are already out; the Specimen masters stay, they are the showcase's.
- Acceptance: 0 frames or tiles named after `site-hub`, `studio-hub`, `media-hub`, `note-hub`, `rails`, `markdown`, `search`, `growth`, `catalog` as apps, or after a brand app, outside `_trash`.

### 3.2 — Parts kept only because a staying part used them

- `ThemeTile`, `DocumentFiles`, `DocumentMarkdown`, `DocumentIndex` stayed on 2026-12-05 for that reason. The code now has `ThemeTile` as a showcase copy and the three Document parts in kol-framework.
- Each is checked against where its code lives now and filed on the page of that tier.
- Acceptance: each of the four sits on the page matching its code's package, with 0 broken instances.
- **Measured:** 0 retired-app names outside `_trash`; ThemeTile on Atoms (3 live users in ReadingSettings), DocumentIndex on Organisms; DocumentFiles and DocumentMarkdown stay on Organisms with 0 users until kol-branding rebuilds them; 0 unlinked.

## W4 — Brand and identity in Figma

### 4.1 — Where the brand side's Figma lives

- The code's answer is kol-branding. Figma has no kol-branding file, so today the 22 brand masters sit in this library's `_trash` and the Identity page is still a live page here.
- Proposed: a kol-branding Figma file takes the Identity page and the 22 masters, built as a library that uses this one. Until it exists the Identity page stays here, the same way the identity set stays in kol-icons until 2027-01-04.
- Ruled 2026-12-05 by his go on every part: the file is made now, from this session.
- Acceptance once ruled: this library holds 0 identity marks and 0 brand masters outside `_trash`; the new file's instances of this library's parts are 0 detached.
- **Measured:** `❖ kol-branding--library` `W35cKwRtFeOSFgEYciaJCc` made; 99 of 99 identity marks from the SVGs (section 2:106). Nodes cannot cross files, so the brand masters were rebuilt from the code (next line); the old ones stay in `_trash` (3026:29736, 3026:30821). 12 identity instances here wait on `_local/retired/412-figma-work/148-figma-follows/swap-identity.js`.
- **Measured:** kol-branding rebuilt from today's code at 2x: 17 molecules on Molecules 2:87 and 7 of 7 organisms on Organisms 2:88 (DocumentLibrary 28:1884, DocumentView 28:2661, SlideRenderer 19:237, SlideInspector 26:3147, DeckFile 23:1417, DeckSettings 23:1800, DeckEditor/present 21:106); boxes equal the code but for named library misses (TableRow 0.5, Button widths up to 0.8, ViewToggle 2 cells for 3); DocumentFiles and DocumentMarkdown in `_trash` 3077:1206 here; no Sets tile (MoodTile and AssetCard not yet in kol-branding).
- **Measured:** after his publish of both libraries, `swap-identity.js` ran in kol-ds-ui: 12 of 12 instances now remote kol-branding marks, sizes equal (NavRail 277:527, HubHome 1505:6928, TakeoverMenu 433:11643, PortalFooter 3064:14560, WebsiteNavbar 433:11574); PortalFooter's `mark` default followed the swap to the remote favicon by itself. 0 instances of any of the Identity page's 84 masters outside it and `_trash`. Identity section to `_trash` as `_identity-2026-12-05` (38:102), its 84 masters `_`-prefixed; the empty Identity page 1232:89 was removed by him the same day. Audit whole file: 38 standing errors (Atoms 7, Molecules 26, Organisms 5), `_trash` 224 as before, 0 unlinked, 0 invalid assets. He published kol-ds-ui again the same day: it carries the five masters above and takes the 84 local marks out of the library.

## W5 — Out

### 5.1 — Audit, publish, records

- Whole file audit; the playbook gets its entries; the phase log gets its row.
- Publishing the library is his: the plan ends by telling him it is ready, with the count of changed components.
- Acceptance: audit errors 0 new against the 31 standing; the playbook and phase log name every node id built.
- **Measured:** kol-branding whole file 0 errors, 0 unlinked, 0 invalid assets, 0 fake nestings on Organisms; library whole file Atoms 7, Molecules 26, Organisms 5 (the 38 standing, none new), 0 unlinked; playbook entries and `docs/operations/09-phase-log/2026-12-05-figma-follows-the-move.md` written.

## Leftovers closed

- **Measured:** Button ghost is mode `ghost` (165:4) of `kol-components-molecules`; 9 Buttons in kol-branding DeckFile 23:1417 and DeckSettings 23:1800 set to it, fills transparent, widths unchanged. `italic-a` is an alias of `italic` in kol-icons `aliases.json`; no glyph exists, the build keeps `italic`.
- **Measured:** kol-branding Molecules section Assets 35:561: MoodTile 35:544 (344 by 278) and AssetCard 35:552 (344 by 328); CardLogo 36:387 (344 by 344) on Specimens. Code bug seen: `.kol-mood-tile-frame img` cover is not applied live, the image renders 229.39 high in a 258 frame; Figma copies that.
- **Measured:** pages `Collection` 36:414 and `Sets` 36:415; Styleguide tile 36:479 holds ColorRamp, ColorAnatomy, BlockSwatch, BlockType, ProsePreview, CardLogo, MoodTile, AssetCard. TypeSample and TypeSpecCard have no code today and are not drawn.
- **Measured:** TableRow 49:277 41 to 40.5 (compact 33 to 32.5), the brand Table 92 to 91 after publish. ViewToggle 21:65 gets `third`: 64 to 94 shown, the code's 3 options. ColorInputRow becomes a set with `joined=false` (26 high, the code's default row); the brand Colour control 52 to 54, so SlideInspector text 1022 to 1024 and rule 592 to 594 after publish and the swap below. Left: text 1024 against 1026, the Dropdown root `inline-block align-middle` renders 27 for a 26 control (code side); Button widths up to 0.8, Figma rounds auto-width text up to the whole pixel (SVG 21.6 to 22).
- **Measured:** 0 of the 10 menu variables in `a4-menu-vars.md` has a kol-theme property (`label-pad` is a shorthand, `kbd-border-w` is a width where `menu/kbd-border` is a colour, `trigger-chevron` is 16/3 not the row chevron); all 10 untouched.
- After he republishes kol-ds-ui (3 changed: TableRow, ColorInputRow, ViewToggle), in kol-branding SlideInspector 26:3147: the two Alignment ViewToggles in type=text set `third` true with align-horizontal-right and align-vertical-bottom; the ColorInputRow in type=text and type=rule set `joined=false`. TableRow updates by itself.
- **Measured (after his republish of both):** kol-branding's kol-ds-ui instances swapped to the published versions (14 sets plus ColorInputRow; Organisms 172 swaps, Molecules 7, text overrides kept). SlideInspector 26:3147: both Alignment ViewToggles `third` on with align-horizontal-right and align-vertical-bottom (64 to 94), both ColorInputRows `joined=false` (26 high); the brand Table 92 to 91 by itself (rows 40.5, 50.5).
- **Measured:** live at 2x on kol-component 0.411.0: SlideInspector text code 1024, Figma 1024; image code 566, Figma 568; rule code 594, Figma 594. Left: image 568 against 566, and Case in text 28 against 26 (hidden there by the 34 high Style column): the library ButtonGroup `layout=joined, variant=default, size=sm` 21:174 is now 28 high (its 1px stroke counts in layout around a 26 slot), where the code pins `.kol-seg` to 26 border-box and `tone="sunken"` drops the border; the library ButtonGroup has no tone.
- **Measured:** MoodTile live on kol-styleguide 0.33.2: the img is 344 by 258 in the 344 by 258 frame, `height 258px`, `object-fit cover`, `position absolute`, inset 0 (the `!h-full` wins). Master MoodTile 35:544 Image 35:546 344 by 229.39 to 344 by 258, constraints stretch both ways; the Styleguide tile 36:479 instance 36:610 follows (258).
- **Audit:** kol-branding whole file 0 errors (with its master pages Identity, Molecules, Organisms), 0 unlinked; kol-ds-ui whole file Atoms 7, Molecules 27, Organisms 3, `_trash` 229, 0 unlinked of 6757: Molecules one and `_trash` two above the last run, with no write to kol-ds-ui in this pass.
- **Measured:** library ButtonGroup 21:174 joined variants now equal the code (`.kol-seg` border-box, 22/26/32/40, default and `tone="sunken"` border 0): outer stroke off on `variant=default`, height bound to ctl/xs to lg; default 24/28/34/41 to 22/26/32/40, iconOnly sm 24 to 26, filled and tonal lg 39 to 40. RailTabs 1486:13698 18 to 26 and PageControls 918:24842 and 918:24878 2 lower, each equal to the code. After he republishes kol-ds-ui (ButtonGroup), in kol-branding SlideInspector 26:3147: accept the update, then on the two joined sm ButtonGroups (Case in type=text, Fit in type=image) clear the 28 height override (set height 26, width kept); image 568 to 566, text stays 1024.
- **Measured (after his republish, ButtonGroup):** kol-branding on the published kol-ds-ui: ButtonGroup 44:3572 to 51:1905 on 14 instances in SlideInspector 26:3147, icons `folder` (2) and `file` (1) in DeckFile 23:1417 and the image Source field, text overrides kept. The two joined sm ButtonGroups (Case in type=text, Fit in type=image) came out 26 high by themselves, height bound to ctl/sm, outer stroke gone, widths 140 and 288 kept. SlideInspector text 1024, rule 594, image 566: equal to the code, all three. No other master holds a ButtonGroup, RailTabs or PageControls, and no SlideInspector instance exists, so no other box moved. The library--util Header and Footer had a pending update too: 32 on Molecules and 26 on Identity accepted, sizes and text kept.
- **Audit:** kol-branding whole file (master pages 2:85, 2:87, 2:88 added to the list) 0 errors, 666 instances, 0 unlinked, 0 unused properties, 0 corrupt names, 0 fake nestings on Organisms; warnings section-style 4 (stroke), doc-frame-gap 2.

Nothing differs between Figma and code now except Button widths under 1 px (Figma rounds text width to whole pixels) and the ten menu variables with no code name.
- **Published:** he published kol-ds-ui (the ButtonGroup fix) and then kol-branding (11 changed parts) on 2026-12-05. Nothing waits on him.
