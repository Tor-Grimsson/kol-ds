---
component: AppFloatNav
source: kol-fxr/src/editor/nav/Transport.jsx
staged: 2026-12-09
status: draft
deps: [AppFloatNav]
---

# AppFloatNavRewindLabel

`AppFloatNav variant="toolbar"`: the Rewind slot's name as a prop. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `AppFloatNav` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
TransportToolbar draws the Rewind slot with the label "Rewind", no prop (kol-shell `AppFloatNav.jsx:493`).

## fxr's copy
fxr's copy takes `rewindLabel` (`src/editor/nav/Transport.jsx:13-14`, default "Rewind"). The type lab passes its own name for it, "To the start" (`src/typelab/TypeScreen.jsx:840`, plan 68 2.3).

## Done when
`<AppFloatNav variant="toolbar" rewindLabel="To the start" />` draws the Rewind slot's tooltip and aria-label as "To the start"; unset, "Rewind".

## Return
fxr imports `AppFloatNav` from KOL at that version and retires `src/editor/nav/Transport.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-shell 0.145.0

`rewindLabel` on `variant="toolbar"`, default "Rewind". fxr: Type's transport reads "To the start".

**Remainder here:** none
