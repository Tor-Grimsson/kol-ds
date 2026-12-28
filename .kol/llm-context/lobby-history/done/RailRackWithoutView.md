# RailRackWithoutView — Let an app leave the View section out of RailRack

**Staged:** 2026-12-27, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

`organisms/RailRack.jsx` (kol-component 0.466.0) always renders its View section: the Zoom row and the Cables row (lock and visibility). The user on Monitor, 2026-12-27, with a picture of that section: "we dont need this in the rail".

On Monitor all of it is already elsewhere: cable visibility and cable lock are tools in the dock (`ToolRail`, keys O and C), and zoom is on the keys and the pointer.

## The ask

A way to leave the View section out, the part's choice of shape: render it only when its props are given (`onZoomChange`, `onCableVisibility`, `onCableLocked`), or a `view={false}` prop.

## The larger ask: the app owns what is in the Rail (added 2026-12-27, the user's word)

The user, the same day: "ask for a change, and also ask for more control as I dont want these kind of changes to be subject to tickets each time. DS own ui not content".

Which sections a Rail holds, their order and their rows are content, and content is the app's. Today `RailRack` fixes View, Patch table and Presets in its body, so every "drop this row" or "move that section" is a ticket. Asked for, in whatever shape KOL chooses:

1. `RailRack` takes its sections from the app: a `sections` list or children, with View, Patch table and Presets exported as parts (`RailRackView`, `PatchTable` already is, `RailRackPresets`) that an app places, leaves out or reorders.
2. The same rule for the other fixed Rails Monitor mounts (`RailModules`, `RailFile`, `HomeRail`): the look and the parts are KOL's; which parts appear is a prop or composition, never a fork and never a ticket.
3. One line in the Chassis docs that says so, so an agent composes before it files.

## What Monitor does until then

Nothing local. The section stays; no copy of the Rail and no CSS that hides it is written.

## Definition of done

Monitor's Rack and Field mount `RailRack` and the Rail starts at Patch table.

## Built (2026-12-27)

- [x] `RailRack` takes its sections as children: `RailRackView`, `PatchTable`, `RailRackPresets` or the app's own. With none it draws the same three as before.
- [x] `PatchTable` with `onAdding` draws its own section, the title and the plus.
- [x] `RailModules` takes the Edit view's sections as children (`RailModulesCase`, `RailModulesParked`); `tabs` already picks the views.
- [x] `RailFile` takes its sections as children (`RailFileInfo`, `RailFileImages`, `RailFileDetails`).
- [x] `HomeRail` needed nothing: `items`, `groups`, `starred`, `account` and `children` already set what it holds.
- [x] The rule stands in the Chassis House rules and Wrong builds.
- Monitor mounts it: kol-monitor's to do, in its receipt.

## ✅ RESOLUTION — 2026-12-27

**kol-component 0.467.0**, on npm.

`RailRack`, `RailModules` and `RailFile` take their sections as children, in the app's order: `RailRackView`, `PatchTable` and `RailRackPresets`; `RailModulesCase` and `RailModulesParked`; `RailFileInfo`, `RailFileImages` and `RailFileDetails`; or the app's own. With none each draws what it drew before. `HomeRail` needed nothing. The rule is in the Chassis House rules.
