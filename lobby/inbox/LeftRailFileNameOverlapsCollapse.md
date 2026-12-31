---
component: LeftRail, RailHeader (FileName)
source: kol-chess/src/screens/Analysis.jsx
staged: 2026-12-31
status: draft
deps: [LeftRail, RailHeader, ButtonSplit]
---

# LeftRailFileNameOverlapsCollapse

From a kol-chess session, 2026-12-31. Found on kol-component 0.493.0, when `ChassisGapsFromChess` item 11 was taken in.

## Purpose

`LeftRail file={{ name, onRename, onMenu, menuOpen, menuRef }}` with a long name does not cut the name: it runs under the rail's collapse button. Seen in Chrome at 1440, dark, the rail 240 wide, name "Biskupstunga vs DARTH-ZANE".

## Anatomy

`RailHeader`'s `FileName` gives its `ButtonSplit` `min-w-0 [&>button:first-child]:min-w-0`. The hand-written head kol-chess had, which cut the name with an ellipsis, also had `shrink!` on the `ButtonSplit`.

## Recreation notes

Make the split shrink inside the head so the name ends in an ellipsis before the collapse button.

## Definition of done

- [ ] A name longer than the head is cut with an ellipsis and clears the collapse button
- [ ] The receipt returns to kol-chess with the version; kol-chess then passes the `file` object in `src/screens/Analysis.jsx`
