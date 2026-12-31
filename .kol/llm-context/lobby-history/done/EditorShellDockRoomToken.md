---
component: EditorShellDockRoomToken
source: kol-hq/apps/social/src/screens/Post.jsx#L27-L33
staged: 2026-12-30
status: draft
deps: [ChassisEditor, EditorShell, ToolRail, Transport]
---

# EditorShellDockRoomToken

## Purpose
The docked frame floats the dock over the foot of the canvas and tells the canvas nothing. An app that fits a picture to the canvas has to guess how much room the dock takes. A token on the canvas ends the guess, as `--kol-canvas-ruler` does for the rulers.

## What happens today
- The dock is drawn `absolute inset-x-0 bottom-0 ... pb-3` inside the canvas `main`: `packages/component/src/utilities/ChassisEditor.jsx#L219` (the same line in the installed `kol-component@0.476.0/src/utilities/EditorShell.jsx#L219`).
- The same `main` already sets one token for its children, `--kol-canvas-ruler`, when `rulers` is on: line 217. Nothing is set for the dock.
- `canvasFooter` covers the foot the same way (line 220) and is not told to the canvas either.

kol-hq's social app keeps the room by hand, with four numbers in six places:

| Number | Where |
|---|---|
| 64 (`pb-16`) | `apps/social/src/screens/Post.jsx#L33`, `screens/Kit.jsx#L46` |
| 80 (`pb-20`) | `screens/Play.jsx#L118` |
| 96 (`pb-24`) | `screens/Post.jsx#L87`, `post/Wall.jsx#L20` |
| 112 (`clientHeight - 112`) | `screens/Post.jsx#L27` |

## Shape
| token | type | default | set by |
|---|---|---|---|
| `--kol-canvas-dock` | length | `0px` | the docked canvas `main`, beside `--kol-canvas-ruler` |

- With a `toolbar`, not on a phone: the height the dock covers at the canvas's foot, which is the bar's own height and the 12 under it.
- With no `toolbar`: `0px`. On a phone: `0px`, because the dock stands in the flow there (line 229) and covers nothing.
- To rule on: whether the same token grows by the `canvasFooter`'s height when that is set, or a second token (`--kol-canvas-footer`) carries it.

## The case that fails today
```jsx
/* Post.jsx: a slide fitted to the canvas */
const read = () => setWidth(Math.min(box.clientWidth - 48, ((box.clientHeight - 112) * f.w) / f.h))
<div ref={box} className="flex h-full items-center justify-center pb-16">...</div>
```

With the token it reads `pb-(--kol-canvas-dock)` and the measure takes the padding off by itself. A still post has no dock, so the token is 0 and the slide gets the whole canvas, which the fixed numbers do not give it.

## Variants
None.

## Styling
One custom property on `main[data-canvas]`. No class.

## Recreation notes
- The bar's height is known to KOL (`ToolRail` at `md`), so the value can be a `calc()` of tokens. Measure it only if a dock of another height is allowed.
- A line for it in the chassis docs where `--kol-canvas-ruler` is named, and in `ChassisEditor`'s `toolbar` param.
- The filled-in editor of `ChassisEditorExampleAndLayerRows` should fit its picture with it.

## ✅ RESOLUTION — 2026-12-31 · kol-component@0.477.0

The docked canvas sets --kol-canvas-dock: 60 with a toolbar (the bar's 48 and the 12 under it), 0px with none and on a phone. The canvasFooter is not in the token and has none yet.

**Remainder here:** none — kol-hq bump kol-component to 0.477.0; fit with pb-(--kol-canvas-dock) and drop the four numbers.

