# ❖ library--kol-ds-ui's kolbox masters are behind the kolbox code

**Staged:** 2026-11-29 · from a kol-fxr session (plan 78, fxr's own Figma file `fxr--kol`)
**Change:** `❖ library--kol-ds-ui` (n48kE2bJtrFjl7wxst30xH): the kolbox Input, IconLoader, the `shadow/kolbox` effect style, the kolbox `accent` variables

---

## The problem, in one case
Building fxr's transport (`AppFloatNav`, kolbox) in `fxr--kol` from library instances, measured against the live app at 1440 by 900: the loop-length field draws 77 wide where the app draws 85, because the library's kolbox `Input` has a fixed 16-wide leading slot that cannot hug "Loop /". Three more gaps met in the same build:
- `IconLoader` has no 8 or 22 size (the split button's chevron, the dock's glyphs), so instances are resized by hand.
- The `shadow/kolbox` effect style is not published, so the dock copies the library ToolRail's four shadow layers.
- The `color` variables' kolbox `accent/primary` is still the yellow; the code's kolbox accent is `#3b82f6` / `#1d4ed8` with the yellow as `accent/secondary` since kol-theme 0.228.0 (KolboxAccentBlueAndSecondary).

## The fix
- kolbox `Input`: the leading slot hugs its content.
- `IconLoader`: the 8 and 22 sizes the code draws.
- Publish `shadow/kolbox`.
- `color` (kolbox modes): `accent/primary` and `on-primary` the code's blue, `accent/secondary` and its `on`, `strong`, `tint`, `tint-soft` the yellow, as kol-theme 0.228.0 set them.

## Added — 2026-11-29, from the same build (plan 78 W1.2, fxr's panels)
- `kolbox/line` is #ffffff at 12 %; the code's kolbox line is `#444444` dark and `#e6e6e6` light.
- `Dropdown kolbox` has no 24-high 11/16 size, so its words truncate at the code's 72 and 98 widths.
- `Button kolbox` `iconOnly` is drawn 16; the code's box is 24.
- `LabeledControl kolbox`'s label is 12/500; the code's is 11/16 at 450.
- No `accent/secondary` variable (and no `folder-solid` glyph master, kol-icons 0.75.0 has it).
- `IconLoader` lacks the sizes 26, 27, 28, 31, 32, 61 and 90 the code draws.
- Stale kolbox copies of `ButtonMobile`, `IconButtonMobile`, `MobileFileCard`, `MobileEmptyState`, `TooltipMobile` and `CatalogGrid kolbox`: fxr owns these now (plan 64) and draws them in `fxr--kol`; whether the library keeps them is kol-ds-ui's call.
- [ ] each of the above matches the code, or is ruled out with its reason

## Added — 2026-11-29, from fxr's screens (plan 78 W2)
- `ModalShell` kolbox's header is 40 high; the code's is 32.
- `LabeledControl` kolbox stacked: gap 8; the code's is 4.
- `Button` kolbox as a tab: 7 to 8 wider than the code (padding).
- Iconset masters missing for glyphs the code draws: `undo`, `redo`, Type's Ends icons, the writer's Link and Code toolbar icons (names as `src/` uses them in kol-fxr).
- [ ] each matches the code

## Added — 2026-11-29, from fxr's screens 01 to 03
- No `SegmentedToggle` master (the code's base part, fxr's footer strip and tabs).
- `TreeRow` kolbox's active row draws a yellow bar; the code's is the fg wash.
- `ViewToggle`'s lit cell draws the yellow (the accent variables, as above).
- `WindowExport`'s fields narrower than the code's.
- `Dropdown` kolbox chevrons not on the 12 chevron variable.
- [ ] each matches the code

## Added — 2026-11-29, from fxr's Monitor screen
- kol-hardware parts with no library master: `LED`, `FlipToggle`, `LabeledJack`, `Fader`, and kol-hardware's `IconButton` (the library has `Knob`, `JackSocket`, `ToggleSwitch`). fxr's rack modules are drawn from these.
- [ ] each a master, measured from kol-hardware

## Added — 2026-11-29, from fxr's Type and Tuner screens
- `TabsRow` kolbox's tab is 16 high and its lit tab unfilled; the code's is a 24-high filled pill.
- Icon instances (cap, shuffle, rotate-left) come in at 24 and cannot be set to the code's 16 on the instance.
- [ ] each matches the code

## Added — 2026-11-29, from fxr's phone screens
- `TabsRow` has no `track` variant (the code's tabs on a track).
- `ModalShell` kolbox's header carries a rule the code does not draw.
- `Button` kolbox: no trailing icon.
- No variable for the palette teal (the sign-in's "Request an invite"), nor for the scrim's 45 % black.
- [ ] each matches the code

## Added — 2026-11-29, from fxr's Write screens
- `QuantityInput` exists only in its float look; the code's kolbox stepper has none.
- `kolbox/label-w` modes stop at 116; the code's stepper label column is 170.
- `TabsRow` kolbox pads 8; the code's tabs pad 12.
- No `italic-a` icon master; `Button` kolbox has no pressed state.
- [ ] each matches the code

## Added — 2026-11-29, from fxr's Monitor rack
- kol-hardware's `Toggle` (the LED-dot switch every module header carries) has no master either, beside the five above.
- `Knob` has no label placements (the code's label above, below or beside); fxr wraps it as `KnobPanel` until it does.
- No `--kol-ctl-*` variables (fxr holds them in a local `ctl` collection); no `Dropdown` xs; `TreeRow` has no `tree=false` at xs.
- [ ] each matches the code

## Added — 2026-11-29
- No `TabsRow` kolbox variant in the library at all for the rail header's tabs (the Monitor rails).
- [ ] matches the code

## Added — 2026-11-29, from fxr's screens 01 to 03, second pass
- `Tab` kolbox draws text only at 12; `TabsRow` kolbox md has no chip.
- `CommandOverlay` kolbox's header and `ModalDialog`'s body slots lay out as rows where the code has columns.
- `ButtonGroup`'s `wrap` does not wrap; no grid layout. No `DropdownStepper` master.
- [ ] each matches the code

## Definition of done
- [ ] a kolbox Input with a leading "Loop /" measures the code's width (85 in fxr's transport)
- [ ] IconLoader sizes 8 and 22 exist
- [ ] `shadow/kolbox` is published and importable
- [ ] kolbox `accent/*` variables equal kol-theme's, both modes
- [ ] the library published (his click), named in the return

## Added — 2026-12-02, from fxr's variables and text styles (kol-fxr plan 82 W2, W3)
fxr--kol may keep only what fxr owns; these stay local there until the libraries carry them.
- `❖ library--kol-ds-ui` has no hardware colours. kol-hardware draws them as `--kol-ctl-*`: `hw-cap` ab-black 90 %, `hw-well` ab-black 95 %, `hw-shade` ab-black 40 %, `hw-cap-edge` ab-white 16 %, `hw-on-cap` ab-white 72 %, `hw-case` #141414, `cable` #f59e0b, `led-red` #e74c3c, `led-green` #2ecc71, `led-yellow` #f1c40f, `led-blue` #3b82f6, `signal-input` #4ade80, `cv-attenuate` #497da2 (and `hw-rail`, a gradient Figma cannot carry as a variable). Only `ab-white` is in the library (`color/ab-white`).
- `❖ library--util` (l0tvnukIzRz2TzVCfmJhav) has `doc/annotation` #9437FF and `doc/section` white 10 %, but its doc collection is hidden from publishing, so no file can link them and fxr--kol keeps a copy.
- Unstyled text in library masters: the KOL `Avatar`'s label, and util's `Cover` text.
- [ ] each of the above published, or ruled out with its reason

## ✅ RESOLUTION — 2026-12-03 · library published 2026-12-03

Closed on the user's ruling: the library no longer has kolbox masters. Since 2026-12-02 there is one component set and kolbox is theme values only, so the rows about kolbox masters no longer apply. The kolbox accent variables carry the code's blue with the yellow as accent/secondary, folder-solid has its master, and the library is published. Values that differ only in the kolbox theme as geometry or type are not in the library.

**Remainder here:** none — kol-fxr none.

