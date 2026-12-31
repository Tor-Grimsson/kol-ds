---
component: ChassisRulesCheck
source: kol-hq/apps/social/src/screens/Post.jsx#L70-L92
staged: 2026-12-30
status: draft
deps: [ToolRail, Transport, Rail, SettingsSections, CatalogHome]
---

# ChassisRulesCheck

## Purpose
The chassis rules are written in the docs. The parts take anything, so an app can break a rule and every check it has still passes. kol-hq's social app broke four on 2026-12-30 and its own checks read ok. `tools/phone-check.js` does this job for the phone rules; this is the same for the desk.

His words, 2026-12-30: *"we ship it as a package and i use chassis all over, so the use case of missing a fundimental part is relevant"*.

## What it fails on
| # | Mistake | How it can be read | The rule |
|---|---|---|---|
| 1 | A bar inside a bar | a `ToolRail`'s root inside another `ToolRail`'s root, which is what `Transport` in a `ToolRail` draws | The dock holds tools, or a transport |
| 2 | A rail width set by the app | `--kol-rail-docked-w` or `--kol-editor-left-w` / `-right-w` set on an element by anything but KOL's theme or the rail's own drag | A rail is 240 and resizes by its canvas edge |
| 3 | The settings window's rows in a rail | a `SettingsSections` root inside a docked `Rail` | A rail's sections are `LabeledControlSection`s |
| 4 | A Home with one view | a `CatalogHome` with no view switch and no `switch={false}` (see `CatalogHomeSwitchRowsAndLiveCovers`) | Home's list row holds grid or list |

A fifth, if it can be read: a setting (a menu, a switch, a toggle that is not a tool) inside the dock.

## Shape
- A script in `tools/`, run as `tools/phone-check.js` is: an address and a JSON list of the app's screens, a total printed, 0 to pass.
- The same four as `warnOnce` lines in dev, in the parts themselves, where a part can see it: `ToolRail` already warns on its old props, so it can warn when it is drawn inside another.

## The case that must fail
kol-hq's social app as it stood on 2026-12-30, before its plan 13:

```jsx
/* 1: Post.jsx */
<ToolRail>
  <ToggleGroup ariaLabel="View" ... />
  <MenuDropdown ariaLabel="Platform" ... />
  <Transport playing={...} onPlay={...} time={...} />
</ToolRail>

/* 2 and 3: post/Rail.jsx */
<div className="contents [--kol-rail-docked-w:320px]">
  <EditorRightRail title={post.title} tabs={TABS} tab={tab} onTab={onTab}>
    <SettingsSections divided labelWidth={104} sections={[...]} />
  </EditorRightRail>
</div>

/* 4: Home.jsx */
<CatalogHome view="list" cards={cards} list={ownGrid} sidebar={...} topBar={...} />
```

All four fail on it. The same screens after kol-hq's plan 13 read 0.

## Variants
None.

## Styling
None.

## Dependencies
`playwright-core`, as the phone check has.

## Recreation notes
- The check is the desk half of `docs/documentation/10-products/02-chassis/05-the-middle.md` § The check, which counts hand-made markup and does not see a KOL part in the wrong place.
- A row for it on the chassis overview, under Rules.

## ✅ RESOLUTION — 2026-12-31 · kol-shell@0.193.0

tools/chassis-check.js in kol-ds-ui reads an address and a JSON list of screens and counts four mistakes: a bar inside a bar, a rail width set by the app, SettingsSections inside a docked Rail, a Home with one view. The ticket's failing case reads 4, the showcase's Chassis screens read 0. The fifth (a setting in the dock) is not counted: a page does not say which toggle is a tool. ToolRail inside a ToolRail, SettingsSections inside a docked Rail and a one-view Home also warn in dev. Run: node _local/retired/418-phone-check-runner/run.mjs tools/chassis-check.js <address> <screens.json>.

**Remainder here:** none — kol-hq bump kol-shell to 0.193.0 and kol-component to 0.477.0; run the check on social's screens.

