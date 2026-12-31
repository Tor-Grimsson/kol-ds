---
component: ChassisEditorExampleAndLayerRows
source: kol-hq/apps/social/src/screens/Post.jsx#L70-L92
staged: 2026-12-30
status: draft
deps: [EditorShell, LeftRail, LayerRow, EditorRightRail, RightRailTop, LabeledControlSection, ToolRail, Transport, TimelineDock, RailSwitcher]
---

# ChassisEditorExampleAndLayerRows

## Purpose
kol-hq's social app built its post editor from the right parts and broke the chassis rules with them. The rules are in the docs and every part took what it was given. Two things would have stopped it: one whole editor to copy, and a left rail whose own layer rows can do what `LayerRow` does.

His words, 2026-12-30: *"you opted from using chassis as intended, this is full of rediculous decisions? rails are wrong, toolbar is wrong"* and *"they have to start by confirming to DS at least when its redicoulsly possible, like using components we have and the rules we have"*.

## What was built wrong
| Wrong | Where | The rule |
|---|---|---|
| `Transport`, a whole bar, as a child of `ToolRail` | `apps/social/src/screens/Post.jsx#L72-L84` | The dock holds tools, or a transport, not one in the other |
| View, platform, light or dark and covered areas in the dock | the same lines | The dock holds no settings; right is settings |
| `SettingsSections` as the right rail's body | `apps/social/src/post/Rail.jsx#L41`, and the Play, Calendar, Products and Kit screens | A rail's sections are `LabeledControlSection`s |
| `[--kol-rail-docked-w:320px]` round the right rail | `apps/social/src/post/Rail.jsx#L136` | A rail is 240 and resizes by its canvas edge |
| Export as a tab beside Words, Look and Checks | `apps/social/src/post/Rail.jsx#L137` | Preview and Export on top, then sections |
| No main menu on the mark, no Settings at the foot | `apps/social/src/screens/Spaces.jsx` | The switcher's mark opens the main menu |
| A list of versions and slides with no way to hide a part | `apps/social/src/screens/Post.jsx#L64-L69` | `LayerRow` was not found: the rail's own rows do not show it exists |

## Asked for

### 1. One editor to copy
On the chassis page (`docs/documentation/10-products/02-chassis/01-overview.md`, with `04-compositions/29-chassis.md` step 4 pointing at it) and as a showcase page: one editor with every region filled.

- `RailSwitcher` with the main menu on its mark and Settings at its foot
- `LeftRail` with the file's name and place, its own `sections`, and a Layers list with show and hide
- `EditorRightRail` under `RightRailTop` with Preview and Export, then three `LabeledControlSection`s, one holding a long text field
- `Transport` alone as the `toolbar`, and beside it the same screen with a `ToolRail` of tools, to show they are two docks and never nested
- `TimelineDock` with `layers` at the canvas foot
- rails that resize by a drag (docked, that needs `EditorShellDockedResizable`, filed the same day), with a line saying long text is why a user drags a rail wider, and an app never sets the width

Beside the code, the "what never goes in" column of the regions table, so the wrong build is in view where the code is copied from.

### 2. LeftRail's layer rows
`LeftRail`'s `layers` rows are drawn with `TreeRow` and take `{ id, label, icon, depth, open, selected, onClick }` (`packages/component/src/organisms/LeftRail.jsx`, the `layersSection`). An app that wants the eye writes its own list for the `list` slot, as kol-fxr does in `src/editor/shell/layers/LayersList.jsx`.

| field on a `layers` row | type | controls |
|---|---|---|
| `visible` | `boolean` | off, the row is dimmed and its eye stays shown |
| `onToggleVisible` | `Function` | the eye; unset, no eye |
| `locked`, `onToggleLock` | `boolean`, `Function` | the lock, the same way |
| `onRename` | `Function` | rename in place |
| `onToggle` | `Function` | the chevron |

With any of them the row is a `LayerRow`. Rows without them draw as now.

## Variants
None.

## Styling
None new.

## Dependencies
All shipped: kol-component and kol-shell.

## Recreation notes
- kol-fxr's `pages/Editor.jsx` is the origin and stays the first file to open. The example is for apps that are not fxr and cannot tell which of its lines are the frame.
- kol-hq rebuilds its six screens by the rules now (its plan 13, W5) and does not wait for this.

## ✅ RESOLUTION — 2026-12-31 · kol-component@0.477.0

LeftRail's layers rows take visible, onToggleVisible, locked, onToggleLock, onRename and onToggle; with any of them the row is a LayerRow. layers given beside sections draws the Layers section after them. The whole editor to copy is on the showcase at /components/chassis-editor and in docs/documentation/10-products/02-chassis/01-overview.md, with the what never goes in column beside it. EditorShell is now ChassisEditor (the old name resolves for one release). The example's timeline starts closed, because the frame's timeline covers the dock.

**Remainder here:** none — kol-hq bump kol-component to 0.477.0; copy the editor from the chassis overview.

