---
component: BrowseControls
source: kol-shell 0.174.0 src/BrowseControls.jsx:37
staged: 2026-12-19
status: filed
deps: [ButtonGroup, ToggleGroup]
---

# BrowseViewSwitchLook

From a kol-fxr session. A change to `BrowseControls` (kol-shell), not a new part.

## Purpose
The user wants the grid and list switch beside the sort on a browse page (fxr's Home) drawn as the joined icon group the Files window uses, not as the filled two-cell ToggleGroup it draws now.

## Now and wanted
- Now: `ToggleGroup` (`kol-toggle-group`, cells `kol-btn-tab-filled kol-btn-xs`), the lit cell filled. Picture: `~/dev/projects/kol-fxr/_local/screenshots/110-browse-view-switch-now.png`.
- Wanted: the look of `ButtonGroup layout="joined" variant="icons"` as in `MediaLibraryPages.jsx:1861` (the Files window's columns, rows and grid): one outlined group, a line between the cells. Picture: `~/dev/projects/kol-fxr/_local/screenshots/111-browse-view-switch-wanted.png`.

KOL decides whether that is ButtonGroup here or a ToggleGroup look; it is still a choice of one, so it keeps `aria-pressed` and the arrow keys.

## Done when
`BrowseControls`' view switch draws the joined icon look in light and dark, and kol-fxr's Home shows it after a bump.

## ✅ RESOLUTION — 2026-12-19

kol-component 0.458.0 gives ToggleGroup an `icons` look: ButtonGroup's joined icon group (one outlined group, a line between the cells), still a choice of one with `aria-pressed` and the arrow keys. kol-shell 0.175.0's BrowseControls draws its grid or list switch with it. Looked at in the showcase (Components, ToggleGroup, Icons) in light and dark, with no warnings. kol-fxr's Home is the last check, after a bump.
