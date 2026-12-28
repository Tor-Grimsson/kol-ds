# RailSwitcherFocusRingClipped — The switcher's focus ring shows only its top and bottom lines

**Staged:** 2026-12-27, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

On Monitor (kol-component 0.466.0, kolbox and classic alike), a focused row in `RailSwitcher` draws a blue line above and below the tile, running the full width of the switcher, and no sides. The user, 2026-12-27, with a picture of the Field row: "broken focus". Earlier the same day: "focus should never appear unless TAB is pressed".

## Where it comes from

`organisms/RailSwitcher.jsx`: the ring (`focus-visible:outline-1 focus-visible:outline-offset-1`) sits on the row button, which is as wide as the switcher. With the offset its left and right sides fall outside the switcher's box and are cut; the top and bottom stay.

## The ask

1. Draw the ring on the tile (the lit square), or inset it on the row, so all four sides show.
2. Confirm the ring shows on keyboard focus only. The user saw it after using the mouse; Monitor's test with a real mouse click on a KOL chip tab showed no ring, so this may be Chrome's rule after a key press, but the user's word is that it must not appear without Tab.

## What Monitor does until then

Nothing local. No override is written.

## Definition of done

A row focused with Tab shows a whole ring around its tile; a row pressed with the mouse shows none.

## ✅ RESOLUTION — 2026-12-27

**kol-component 0.467.0, kol-framework 0.93.0, kol-shell 0.183.0**, on npm.

A row's focus ring is drawn round its tile, all four sides. A focus ring shows only once Tab is pressed, in every app: `useTheme` and `applyTheme` (kol-framework) and `useStyle` (kol-shell) switch that on.
