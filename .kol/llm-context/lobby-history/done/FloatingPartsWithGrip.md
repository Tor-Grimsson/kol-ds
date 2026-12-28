# FloatingPartsWithGrip — OutputFrame and FpsChip movable from KOL, the resize with a visible grip

**Staged:** 2026-12-27, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

kol-hardware ships `useFloating` (`box`, `onDrag`, `onResize`), the move and the resize as behaviour, and no part that shows them. kol-shell's `OutputFrame` is fixed at `absolute right-4 bottom-4 w-[200px]`; kol-component's `FpsChip` is fixed at `fixed bottom-4 right-4`. On Monitor both landed on the same corner.

The user, 2026-12-27: "screen and fps apear at the same spot, make screen bottom left so fps have have bottom right? both should be movable", then "output screen should be movable and drag to resize, which DS ships", then "ask kol to ship visible grip, it should be included in the resize right?"

## The ask

1. A visible resize grip that comes with the resize: whatever is handed `onResize` shows a grip at its corner, drawn by KOL (the Stage's monitor, the output frame). Today `onResize` needs an element the app makes, with `cursor: nwse-resize`, and nothing is drawn.
2. `OutputFrame` movable and drag to resize itself, with that grip, and a `corner` it starts in (`bottom-left` on Monitor). A drag is not a press: `onGo` does not fire after one.
3. `FpsChip` movable, with a `corner` too, and hung on the canvas, not the window (`fixed` puts it over the right Rail unless an ancestor is transformed).
4. Optional: the box remembered under a key the app gives.

## What Monitor does until then

`src/chassis/Floating.jsx`: a box with no look of its own that holds either part and moves it with `useFloating`. Its resize corner is an invisible 16px hit area at the frame's bottom right. It forces `cursor: grab` on the part inside, since the hook's gesture refuses a `pointer` cursor. It goes when this returns.

## Definition of done

Monitor mounts `OutputFrame corner="bottom-left"` and `FpsChip` bare; both drag, the frame resizes from a grip you can see, and `src/chassis/Floating.jsx` is retired.

## Built (2026-12-27)

- [x] `useFloating` returns `grip`, and `FloatingGrip` draws it: a visible corner with the right cursor. `ModuleFrame` with `onResize` draws it too, for the Stage's monitor.
- [x] `OutputFrame` moves and resizes itself, takes `corner`, and a drag does not call `onGo`.
- [x] `FpsChip` moves, takes `corner`, and stands in the canvas, not the window.
- [x] Both take `storageKey`; with none, nothing is saved.
- Monitor mounts both bare and retires `src/chassis/Floating.jsx`: kol-monitor's to do, in its receipt.

## ✅ RESOLUTION — 2026-12-27

**kol-component 0.467.0, kol-shell 0.183.0, kol-hardware 0.17.0**, on npm.

`FloatingGrip` (kol-component) is the visible corner, drawn from the `grip` that `useFloating` returns; `ModuleFrame onResize` draws it too. `OutputFrame` moves and resizes, `FpsChip` moves, both take `corner` and `storageKey`, and a drag does not call `onGo`. `useFloating` lives in kol-component and is still exported by kol-hardware.
