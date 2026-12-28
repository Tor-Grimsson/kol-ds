# ChassisPartGapsFromMonitor — Four gaps met moving Monitor onto the Chassis: `RailFile` pictures, `RailModules` drag and tabs

**Staged:** 2026-12-26, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

Three things the old shell did that the Chassis parts in kol-component 0.465.0 cannot.

1. **`RailFile` has no pictures.** `HubHome`'s File Rail (`AppItemMenuProvider`) listed a file's pictures with quicklook, upload, remove and the Cover and Back picks (`onImages`, `onCover(src)`, `onBack(src)`, ticket `FileRailImages`). `RailFile` has `onCover()` with no argument and nothing else. Monitor's Home now opens `RailFile` for name, tags and note; a save's pictures can no longer be changed there. In edit mode the Cover row and its Upload image button are drawn even with no `onCover`, so the button does nothing.
2. **`RailModules` takes no drag.** Create's old module list could be dragged onto the case. `RailModules` rows have no drag source, so Create adds by the row's Add button only.
3. **`RailModules` cannot hide a tab.** Its Edit tab holds case width and rows, which Create also has in its right Rail. There is no prop to leave a tab out.
4. **`PatchTable` is not exported.** `RailRack` holds a `PatchTable` (kol-component `organisms/RailRack.jsx`) that only `RailRack` can use. Monitor's Stage shows the patch table alone in its right Rail on `P`, so it keeps a local copy of those rows in `src/overlays/PatchTableOverlay.jsx`.

## Definition of done

- [x] `RailFile` draws Cover only with `onCover`
- [x] `RailFile` takes the file's pictures and the Cover and Back picks, as the old File Rail did
- [x] `RailModules` rows can start a drag carrying the module type, or a ruling that Add is the one way
- [x] `RailModules` takes the list of tabs to show
- [x] `PatchTable` is exported from kol-component

## ✅ RESOLUTION — 2026-12-26

**kol-component 0.466.0**, on npm.

`RailFile` takes `images`, `cover` and `back` with `onImages(next)`, `onCover(src)` and `onBack(src)`, and draws the Cover row only with `onCover`. `RailModules` takes `tabs` and `draggable`; a dragged row carries its type under the exported `MODULE_DRAG`. `PatchTable` is exported: `rows`, `registry`, `patching`, `defs`, and `adding` for the fields. RailFile's picture upload was not tested in a browser.

The published tarball was unpacked once and matches the source.
