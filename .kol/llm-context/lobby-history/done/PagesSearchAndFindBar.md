---
component: LeftRail, RailFind
source: kol-component 0.458.0 src/organisms/LeftRail.jsx:52, src/organisms/RailFind.jsx:66-73
staged: 2026-12-19
status: read
deps: [LabeledControlSection, SearchInput, Button]
---

# PagesSearchAndFindBar

From a kol-fxr session. The Editor's left rail against Figma's, from the user's own pictures.

## 1. Pages has no search icon while a file has one page
The search icon is in the `Pages` part (line 135), which draws only with two pages or more. With one page, line 52 draws a head with the plus alone, so `onFind` has no button. fxr passes `onFind` already.

Wanted: search, then the plus, in the one-page head too, in the same spacing as the other head. Figma's: `~/dev/projects/kol-fxr/_local/screenshots/118-pages-head-figma.png`.

## 2. The find bar (Cmd+F)
Figma's: `~/dev/projects/kol-fxr/_local/screenshots/119-find-bar-figma.png`. Now: `~/dev/projects/kol-fxr/_local/screenshots/120-find-bar-now.png`. Both are at 2x. "Now" is measured in fxr; Figma's numbers are read off the picture, so within 1.

| | now | wanted |
|---|---|---|
| line under the bar | none | 1px, as between the other sections, also before anything is typed |
| above and below the field | 16 | 12 |
| field, from the rail's left | 16 | 16 |
| field's end to the rail's right | 56 | 68 |
| close, its 16 box to the rail's right | 8 | 16 |
| options to close | 8 between the 16 boxes | 8 |
| options icon | `sliders-rows` | `settings-sliders-vertical` |

The icon is the settings one turned upright, in the user's words "it should be this but turned 90 degrees", and it is in kol-icons already.

Not asked for: Figma's field has the blue focus line and reads "Find…"; ours is grey and reads "Find".

## Done when
In light and dark: a file with one page shows search and plus in Pages, and the search opens the find bar; the bar measures as the table with a line under it, empty and with results, and the Replace rows keep their own spacing.

## ✅ RESOLUTION — 2026-12-19 · kol-component@0.459.0

The Pages head shows search and then the plus with one page too. RailFind has the line under it, the spacing asked for and the `settings-sliders-vertical` icon.

**Remainder here:** none — kol-fxr bump kol-component to 0.459.0 and kol-theme to 0.300.0, then open Pages and the find bar.

