---
component: KOL Figma library (pkH8n7uJB7rIZltD92GtFk)
source: kol-fxr plan 119 3.3, the 18 fxr screens drawn from the published library
staged: 2026-12-30
status: draft
deps: []
---

# FigmaLibraryRebuildLostParts

## Purpose
`FigmaLibraryForFxrScreens` was closed on 2026-12-23: every part fxr's screens need was built in the library `n48kE2bJtrFjl7wxst30xH`. The library that is published today is another file, `pkH8n7uJB7rIZltD92GtFk`, and 21 parts fxr draws are not in it (looked for by name on every master page and in `_trash`). 20 of them still stand in the earlier file, so this is mostly a move, not a new build.

fxr's 18 screens stand in `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`), drawn from published parts only. They read 0 on wrong set, retired, props, icons, colours, hand opacity and not found. Where a part is missing, the screen is drawn from the parts inside it.

## 1. Whole parts the published library does not have

All but ConstructionFrameLine still stand in the earlier library file `n48kE2bJtrFjl7wxst30xH`, under the set id given. On the screens each is drawn from the published parts inside it, or from the code's own boxes and text.

| Part | Set in the earlier file | Screens |
|---|---|---|
| ConstructionFrameLine | none | type |
| DeckSections | `3955:24481` | deck 2 |
| EditBar | `3955:106664` | type |
| EditorShell | `3131:231` | editor-frame, editor-export, lyr, labs, morph, randomiser, write, type, deck, fx, morfx |
| GlyphCell | `3954:60358` | type |
| HomeRail | `3237:14891` | home, home-menu, new-window, settings, monitor |
| LeftRail | `3485:27178` | editor-frame 2, editor-export 2, lyr 2, labs 2, morph 2, randomiser 2 |
| RailAct | `3954:48743` | editor-frame 10, editor-export 10, lyr 3, type 5 |
| RailAppearance | `3955:23546` | editor-frame, editor-export |
| RailLayout | `3955:107298` | editor-frame, editor-export, type |
| RailPosition | `3955:107321` | editor-frame, editor-export |
| RailSizeRow | `3955:107138` | editor-frame, editor-export, type |
| RailSwitcher | `3064:14525` | library, media, editor-frame, editor-export, lyr, labs, morph, randomiser, write, type, deck, fx, morfx |
| SelectionOverlay | `3954:60513` | editor-frame, editor-export |
| SwitcherTools | `3954:48811` | editor-frame, editor-export, lyr, labs, randomiser, type, deck |
| TypeInfoLetter | `3955:19744` | type |
| TypeInfoSelection | `3955:19852` | type |
| TypeScreenChrome | `3955:110405` | type |
| WindowExport | `3960:21127` | editor-export 2 |
| WindowFrame | `3957:21098` | editor-export |
| WindowNew | `3961:21270` | new-window |

RailResize (`3954:60489`) and RailResizeSplit (`3955:106433`) are missing in the same way. They draw nothing at rest, so no screen shows it.

Fourteen of these were tried and still import by key: GlyphCell, RailSwitcher, HomeRail, LeftRail, RailAct, RailSizeRow, EditorShell, RailResize, SelectionOverlay, WindowNew, WindowFrame, EditBar, SwitcherTools and TypeInfoLetter. RailSizeRow, WindowFrame, EditBar and TypeInfoLetter hold inner parts (Input, PanelShellHeader, LabeledControlSection) that no longer import. They were not used, because the screens are drawn from the published library only.

## 2. A prop, variant or slot a published part does not have

