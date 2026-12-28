# CoreLacksAppAndUiType — `kol-theme/core` imports the app and UI type classes

**Staged:** 2026-12-26, from a kol-monitor session (plan 19, after the 2026-12-25 bump)
**Change:** two lines in one file

---

## The problem, in one case

`packages/theme/kol-core.css` is the umbrella minus the domain packs, kept by hand. Two files the umbrella imports are not in it and are not packs: `kol-type-app-classes.css` and `kol-type-ui-classes.css`.

kol-monitor imports `@kolkrabbi/kol-theme/core`. On kol-theme 0.306.0 with kol-hardware 0.15.0 and kol-component 0.465.0, these classes had no rule behind them:

- `.kol-hw-label` (every jack, toggle and knob label in the rack): 16px Inter where it is 8px mono.
- `.kol-rail-head-title` and `.kol-settings-heading` (every rail's title and section heading): black on the dark surface.

Measured in the browser: `--kol-hw-label-font` and `--kol-hw-label-text` were empty on `.kol-hw-label`, and no stylesheet rule named either class. Before and after pictures: kol-monitor `_local/screenshots/001-rack-sidebar-dark.png` is the fixed state; the broken state was the same view with the two imports absent.

kol-mirror imports `core` too (`src/index.css:23`) and was not opened.

## The fix

`packages/theme/kol-core.css`, after `kol-type-roles.css`, in the umbrella's order:

```css
@import "./kol-type-app-classes.css" layer(components);
@import "./kol-type-ui-classes.css" layer(components);
```

The rest of the difference between the two lists, read 2026-12-26: `kol-construction.css`, `kol-type-reader-classes.css`, `kol-components-time.css`, `kol-components-controls.css`, `kol-components-database.css`, and the chess, dashboards and workshop packs. Whether any of those is app tier and not a pack is this repo's call; kol-monitor draws none of them unstyled except controls, which it imports by name.

## Rejected alternative

Each core consumer imports the two files itself. kol-monitor does that now as a stopgap, and it is how the gap stayed hidden: the next class added to either file breaks every core consumer again with no warning.

## Definition of done

- [x] `kol-core.css` imports `kol-type-app-classes.css` and `kol-type-ui-classes.css`
- [x] a check fails when a file in `kol-theme.css` is in neither `kol-core.css` nor a named list of packs
- [ ] the version is returned to kol-monitor, which then takes its two imports out of `src/index.css` (returned 2026-12-26; taking the imports out is kol-monitor's, on its receipt)

## ✅ RESOLUTION — 2026-12-26

Closed on **kol-theme 0.306.3**, read back from npm. `kol-core.css` imports `kol-type-app-classes.css` and `kol-type-ui-classes.css` after `kol-type-roles.css`. The release is 0.306.2 from npm plus those two lines: the two tarballs differ in `kol-core.css` and `package.json` alone, and the tree's other theme changes are still unpublished.

`pnpm validate:core-imports` (`scripts/validate-core-imports.mjs`, also in `pnpm validate`) passes on the tree and fails with the UI import taken out. The other eight files that differ are named there as packs, as they stood.

Not checked in a browser here. Returned to kol-monitor, which bumps, takes its two imports out and checks the rack's labels and a rail's headings.
