---
component: EditorShellDockedResizable
source: kol-hq/apps/social/src/post/Rail.jsx#L136
staged: 2026-12-30
status: draft
deps: [ChassisEditor, EditorShell, RailResize, Rail]
---

# EditorShellDockedResizable

## Purpose
The chassis rule is that a rail is 240 and resizes by its canvas edge. The frame has a `resizable` prop, and it does nothing in the docked build, which is the build every chassis app uses. Each app has to wrap both rails in `RailResize` and know two token names. An app that passes `resizable` and stops there gets rails that do not move, and no warning.

## What happens today
Source: `packages/component/src/utilities/ChassisEditor.jsx` (the installed `kol-component@0.476.0` has the same lines in `utilities/EditorShell.jsx`).

- `resizable` is documented as "give both rails the drag-resize grab edge" (line 64) with no word about `docked`.
- It is read in two places, both in the undocked frame: lines 140 and 171, which hand it to that frame's own `Rail` (line 209).
- The docked frame does not take it: its props are `topbar, left, right, canvasFooter, toolbar, rulers, canvasBg, children, className, hidden` (line 214), and it draws `left` and `right` bare (lines 235 and 237).
- A docked rail resizes through `RailResize` (`utilities/RailResize.jsx#L17-L25`), which needs a `token`. The two that exist are `kol-kolbox-rail-left` and `kol-kolbox-rail-right` (`packages/theme/kol-design-tokens.css#L263-L268`). kol-fxr wraps by hand: `src/editor/pages/Editor.jsx#L347` and `#L351`.

Social: no rail resizes on any of its five editor screens, and `apps/social/src/post/Rail.jsx#L136` forces the right rail to 320 with `[--kol-rail-docked-w:320px]` because the text in it needed the room.

## Props
| prop | type | default | controls |
|---|---|---|---|
| `resizable` | boolean | `false` | with `docked` too: the frame wraps `left` in `RailResize token="kol-kolbox-rail-left" side="left"` and `right` in `RailResize token="kol-kolbox-rail-right" side="right"` |

To weigh: `true` as the default with `docked`, since the rule says every rail resizes.

## The case that fails today
```jsx
<EditorShell docked resizable left={<LeftRail ... />} right={<EditorRightRail ... />}>...</EditorShell>
```

Both rails stay 240 and have no edge to drag. What an app must write today:

```jsx
<EditorShell docked
  left={<RailResize token="kol-kolbox-rail-left" side="left"><LeftRail ... /></RailResize>}
  right={<RailResize token="kol-kolbox-rail-right" side="right"><EditorRightRail ... /></RailResize>}>
```

## Variants
None.

## Styling
None of its own: `RailResize` brings the edge, the remembered width and the double press back to 240.

## Recreation notes
- Not on a phone: the rails stack there (line 231) and have no edge.
- An app that already wraps its rails (kol-fxr) must not get two edges: wrap only when `resizable` is set, and say so in the changeset.
- `ChassisEditorExampleAndLayerRows` asks for the example editor with "`resizable` on". That line holds only when this ships, or the example has to show the two wrappers.
- `ChassisRulesCheck` rule 2 (a rail width set by the app) is the check for the other half.

## ✅ RESOLUTION — 2026-12-31 · kol-component@0.477.0

ChassisEditor (EditorShell's new name) takes resizable with docked: the frame wraps left and right in RailResize with KOL's two tokens. The default stays false, a rail handed over already in a RailResize is not wrapped again, and a phone has no edge.

**Remainder here:** none — kol-hq bump kol-component to 0.477.0; pass resizable and take out the 320 width.