| Part | What is missing | Screens |
|---|---|---|
| AccountMenu | its Avatar takes no icon as its initial | home, home-menu, new-window, settings, editor-frame, editor-export, lyr, labs, morph, randomiser, monitor, write, type, deck, fx |
| Button | draws an icon-only chevron at 16, not at the chevron size 12 | home 2, home-menu 2, new-window 2, settings 2, media, editor-frame, editor-export, lyr, labs 6, randomiser 6, monitor 2, write, type, deck, fx 6 |
| Button | has no radius full: its note names a corner mode the library no longer has | home 6, home-menu 6, new-window 6, settings 6, monitor 7 |
| Button | keeps a box 12 wide for its iconLeft at xs, the code draws the icon at 16 | editor-export, fx 4, morfx 2 |
| Button | takes no node before its label (the code puts an Avatar there) | home, home-menu, new-window, settings, monitor |
| Button | takes no node before its label (the code puts an IconFrame there) | home 5, home-menu 5, new-window 5, settings 5, monitor 5 |
| ButtonGroup | its icon Buttons keep 24 wide (the code draws 16) | type |
| ContentCard | has no place for an IconFrame before its name | library 8 |
| ContentCard | its name and meta properties are not bound in variant file, and its cover keeps a square ratio | library 12 |
| ControlSlider | the knob does not follow the value | labs 6, morph, randomiser 6, fx 7, morfx 15 |
| FileTable | takes no rows: its three sample rows are fixed, so the rows are a Table | home, home-menu, new-window, settings, monitor |
| Input | draws its iconLeft at 20 on md, the code draws 16 | home, home-menu, new-window, settings, monitor |
| Input | has no variant bare | morph 2, type 7 |
| LayerRow | its selected and tinted looks are not published | editor-frame, editor-export, labs, randomiser |
| MediaLibrary | has no slot for its content | media |
| ModalDialog | has no side rail, aside or footer line | new-window |
| OptionRow | has no selected state | media |
| RailHeader | its title is a text: the code puts a node there | editor-frame, editor-export, lyr, labs, randomiser, write, type, deck, fx |
| SectionText | pageHeader shows no lede (the code draws one beside the title) | library |
| TabsRow | its tabs are plain layers, the code puts Buttons | labs, randomiser |
| TabsRow | variant chip does not draw | labs, randomiser |
| TimelineDock | has no slot for its content | morph |
| Toggle | has no pressed state | morph, write, type |
| Toggle | has no size under 24 (the code draws 16) | editor-frame 2, editor-export 2, type |
| Toggle | has no size under 24 (the code draws 20) | morph 2 |
| ToolSplit | has no pressed state | editor-frame, editor-export, lyr, type, deck |
| ToolSplit | its icon keeps its size (the code draws 22) | editor-frame 9, editor-export 9, lyr 9, labs 5, morph, randomiser 5, write, type 7, deck 7, fx |
| TransformationsPanel | has no slot for its content | type 2 |
| TreeRow | takes no node before its label (the code puts a Toggle there) | type |
| Button | its iconLeft and iconRight glyphs sit in a fixed box, so the swatch, the eye and the shape glyph the code puts before a label cannot go in | deck, type, editor-frame, editor-export |
| MenuDropdown | takes no swatch before its value | deck |
| MenuList | has no line between groups | home-menu |
| TimelineDock, LayerRow | the eye and the lock draw at 16, the code draws 12 | morph |

## 3. Not published at all

| What | Note |
|---|---|
| MenuTrigger, Text, OutputFrame, Rail/grip | sets or parts the code has; drawn as Button, text, or boxes |
| `_ModalShell/header`, `_TabsRow/tab`, `_TabsDocument/tab` | inner parts, so a tab or a header cannot be placed alone |
| variable `ui/selected` | the selected fill is set by its colour, not by the variable |
| text styles `phone/title` and `mono/12` | text at those sizes takes the nearest published style; the Media heading and its bucket line are drawn from this gap |
| glyphs columns, clock, info and home, solid | the outline glyph stands in |
| the corner size mode named in Button's own note | the full radius on a pill is typed on the instance |

## 4. One published set to look at

OptionRow has four sizes and no selected or hover look. The audit rule that exempts its fills therefore has nothing to catch.

## Done when
- [ ] Each part in section 1 is a published master in `pkH8n7uJB7rIZltD92GtFk`, or is ruled out by name.
- [ ] Each row in section 2 has its prop, variant or slot, as the code draws it, or is ruled out by name.
- [ ] The library is published, and kol-fxr is told, so its screens swap to the masters.
