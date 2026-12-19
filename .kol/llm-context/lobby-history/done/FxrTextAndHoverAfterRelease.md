---
component: Button, TabsRow, AccountMenu, ButtonSplit, Menu, Slider
source: kol-theme 0.298.0, kol-component 0.458.0, kol-shell 0.175.0
staged: 2026-12-19
status: filed
deps: [Button, TabsRow, AccountMenu, ButtonSplit, Menu, Slider, RightRailTop]
---

# FxrTextAndHoverAfterRelease

From a kol-fxr session. Six looks the move from kol-theme 0.295.0 to 0.298.0 changed in fxr, and the user calls them issues. Everything else the release changed stays: in his words, "ds made some changes, thats normal, but what I listed are issues".

Before and after, old on the left of each pair (the after pictures predate kol-shell 0.175.0): `~/dev/projects/kol-fxr/_local/screenshots/113-kol-release-rails-before-after.png`.

## The six
1. **Button text at 32 high is 14, was 11.** Export in `RightRailTop` (kol-shell `src/RightRail.jsx`, `size="md"`) and the create pills on fxr's Home (`src/editor/pages/Home.jsx`, `size="md"`). Cause: kolbox's `--kol-ctl-text-md` was `--kol-ui-text` and is now `--kol-ramp-size-l5` (`kol-base-tokens.css:138`).
2. **The Design and Prototype tabs are 14, were 11.** `RightRailTop`'s `TabsRow variant="track" size="md"`, in a row 24 high. The same tabs are in Type, Tuner and Decks. Cause: `.kol-tabs-track--md` now sets `--kol-tabs-track-size: var(--kol-ctl-text-md)` (`kol-components-molecules.css:1821`).
3. **The account chip's photo has no ring.** It had a 1px line inside its edge. Cause: `.kol-account-chip > img.kol-avatar { outline: 0; }` (`kol-components-molecules.css:2095` in the repo). The extra border that rule was written against was the 2px cut outside the ring, and that is a mask on the chevron now.
4. **A joined ButtonSplit lights one half on hover.** On fxr's file title the name half fills and the chevron half does not, with the pointer on either. Both halves lit before, the user's own ask of 2026-12-08. Cause: the rule that keeps a menu button at one fill (`.kol-btn:is([aria-haspopup], .kol-btn-split-menu, .kol-menu-trigger)...`, `!important`, `kol-components-molecules.css:34`) also takes the split's chevron. While its menu is open the chevron half also lost its fill and accent ink. Picture: `~/dev/projects/kol-fxr/_local/screenshots/114-file-title-half-hover.png`.
5. **Menus have a border in dark.** A 1px line runs round the whole menu; before there was only the faint light along its inside edge. In his words, "the border around menu dropdown also is wrong". Cause: `--kol-menu-edge`, ink at 10 percent, first in `--kol-menu-shadow` (`kol-components-molecules.css:253`, `262` and `1947` in the repo). Before and after, the file menu, old on the left: `~/dev/projects/kol-fxr/_local/screenshots/115-menu-border-before-after.png`.
6. **The slider's track is too thick.** It is 4 and was 2, in every fxr rail (Labs, Tuner, Morph). Cause: `.slider-black` sets `--kol-track-h: 4px`, and `.kol-slider-range`'s track is 4 (`kol-components-atoms.css:551`, `678` and `679`). Seen in the 113 picture above. Only the thickness is his issue, not the box that left the track.

## Size, his words
"11 to 12 is normal, 11 to 14 is not." So 11 or 12 is right for 1 and 2. The `data-density` plan (`.kol/llm-context/plan-2026-12-16-small-kol-code.md:728`) also asks that fxr's text measure the same before and after.

## Done when
In kolbox, light and dark, with no `data-density` set: Export, the 32 high pills and the rail's top tabs measure 11 or 12; a photo in the account chip shows the 1px ring; a hover on either half of a joined ButtonSplit fills both, and its open chevron has the accent tint; a menu in dark draws no line round it; a slider's track is 2 high. A Dropdown and other plain menu buttons keep their one fill. The showcase keeps its 14.

## ✅ RESOLUTION — 2026-12-19

kol-theme 0.299.0. Measured in Chrome on a kolbox page with no `data-density`, light and dark (`_local/tmp/316-fxr-text-hover/`):
1. Button at `md` (Export, the pills): 11. With `comfortable`: 14, so the showcase keeps its 14. Kolbox's `--kol-ctl-text-sm/md/lg` are `--kol-ui-text` again; `comfortable` brings the ramp.
2. The `md` track tabs: 11; 14 with `comfortable` (they read the same token).
3. The chip's photo: 1px ring, `.kol-account-chip > img.kol-avatar { outline: 0 }` gone.
4. Joined ButtonSplit: hover on either half fills both; open, the chevron has the accent tint and ink. The one-fill rule leaves `.kol-btn-split-menu` alone; a Dropdown keeps its one fill.
5. Menus in dark: no line; `--kol-menu-edge` out of `--kol-menu-shadow`, the token gone.
6. Slider track: 2 high, the range slider's too, the thumb centred.
