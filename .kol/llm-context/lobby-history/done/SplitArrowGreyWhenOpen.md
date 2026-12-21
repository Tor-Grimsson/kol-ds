---
component: ButtonSplit
source: kol-theme 0.299.0 kol-components-molecules.css:1853-1854
staged: 2026-12-19
status: read
deps: [ButtonSplit, Button]
---

# SplitArrowGreyWhenOpen

From a kol-fxr session. The open arrow of a joined ButtonSplit should be grey, not blue.

## Now
With its menu open, the arrow half of a joined ghost split takes `--kol-accent-tint` and the accent ink (line 1853). fxr's file title: `<ButtonSplit variant="joined" tone="ghost">` (`src/editor/pages/Editor.jsx:341`). Picture: `~/dev/projects/kol-fxr/_local/screenshots/117-split-arrow-blue-when-open.png`. No prop changes it; `tone="primary"` opens grey (line 1854) but has a fill at rest, which the title must not have.

FxrTextAndHoverAfterRelease asked for this tint back. That was the fxr session's reading of the old look, not the user's ask. His words on seeing it: "this shouldnt be blue".

## Wanted
A joined split opens the way its `primary` tone does, in every tone with no colour of its own: `--kol-ui-field-hover` and `--kol-surface-on-primary`. The theme's default, so no new prop.

Not asked for: the icon split (`variant="action"`, the Preview button) has the same blue on its open arrow. It stays unless the user says so.

## Done when
In light and dark, the file title's open arrow is grey with the plain ink, under the pointer and not; at rest the ghost split still has no fill, and a hover on either half still lights both.

## ✅ RESOLUTION — 2026-12-19 · kol-theme@0.300.0

The open arrow of a joined ButtonSplit is grey with the plain ink in every look without a color of its own.

**Remainder here:** none — kol-fxr bump kol-theme to 0.300.0 and open the file title menu.

