---
component: TimelineDock
source: kol-fxr/src/editor/shell/frame/TimelineDock.jsx
staged: 2026-12-09
status: draft
deps: [TimelineDock]
---

# TimelineDockLayersControls

`TimelineDock layers`: three controls drawn differently from fxr's (zoom button, eye and lock toggles, time cells), his call. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `TimelineDock` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
The `layers` branch (`organisms/TimelineDock.jsx:319-507`) fits fxr in props, data, sizes, widths and colours. Three controls differ: the zoom button is a plain button in mono 12/16, px-1, field fill on hover (`:378-385`, css 1410-1411). The eye and lock are plain buttons with no tooltip and a `--kol-rail-field` hover (`:305-317`, css 1422). The time cells are plain inputs with no Escape restore, the unit in oq-64 (`:284-301`).

## fxr's copy
fxr's copy draws them with KOL's base parts: the zoom as `Button tone="ghost"` (11/16, 12 side padding, `src/editor/shell/frame/TimelineDock.jsx:103`); the eye and lock as `IconToggle size="2xs" tone="accent"` with their tooltips ("Hide layer" and the rest) and no hover ground (`:40`); the time cells as `Input variant="bare" unitQuiet` (`:32`), where Escape restores the value. These are looks and one behaviour (Escape), not missing features: **his call** which drawing KOL's timeline takes. fxr's drawing is not the answer by default.

**His call:** this ticket is a look, not a missing feature. Ask him; fxr's value is not the answer.

## Done when
His ruling recorded here for each of the three, and KOL's `layers` branch draws what he rules; fxr then imports KOL's TimelineDock with no local change.

## Return
fxr imports `TimelineDock` from KOL at that version and retires `src/editor/shell/frame/TimelineDock.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.421.0

His go 2026-12-09: the `layers` branch draws the zoom as `Button tone="ghost"`, the eye and lock as `IconToggle size="2xs" tone="accent"` with their tooltips, the time cells as `Input variant="bare" unitQuiet` (Escape restores). fxr imports KOL's `TimelineDock` and retired its copy. fxr measured: the zoom is a ghost Button, the eye and lock are 2xs accent IconToggles labelled "Hide layer", Escape on a time cell restores (typed 7, back to 0); "Keyframes" and "100%" sit about 3 px further left, the ghost Button's box.

**Remainder here:** none
