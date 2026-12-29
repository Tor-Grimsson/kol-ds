---
title: Figma follows
type: log
status: active
created: 2026-12-05
updated: 2026-12-06
description: Figma catches up with the code
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-05-brand-side-leaves|Brand side leaves]]"
---

# Figma follows the move

**Run:** 2026-12-05. **Plan:** `.kol/llm-context/plan-2026-12-05-figma-follows-the-move.md` (W1 to W5). **State:** closed. Both libraries published by him; the identity swap ran after. The library `❖ kol-ds-ui--library` (`n48kE2bJtrFjl7wxst30xH`) was published again by him the same day and carries it.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | Parity read of icons, variables and parts, code against Figma (`_local/trash/412-figma-work/148-figma-follows/gap.json`) | Editor 197 = 197, Interface 484 against 486, Signal 178 against 120, External 69 = 69; 841 variables compared |
| W2 | Interface file and folder solid sets (3057:37428, 3057:37440); Signal's 58 alias cells to `_trash`; five palette variables, `menu/row-gap`, 49 code syntaxes | Signal 120 = code; 869 variables, 0 value diffs |
| W3 | Retired-app names out (Specimen sections, BrandBook frame 1714:54851, seven Modules captions); `files row` out of markdown-page/document | 0 retired-app names outside `_trash`; 0 unlinked |
| A | Mark slots: ContentCardRecord 3063:9376, RailSwitcher 3064:14525 with RailSwitcher/row 3064:14524, PortalFooter 3064:14560; rail/line, card/line, card/cover; MenuRow 273:323 `icon` true/false, 18 instances migrated; three menu code syntaxes | MenuRow 81 variants, 0 overlaps; 10 menu variables with no CSS name listed in `a4-menu-vars.md` |
| W4 | New `❖ kol-branding--library`: Cover, Identity, Brand Molecules and Organisms, `_trash`; 99 identity marks from the SVG files in 13 doc frames; the swap script for the library's 12 identity instances | 99 of 99 marks, sizes equal to the SVGs |
| W4.1 | Brand masters rebuilt from today's code in kol-branding: 17 molecules (run 1); 7 organisms (run 2) in sections Document 28:2983 (DocumentLibrary 28:1884, DocumentView 28:2661) and Deck 21:10 (SlideRenderer 19:237, SlideInspector 26:3147, DeckFile 23:1417, DeckSettings 23:1800, DeckEditor/present 21:106); DocumentFiles and DocumentMarkdown left the library for `_trash` 3077:1206 | 7 of 7; boxes equal the code but the named library misses (TableRow half pixels, Button rounding, ViewToggle 2 cells for 3); no Sets tile, MoodTile and AssetCard are not in kol-branding |
| W5 | Audits and records | kol-branding whole file 0 errors, 0 unlinked; library whole file Atoms 7, Molecules 26, Organisms 5 (the 38 standing), Colors 4 and Sizes + effects 8 standing doc Rows, 0 unlinked |
| W4.1 swap | After his publish: the library's 12 identity instances swapped to the published kol-branding marks (NavRail, HubHome, TakeoverMenu, PortalFooter, WebsiteNavbar); Identity section to `_trash` as `_identity-2026-12-05` (38:102) | 12 of 12 remote, sizes equal; 0 Identity-master instances outside `_trash`; 38 standing errors, 0 unlinked, 0 invalid assets. Published again by him the same day |
| Leftovers | Ghost Buttons in DeckFile and DeckSettings (mode 165:4); MoodTile 35:544, AssetCard 35:552, CardLogo 36:387 in kol-branding; Sets page 36:415 with the Styleguide tile 36:479; kol-ds-ui TableRow 49:277 half pixel, ColorInputRow set 3097:11114 (joined=false), ViewToggle 21:65 `third` | TableRow 41 to 40.5; ViewToggle 64 to 94; ColorInputRow default 26 high; 0 of 10 menu variables match a kol-theme property; kol-ds-ui Organisms 5 to 3 errors, kol-branding 0 |
| Last leftovers | After his republish: kol-branding instances on the published kol-ds-ui parts; SlideInspector Alignment ViewToggles three options, ColorInputRow `joined=false`; MoodTile 35:544 photo fills its 4:3 frame | SlideInspector text 1024 and rule 594 equal the code, image 568 against 566 (library ButtonGroup joined sm 28); brand Table 91; kol-branding 0 errors, kol-ds-ui Molecules 27 and `_trash` 229 (no write there this pass) |
| ButtonGroup height | Library ButtonGroup 21:174 joined variants pinned to the code: outer stroke off on `variant=default` (the code draws none), height bound to ctl/xs, sm, md, lg, cells stretch | default 24/28/34/41 to 22/26/32/40, iconOnly sm 24 to 26, filled and tonal lg 39 to 40; RailTabs 18 to 26, PageControls row one 28 to 26, both equal the code; Atoms 7, Molecules 27, Organisms 3, 0 unlinked, 0 invalid assets |
| ButtonGroup update | kol-branding on the republished kol-ds-ui: ButtonGroup on 14 instances in SlideInspector 26:3147, `file` and `folder` icons in DeckFile 23:1417 and SlideInspector; library--util Header and Footer update accepted on Molecules and Identity | SlideInspector text 1024, rule 594, image 568 to 566, all equal the code; joined sm ButtonGroups 28 to 26, no stroke; no other master moved; 0 errors, 666 instances, 0 unlinked, 0 invalid assets |
