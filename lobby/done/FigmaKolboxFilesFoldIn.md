# FigmaKolboxFilesFoldIn — the 36 `figma/*Kolbox*.figma.js` files fold into their components

**Staged:** 2026-12-06, from kol-fxr (plan 96 2.1)
**Change:** 36 code-to-Figma files in `figma/`, folded into the file of the component they map.

## The problem

332 of the 335 files in `figma/` carry `// url=`, `// source=`, `// component=` headers, so a script can map a code component to its library set. 36 are named for the kolbox sets retired on 2026-12-02 (`ButtonKolbox.figma.js`, `InputKolbox.figma.js`, `FieldPairKolbox.figma.js`, `MenuKolbox.figma.js` and 32 more: `ls figma/ | grep -i kolbox`). Kolbox is now a variant on each component, not its own set, so these files point a reader (and fxr's map) at retired sets, and the library search still returns "Button kolbox" because of them.

## The fix

Fold each of the 36 into its component's own file as the `kolbox` variant mapping, with its `url=` on the live set; retire the 36 files.

## Definition of done

- [ ] `ls figma/ | grep -ic kolbox` returns 0.
- [ ] Every `url=` in `figma/` points at a live, published set, none on `_trash`.

## ✅ RESOLUTION — 2026-12-06

Built in `figma/`, no package version (the Code Connect files are not shipped). `ls figma/ | grep -ic kolbox` prints 0; `figma connect parse` reads all 1278 files (271 components, 1007 icons) with no error; `pnpm validate` all 40 gates clean, `pnpm build` green.
- The 36 files moved, names kept, to `_local/retired/153-figma-kolbox-files/`. In the library kolbox is the `kolbox dark` and `kolbox light` modes of kol-color, which Code Connect cannot read, so the fold into the 24 components' own files is a comment line naming the mode plus each folded file's own line, verbatim. Two folds are real mappings: ButtonGroup's kolbox build is its live `variant=icons`, Menu's grouped build its live `kolbox` toggle (the dead `float` read is gone).
- AccountMenu, CatalogGrid and CatalogPage had no file of their own: each has one now on its live set (2910:7878, 1682:17723, 1682:19067). AlignmentGrid, AlphaStrip, HueStrip, SBSquare and EditorShell have no live set, so no file now.
- The url half is in FigmaLibraryGapsFxrScreens: 224 of the 271 component rows are on live sets, 47 have none yet.

**Remainder in kol-fxr:** plan 96's map reads the new headers; the 36 names are gone.
