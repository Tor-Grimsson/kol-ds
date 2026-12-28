# OutputFrameAndToolDockFromKol — the floating output frame and the tool dock ship from KOL

**Staged:** 2026-12-26, from a kol-monitor session (plan 21, open field demo)
**Change:** two presentational parts lifted from kol-fxr into a package

---

## The problem, in one case

The user's law: the app owns the engine, KOL owns the chrome. Two pieces of chrome on kol-fxr's Monitor screen are fxr's own files, so kol-monitor has to write them a second time to get the same screen. His words, 2026-12-26: "ticket that it shoudl go through the repo … I feel this is more chrome then engine".

1. **The output frame.** `kol-fxr/src/monitor/rack/OutputCorner.jsx`, 39 lines. Chrome: a 200 px button in the stage's bottom right corner holding a canvas, `rounded`, black, a 1 px line that turns accent on hover and focus, `aria-label` and `title` "Go to <label>". Engine, in the same file: which module's picture it is (`pictureModule`), and the once-a-frame copy from that module's canvas.
2. **The tool dock.** `kol-fxr/src/editor/shell/tools/ToolDockMonitor.jsx`, 14 lines, and its twin `ToolDockEditor.jsx`. It maps a list of `{ id, icon, label, kbd, lit, onClick }` and `{ divider: true }` onto `ToolRail` (kol-shell) with `ToolSplit` (kol-component). No engine in it at all.

kol-monitor writes local copies of both in plan 21 phase 1.3 and takes them out when this returns.

## The fix

- A presentational output frame in KOL: props `label`, `onGo`, and the canvas handed over by ref, or a `draw` callback the consumer supplies. Placement, size, outline, hover, focus and the aria text are the part's. Which module it shows and how it is copied stay in the consumer.
- A tool dock in KOL that takes `tools` as the list above and draws `ToolRail` with `ToolSplit` and the divider.
- kol-fxr moves onto both; that is a ticket to kol-fxr on return, not part of this one.

## Rejected alternative

Each app keeps its own copy. That is two today and three when the rack page here moves into the chassis, and the outline, size and aria text drift.

## Definition of done

- [x] an output frame part in a KOL package, with no knowledge of modules, rows or cables
- [x] a tool dock part in a KOL package that takes a `tools` list
- [x] the versions are returned to kol-monitor, which takes its two local copies out

## ✅ RESOLUTION — 2026-12-26

**kol-shell 0.182.0, kol-theme 0.307.0**, on npm.

`OutputFrame` (kol-shell) is the frame: `label`, `onGo` and `canvasRef`; you draw the canvas. The tool dock is `ToolRail`, which already takes a `tools` list with dividers; its tools with `onClick` now take `lit`. No new dock part was made.

The published tarball was unpacked once and matches the source.
