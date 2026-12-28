# MonitorMiddleHits — Monitor's middle check: 66 hand-made hits in the app, 68 more in its dev pages

**Staged:** 2026-12-26, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

`docs/documentation/10-products/02-chassis/05-the-middle.md` says the count of hand-made markup in an app's files is 0, and that a look with no part is made in the package it belongs to, never in the app. Chess's counter run over `kol-monitor/src` on 2026-12-26 gives 134 (140 at first; the field's breadcrumb, its Group and Ungroup buttons and the framerate chip have since moved onto `Breadcrumb`, `Button` and `Tag`).

## The hits

| Where | Hits | What it is | Where it should live |
|---|---|---|---|
| `src/field/{FieldFrame,OutlineBody,FieldViewport,FieldPage}.jsx` | 8 | The open field's look: an outline module frame with one LED, outline controls on a transparent face, the dashed closed-unit card, the mark dots | kol-hardware: an outline look for `ModuleFrame` and the faces, and a unit card |
| `src/stage/StageBezel.jsx`, `StageParams.jsx`, `pages/StagePage.jsx` | 14 | The Stage's monitor bezel: the mask, the safe-area guides, the red LED clock, the control strip | kol-hardware: a bezel part |
| `src/modules/utility/Case.jsx` | 3 | The rack case: its ground and the two side cheeks | kol-hardware: a case part |
| `src/modules/utility/PatchCableOverlay.jsx` | 2 | A cable's stroke colour set in a style | A token read by class, or a cable part in kol-hardware |
| `src/overlays/PatchTableOverlay.jsx` | 4 | The Stage's docked patch table rows | `RailRack`'s patch table as a part of its own |
| `src/pages/{StagePage,CreatePage}.jsx`, `rack/VideoModulo.jsx` | 6 | The canvas ground, `--kol-fg-04` set in a style on each working screen, as fxr does | `EditorShell`'s `canvasBg` is read only by the build that is not docked; the docked build should take it too |
| `src/chassis/{OutputFrame,ToolDock}.jsx` | 2 | The local stopgaps | Already ticketed: `OutputFrameAndToolDockFromKol` |
| `src/pages/HomePage.jsx` | 2 | A link and a centred figure in the walkthrough's copy | `WalkthroughPanel` step content as data |
| `src/pages/dev/*` | 68 | Dev-only lab pages | Out of the count if dev pages are left out as chess's `/b` is; say which |

## Definition of done

- [x] a ruling on whether dev-only pages count
- [x] an outline look and a unit card in kol-hardware
- [x] a bezel part and a case part in kol-hardware
- [x] a canvas ground on `EditorShell`
- [x] the versions returned to kol-monitor, which moves onto them

## ✅ RESOLUTION — 2026-12-26

**kol-hardware 0.16.0, kol-component 0.466.0, kol-theme 0.307.0**, on npm.

New in kol-hardware: `ModuleFrame variant="outline"`, `ModuleBody`, `ModuleUnit`, `Bezel` and `BezelClock`. The case is `RackCase`, which already shipped. `EditorShell docked` takes `canvasBg` (kol-component). Dev pages are out of the count, decided for review: 52 hits count, 42 of them have a KOL part, 4 are in a rail no screen opens and 6 are the app's. The table is in `docs/documentation/10-products/02-chassis/05-the-middle.md`.

The published tarball was unpacked once and matches the source.
