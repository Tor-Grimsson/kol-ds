# Session: Kolbox holds on the site, five kol-website tickets built

**Date:** 2026-12-13
**Agent:** Claude (Opus 5.5 / Fable 5.2)
**Summary:** The five kol-website Kolbox tickets built or answered in one component set: Dropdown filled in both Styles, corners 4, Pill through Tag, one size one height, and tones that mean one thing (the colour is `tone="accent"`).

## Changes Made

- `docs/documentation/00-overview/06-one-system.md` (new): the unification's rules with his words, the tests, the state and the plans; every session reads it first (ARCHITECTURE §8 says so). Rules 13 to 15 added today.
- `docs/documentation/06-research/06-button-props.md` (new): how eleven systems set a button's colour, fill, default and "primary", from their docs; read before changing `tone` or `variant`.
- Dropdown filled in both Styles; every `--kol-radius-5` use is 4 (plan-2026-12-12-dropdown-filled-in-both-styles W1).
- Pill draws through Tag, `pill-*` CSS retired (plan-2026-12-13-pill-on-the-system W1).
- Every sized control on the 24/24/24/32 ladder with the control text (plan-2026-12-13-one-size-one-height W1 to W4); lookups regenerated.
- Tones (plan-2026-12-13-tones-mean-one-thing): Button `primary` is the grey field fill again; Kolbox `secondary` is the page colour and `inverted` the ink; `grey` and `faint` alias `primary`; `tone="accent"` on Button and ButtonSplit; KOL's 77 buttons sorted on his yes (accent for the one action, secondary tool buttons to primary).
- Retired: `_local/retired/201` (Kolbox dropdown outline), `202` (Pill's own build), `203` (Button tone overrides).
- Unpublished bumps: kol-theme 0.277.0, kol-component 0.437.0, kol-shell 0.157.0, kol-dashboards 0.20.0, kol-workshop 0.55.0, kol-framework 0.84.0, kol-chess 0.13.0, kol-folio 0.6.0, kol-store 0.4.0; changelogs written.

## Current State

### Working
- Measured in Default and Kolbox, light and dark, by Playwright: Dropdown and Input one fill; Pill Inter/mono by Style; all controls 24/24/24/32; tones as in `_local/screenshots/131-tones-proposed.png` AFTER; accent on split halves. Doc linters clean.

### Known Issues
- Full gates (`pnpm validate`) not run since the 0.276.0 publish; he said not to ask until he says.
- Parked: `DropdownField` second build behind `variant="kolbox"` (fxr 40 uses); fxr's `<ButtonSplit variant="kolbox">`.

## Next Steps
1. On his word: gates, publish the bumps above, update `docs/operations/01-release/02-shipped-packages.md`.
2. Then close the five inbox tickets with the version, and file the estate tickets: kol-website (42 `tone="primary"` buttons turn grey, 22 `inverted` now ink on Kolbox, 12 variant aliases, Pills, Cart `size="lg"`); kol-fxr (4 plain Dropdowns, medium Inputs and Steppers shrink, 7 primary, 16 secondary, 9 grey).
