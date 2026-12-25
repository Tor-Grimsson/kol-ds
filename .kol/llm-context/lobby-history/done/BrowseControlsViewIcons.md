---
component: BrowseControlsViewIcons
source: kol-ds-ui/packages/shell/src/BrowseControls.jsx#L36-L41 (published kol-shell@0.177.0)
staged: 2026-12-21
status: closed
deps: [ToggleGroup]
---

# BrowseControlsViewIcons

A defect, not a component spec: the grid or list switch lost its look in the release.

## Purpose
`BrowseControls`' view switch (fxr's Home, every BrowseBar) should be ToggleGroup's `variant="icons"`: the joined group with only the on icon lit, as in Figma's ToggleGroup page. kol-component 0.460.0 replaced the `icons` boolean with `variant`; kol-shell 0.177.0 dropped `icons` from the call but never added `variant="icons"`, so the switch draws the default `primary` (a grey track, the on cell filled).

## Evidence
- kol-shell 0.176.0, line 37: `<ToggleGroup icons ariaLabel="View" …>`
- kol-shell 0.177.0, line 37: `<ToggleGroup ariaLabel="View" …>`
- fxr Home in dark: the switch shows the grey track with a filled cell, not the joined icon group approved 2026-12-19.
- The showcase's `previews/BrowseControls.jsx` renders the same wrong look.

## Fix
`packages/shell/src/BrowseControls.jsx` line 37: `<ToggleGroup variant="icons" ariaLabel="View" …>`, then publish kol-shell. Worth a sweep for other ToggleGroup calls that lost `icons` (or `track`) in the same move.

## Resolution
Closed 2026-12-21, **kol-shell 0.177.1**. `BrowseControls` line 37 is `<ToggleGroup variant="icons" …>`: the joined group with only the on icon lit, measured in the showcase preview (classes `kol-toggle-group--joined kol-toggle-group--icons`, 0 warnings), in dark and light (`_local/screenshots/464`, `465`). The sweep against kol-component 0.459.0 and kol-shell 0.176.0: this was the only call that lost `icons`; the calls that lost `track` are right, as a single choice has only that look now.
