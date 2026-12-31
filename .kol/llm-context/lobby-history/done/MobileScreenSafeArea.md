---
component: MobileScreenSafeArea
source: kol-fxr/src/editor/kolbox.css#L374
staged: 2026-12-17
status: draft
deps: [MobileScreen]
---

# MobileScreenSafeArea

From a kol-fxr session, on the user's word 2026-12-17. A fix to `MobileScreen` (`packages/shell/src/MobileScreen.jsx`), not a new part.

## Purpose
`MobileScreen` leaves a fixed 47 at the top (`pt-[47px]`) for the phone's status bar. In a home-screen app with an opaque status bar the page starts under it, so the 47 is an empty band. In a browser it is empty too.

## Anatomy
The root's top padding only.

## Variants
None.

## Props
None.

## Styling
`padding-top: max(8px, env(safe-area-inset-top))` in place of `pt-[47px]`. The inset is 0 when the status bar is not over the page.

## States & interactions
None.

## Dependencies
The page needs `viewport-fit=cover` for the inset to be more than 0.

## Recreation notes
fxr overrides it now with `!important` and drops that line on the bump. Seen on the user's iPhone in the home-screen app.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-shell Unreleased. `MobileScreen` top padding `max(8px, env(safe-area-inset-top))`; measured 8 with no inset.
