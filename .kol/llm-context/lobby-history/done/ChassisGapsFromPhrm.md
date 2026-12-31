---
component: ChassisEditor, LeftRail, EditorRightRail
source: kol-phrm/src/app/Frame.jsx, src/pages/DevelopLeft.jsx, src/pages/DevelopRight.jsx, src/parts/Filmstrip.jsx
staged: 2026-12-31
status: draft
deps: [ChassisEditor, LeftRail, EditorRightRail, Rail, RailFoot, RailSwitcher, LabeledControlSection]
---

# ChassisGapsFromPhrm

## Purpose

Three things a photo editor on the Chassis needs that the editor's frame and rails do not take. kol-phrm works round each one. Read in kol-component 0.484.0 and the current kol-shell source. Each can ship alone.

## 1. A foot in the editor's rails

`Rail mode="docked"` has a `footer`. `LeftRail` and `EditorRightRail` draw that Rail and do not pass one on. `ChassisEditor`'s `leftFooter` and `rightFooter` do nothing with `docked`.

kol-phrm keeps Copy and Paste at the foot of the left Rail, and Previous and Reset at the foot of the right one, in view while the sections scroll. So its Develop screen leaves both parts and builds on `Rail` and `RailHeader`.

| part | prop | type | default | controls |
|---|---|---|---|---|
| `LeftRail` (`editor`) | `footer` | node | none | Pinned under the sections |
| `EditorRightRail` | `footer` | node | none | Pinned under the sections |

The docked Rail draws no line and no room round its footer, so kol-phrm writes them by hand: `border-t border-(--kol-ui-line) py-3 pr-4 pl-4` on the left, `pr-2 pl-4` on the right. `RailFoot` says the Rail draws that line; docked, it does not. One look for the foot, drawn by KOL, is part of the ask.

## 2. A section in `LeftRail` that starts closed

`LabeledControlSection` has `defaultOpen`. `LeftRail`'s `sections` take `{ id, label, end, children }` and do not pass it on, so every section starts open. kol-phrm's Info section starts closed.

| part | prop | type | default | controls |
|---|---|---|---|---|
| `LeftRail`, one of `sections` | `defaultOpen` | boolean | `true` | Whether the section starts open |

## 3. A place for a bottom Rail across the whole screen

`ChassisEditor docked` has a `topbar`, two rails, the canvas, and `canvasFooter` and `toolbar`, which float over the canvas. Nothing can stand under all of it. A photo editor has a Rail of photos there, from edge to edge.

```
switcher | left rail | canvas, with the dock at its foot | right rail
bottom Rail, full width
```

| part | prop | type | default | controls |
|---|---|---|---|---|
| `ChassisEditor` (`docked`) | `bottom` | node | none | A Rail under the rails and the canvas, as high as what is in it |
| `ChassisEditor` (`docked`) | `switcher` | node | none | The `RailSwitcher`, inside the frame, so `bottom` runs under it too |

- `switcher` is there because the app puts the `RailSwitcher` beside the frame today. With `bottom` alone the Rail would stop at the switcher.
- The rails and the canvas get shorter by its height. It covers nothing, and the dock stays on the canvas.
- No `bottom`, no change. The app hides it by passing nothing.
- `canvasFooter` stays the place for time.
- On a phone: not asked for. kol-phrm has no editor there.

What kol-phrm does now is a column round the switcher and the frame, with its `Filmstrip` under them: `flex h-full flex-col overflow-hidden`, the first row `flex min-h-0 flex-1`. The Rail itself is `flex w-full shrink-0 flex-col border-t border-(--kol-ui-line) bg-surface-secondary`, with a head line 40 high. The filmstrip stays in kol-phrm; only its place is asked for.

## States & interactions

- Foot: in view at every scroll position of the rail.
- Section: a press on its heading opens and closes it, as today.
- Bottom Rail: there or not there. The rails' own keys, `[` and `]`, do not touch it.

## Recreation notes

- The Chassis page (`docs/documentation/04-compositions/29-chassis.md`) has no row for a bottom Rail. It needs one if part 3 ships.
- When 1 and 2 ship, kol-phrm's Develop can go back to `LeftRail` and `EditorRightRail`. When 3 ships, its `Frame.jsx` drops the column.

## Definition of done

- [ ] `LeftRail` and `EditorRightRail` take a `footer` that stays in view while the body scrolls
- [ ] A docked Rail's foot has one look, with its line and its room drawn by KOL
- [ ] A `LeftRail` section with `defaultOpen: false` starts closed
- [ ] `ChassisEditor docked` takes `bottom`, across the whole width and under the switcher, and the dock does not touch it

## ✅ RESOLUTION: 2026-12-31

Parts 1 and 2 are built: `footer` on `LeftRail` and `EditorRightRail`, drawn by the docked `Rail` (a 1 px line, 12 over and under, 16 left, 8 right, and it stays put while the body scrolls), and `defaultOpen` on a `LeftRail` section. Part 3 is declined: a full width bottom Rail inside `ChassisEditor docked` is a second layout of the editor; a timeline goes in `TimelineDock`, over the canvas. In kol-phrm, `DevelopLeft.jsx` and `DevelopRight.jsx` show two foot lines until their own foot wrapper comes out.

Shipped in kol-component 0.485.0, kol-shell 0.195.0.
