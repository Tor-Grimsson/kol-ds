---
component: KOL Figma library (n48kE2bJtrFjl7wxst30xH)
source: kol-fxr plan 117, _local/tmp/074-plan-117/have-and-need.md
staged: 2026-12-21
status: built, waiting on the library publish (the user's click)
deps: []
---

# FigmaLibraryForFxrScreens

## Purpose
kol-fxr wants to assemble its screens in Figma from the KOL library, never by drawing parts by hand. This asks for Figma library components and variants only: every part below already exists in code (kol-component), and the code is the truth for each.

kol-fxr read 18 screens from the running app (every KOL part React draws, with the props it is given) and matched them against the library's 1334 sets. 98 parts: 42 have, 22 have but miss a variant the code uses, 34 don't have. This ticket lists the last two, most-used first. Counts are instances across the screens read; props are the values the code passes.

Notes on the read:
- A name in the library twice was matched against its published master; where a newer unpublished copy has the missing value, the row says "the other copy has it", so publishing that copy closes the row.
- Sizes with no size axis in Figma were taken as drawn at md; pixel sizes as a resize, not a variant.
- Not counted, as they draw nothing of their own: InTooltip, ButtonBase, CanvasZoomContext, ModalProvider. What fxr's engines draw inside a canvas stays a picture in Figma.

## Don't have

1. **GlyphCell**, 60 on 1 screens (type 60). Props: `cap` 29.
2. **RailAct**, 34 on 4 screens (editor 12, editor-export 12, lyr 4, type 6). Props: `icon` space-evenly-vertical, aspect-ratio, eye-on, paint-drop, corner-independent; `lit` false.
3. **RailResize**, 20 on 10 screens (editor 2, editor-export 2, lyr 2, labs 2, morph 2, randomiser 2, type 2, deck 2, fx 2, morfx 2). Props: `token` kol-kolbox-rail-left, kol-kolbox-rail-right, kol-fx-rail-right, kol-morfx-rail-right; `side` left, right.
4. **ParamBindDot**, 20 on 2 screens (fx 7, morfx 13). Props: `align` start; `bound` false; `minWidth` 220.
5. **SwitcherTools**, 7 on 7 screens (editor 1, editor-export 1, lyr 1, labs 1, randomiser 1, type 1, deck 1). Props: none beyond content.
6. **CanvasEditor**, 6 on 6 screens (editor 1, editor-export 1, lyr 1, labs 1, morph 1, randomiser 1). Props: `fpsKey` Shift+F; `cmdDragPan` false; `pinchStrength` 1; `rulers` true; `aspect` 4:5, custom; `customRatio` 0.8; `guidesInteractive` true; `panEnabled` true; `bgColor` #ffffff; `guideColor` transparent; `gutter` 0; `fit` contain.
7. **CanvasFrame**, 6 on 6 screens (editor 1, editor-export 1, lyr 1, labs 1, morph 1, randomiser 1). Props: `aspect` 4:5, custom; `customRatio` 0.8; `bgColor` #ffffff; `guideColor` transparent.
8. **FileTable**, 4 on 4 screens (home 1, home-menu 1, new-window 1, settings 1). Props: `sort` modified.
9. **RailHeadAct**, 4 on 2 screens (editor 2, editor-export 2). Props: `icon` mask-solid, edit-object; `lit` false.
10. **ModalDialog**, 3 on 3 screens (new-window 1, settings 1, editor-export 1). Props: `variant` settings; `sectionsLabel` Kinds.
11. **SelectionOverlay**, 3 on 2 screens (editor 2, editor-export 1). Props: `variant` corners; `showHandles` true, false; `showRotate` true, false; `showLabel` true, false.
12. **RailLayout**, 3 on 3 screens (editor 1, editor-export 1, type 1). Props: `locked` false.
13. **RailSizeRow**, 3 on 3 screens (editor 1, editor-export 1, type 1). Props: `link` false.
14. **MenuDivider**, 2 on 1 screens (home-menu 2). Props: none beyond content.
15. **RailHeaderActions**, 2 on 2 screens (editor 1, editor-export 1). Props: `mask` false; `boolLit` false.
16. **RailHeadSplit**, 2 on 2 screens (editor 1, editor-export 1). Props: `icon` boolean-unite-solid; `menuLabel` Boolean operations.
17. **RailPosition**, 2 on 2 screens (editor 1, editor-export 1). Props: `rotation` 0; `flipX` false; `flipY` false.
18. **RailAlignment**, 2 on 2 screens (editor 1, editor-export 1). Props: none beyond content.
19. **RailAppearance**, 2 on 2 screens (editor 1, editor-export 1). Props: `visible` true; `blendLit` false; `opacity` 100; `radius` 0.
20. **ConstructionDimension**, 2 on 1 screens (type 2). Props: `x1` 48; `x2` 207.4, 48; `n` 355, 0.
21. **WindowNew**, 1 on 1 screens (new-window 1). Props: none beyond content.
22. **Header**, 1 on 1 screens (new-window 1). Props: `variant` settings.
23. **WindowExport**, 1 on 1 screens (editor-export 1). Props: none beyond content.
24. **WindowFrame**, 1 on 1 screens (editor-export 1). Props: `dataWindow` export; `bodyKey` export.
25. **RailModules**, 1 on 1 screens (monitor 1). Props: `caseHp` 104; `totalHp` 104.
26. **RailRack**, 1 on 1 screens (monitor 1). Props: `zoom` 1; `cableVisibility` trans; `cableLocked` false; `adding` false.
27. **StatusBar**, 1 on 1 screens (write 1). Props: `variant` page.
28. **TypeScreenChrome**, 1 on 1 screens (type 1). Props: `projectName` Untitled 2; `projectMenuOpen` false; `place` Drafts; `left` true; `right` true; `code` false; `tab` tab-1; `inFont` false; `inMotion` false; `propTab` design; `rulers` true; `construction` 100; `showOnly` false; `previewOn` false.
29. **EditBar**, 1 on 1 screens (type 1). Props: `search` ; `view` grid; `live` h.
30. **RailResizeSplit**, 1 on 1 screens (type 1). Props: `token` kol-type-glyphs.
31. **ConstructionFrameLine**, 1 on 1 screens (type 1). Props: none beyond content.
32. **TypeInfoLetter**, 1 on 1 screens (type 1). Props: `unicode` 0068; `lsb` 0; `rsb` 355.
33. **TypeInfoSelection**, 1 on 1 screens (type 1). Props: `points` 0; `picked` 0; `contours` 0.
34. **DeckSections**, 1 on 1 screens (deck 1). Props: none beyond content.

## Have, missing a variant

1. **IconLoader**, Figma 1234:22012 (published; second copy 3816:85659, unpublished), 861 on 18 screens (home 59, home-menu 68, new-window 61, settings 65, library 53, media 20, editor 63, editor-export 69, lyr 36, labs 34, morph 32, randomiser 34, monitor 71, write 34, type 76, deck 28, fx 40, morfx 18). Missing: size=6 (the other copy has it). Props: `size` 16, 18, 12, 14, var(--kol-chevron, 12px); `scale` large.
2. **Button**, Figma 3700:5959 (unpublished), 319 on 18 screens (home 11, home-menu 11, new-window 15, settings 13, library 14, media 5, editor 30, editor-export 34, lyr 10, labs 13, morph 12, randomiser 13, monitor 45, write 20, type 38, deck 7, fx 22, morfx 6). Missing: size=xs. Props: `size` md, xs; `iconRight` chevron-down; `iconOnly` mode-toggle-01, plus, chevron-left, chevron-right, swap; `iconSize` 16, 12, 14; `radius` full; `variant` accent, ghost, primary, outline, secondary; `iconLeft` download, upload, library, dices, video; `popoverTarget` about-dv9jr7qjw4g, about-60udhuydpwr.
3. **Input**, Figma 9:20 (published; second copy 3759:411, unpublished), 107 on 16 screens (home 1, home-menu 1, new-window 4, settings 7, editor 9, editor-export 10, lyr 2, labs 8, morph 2, randomiser 8, monitor 2, write 6, type 17, deck 4, fx 11, morfx 15). Missing: variant=primary (the other copy has it). Props: `size` md, xs; `inputClassName` uppercase, kol-color-row-opacity, text-right; `hug` true; `scrub` true; `prefix` X, Y, W, H; `iconLeft` angle, opacity, corner-independent; `preset` rail; `suffix` %; `readOnly` false; `inputMode` decimal, numeric; `variant` primary, bare; `chars` 6; `minChars` 1, 2; `unit` s, ms; `unitQuiet` true; `stepper` true.
4. **LabeledControl**, Figma 22:34 (published), 94 on 11 screens (new-window 2, settings 14, editor-export 4, labs 12, morph 7, randomiser 12, monitor 2, write 10, type 1, fx 12, morfx 18). Missing: labelWidth=92. Props: `align` fill, end; `horizontal` true, false; `labelWidth` 160, 92.
5. **NavRow**, Figma 3235:10130 (published), 82 on 7 screens (home 7, home-menu 7, new-window 7, settings 7, morph 2, monitor 42, fx 10). Missing: size=sm, size=xs. Props: `size` sm, xs; `icon` clock, file, files, grid-2x2, user; `lit` false.
6. **ToolSplit**, Figma 3800:12415 (unpublished), 65 on 11 screens (editor 10, editor-export 10, lyr 9, labs 5, morph 1, randomiser 5, monitor 9, write 1, type 7, deck 7, fx 1). Missing: size=xs. Props: `size` md, xs; `icon` pointer, frame, pen-nib, square, font-01; `pressed` true, false; `menuLabel` Select tools, Pen tools, Rectangle tools, Text tools, Hand tools; `menuOpen` false; `variant` action; `lit` false, true; `iconSize` 22.
7. **MenuDropdown**, Figma 3778:12287 (unpublished), 55 on 16 screens (home 2, home-menu 2, new-window 2, settings 6, editor 1, editor-export 3, lyr 1, labs 5, morph 5, randomiser 5, monitor 2, write 9, type 2, deck 2, fx 4, morfx 4). Missing: variant=primary, size=xs, tone=outline, tone=primary. Props: `fused` false; `variant` primary; `size` xs; `tone` outline, primary.
8. **Menu**, Figma 1311:11714 (published; second copy 3778:12159, unpublished), 42 on 11 screens (home 1, home-menu 1, new-window 1, settings 5, editor 1, editor-export 3, monitor 1, write 8, type 1, fx 7, morfx 13). Missing: size=xs. Props: `rootClassName` flex min-w-0 flex-1; `minWidth` 224, 220; `fused` true; `size` xs; `stayOpen` false; `closeOnSelect` true; `panelClassName` , kol-tone-outline, kol-tone-primary; `align` end, start.
9. **ControlSlider**, Figma 3788:12005 (unpublished), 41 on 6 screens (labs 6, morph 1, randomiser 6, monitor 8, fx 7, morfx 13). Missing: size=sm, variant=panel. Props: `size` sm; `variant` panel.
10. **TabsRow**, Figma 9:123 (published), 23 on 13 screens (settings 2, library 1, editor 1, editor-export 2, lyr 1, labs 4, morph 1, randomiser 4, monitor 1, write 1, type 1, deck 2, fx 2). Missing: size=xs, size=sm. Props: `variant` track, chip; `choice` true; `size` md, xs, sm; `fill` true.
11. **InputGroup**, Figma 3797:12334 (unpublished), 23 on 10 screens (settings 2, editor 1, editor-export 1, lyr 1, labs 3, randomiser 3, write 2, deck 4, fx 4, morfx 2). Missing: size=xs. Props: `size` xs.
12. **FieldPair**, Figma 1256:4745 (unpublished), 17 on 4 screens (editor 6, editor-export 6, lyr 1, type 4). Missing: size=xs. Props: `size` xs; `link` false; `span` true.
13. **TreeRow**, Figma 2927:14211 (published), 16 on 7 screens (editor 2, editor-export 3, lyr 1, labs 1, morph 7, randomiser 1, type 1). Missing: size=xs. Props: `size` xs; `tree` true; `icon` frame, sparkles, line-circle, shaper-scurve, dashed-circle; `depth` 0, 1; `expanded` true, false; `active` false, true; `dimmed` false; `list` true.
14. **ButtonSplit**, Figma 3800:13254 (unpublished), 11 on 10 screens (media 1, editor 1, editor-export 1, lyr 1, labs 1, randomiser 1, write 1, type 1, deck 1, fx 2). Missing: size=xs. Props: `variant` primary, ghost; `size` xs, md; `menuOpen` false; `menuLabel` Buckets, File menu, Timeline settings, Project menu, Record options; `accent` true; `menuTooltip` false; `renameLabel` Time; `renameValue` 0.00 s.
15. **ButtonGroup**, Figma 21:174 (published; second copy 3790:12165, unpublished), 11 on 4 screens (media 1, editor 3, editor-export 3, type 4). Missing: variant=icons (the other copy has it). Props: `variant` icons.
16. **Breadcrumb**, Figma 2910:7794 (published), 7 on 6 screens (home 1, home-menu 1, new-window 1, settings 1, library 1, media 2). Missing: size=lg. Props: `size` lg.
17. **LeftRail**, Figma 3485:27178 (published), 6 on 6 screens (editor 1, editor-export 1, lyr 1, labs 1, morph 1, randomiser 1). Missing: variant=labs. Props: `collapsed` false; `place` Draft saved; `finding` false; `layersOpen` true, false; `variant` labs.
18. **CanvasRuler**, Figma 3515:17647 (published), 5 on 5 screens (editor 1, editor-export 1, lyr 1, write 1, type 1). Missing: variant=plain. Props: `variant` plain; `virtualWidth` 751, 1000; `axes` h.
19. **OriginPicker**, Figma 283:1047 (published), 2 on 1 screens (type 2). Missing: size=xs. Props: `size` xs.
20. **MediaLibrary**, Figma 1337:18468 (published), 1 on 1 screens (media 1). Missing: variant=browse. Props: `variant` browse.
21. **StepList**, Figma 3656:11238 (unpublished), 1 on 1 screens (morph 1). Missing: variant=rail. Props: `variant` rail.
22. **Bezier**, Figma 3889:2577 (unpublished), 1 on 1 screens (morfx 1). Missing: size=xs. Props: `size` xs.

## Done when
- [ ] Each "Don't have" part is a published component in the library, built from its code, with the props above as variants or properties where they change how it looks.
- [ ] Each "Have, missing a variant" row's missing values exist on the published master.
- [ ] The library published; the result returned to kol-fxr.

## Built — 2026-12-21 (kol-ds-ui)

- All 34 "Don't have" parts are components in the library, among them TypeScreenChrome 3955:110405, WindowNew 3961:21270 on ModalDialog 3955:108343, WindowFrame 3957:21098, CanvasEditor (was Canvas 3911:20841) holding CanvasFrame 3955:20132, and FileTable 3955:22992.
- All 22 "Have, missing a variant" rows have their values on one master per name; duplicate copies merged and the leftovers trashed (IconLoader, Input, Menu, ButtonGroup). Sizes and spacing are variable modes.
- Calls made while the user was out: the code wins on the selected list-row fill and on FileTable's rows with no gap; TypeInfoSelection keeps X and Y as text, like SelectionBox.
- Departures: MediaLibrary browse title fixed to the code (42 at tablet, through the typography mode); RailHeadSplit chevron 16; SwitcherTools left out of TypeScreenChrome (it portals).
- Closes when the user publishes the library.

## ✅ RESOLUTION — 2026-12-23 · library--kol-ds-ui@2026-12-23

All parts and variants in this ticket are built in the KOL Figma library from the code, audited clean, and published by him 2026-12-23. Assemble fxr's screens from library instances.

**Remainder here:** none — kol-fxr enable the published library in fxr--kol and swap to the new masters.

