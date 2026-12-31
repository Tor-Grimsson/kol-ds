---
component: PhoneControlSizes
source: kol-fxr/src/editor/phone/phone.css#L1-L90
staged: 2026-12-17
status: draft
deps: [Button, Dropdown, DropdownStepper, Input, ControlSlider, TabsRow, NavRow, WindowPane]
---

# PhoneControlSizes

From a kol-fxr session, on the user's word 2026-12-17. Not a new component: one size table KOL's controls should take on a phone. His report was buttons, type, icons and chevrons in many sizes in one rail.

## Purpose
In a phone's rail, and in a window opened over it, every control takes its drawn size from one table. KOL's coarse-pointer rules raise what can be pressed, not what is drawn. fxr now forces the sizes from outside with long selectors and some `!important`, which is what this ticket is meant to end.

## Anatomy

| What | Size |
|---|---|
| Control: button, field, dropdown, icon button | 44 |
| List row | 48 |
| Type | 16 over 20 |
| Small label, tab | 14 over 20 |
| Icon | 20 |
| Chevron and caret | 16 |
| Button's corner | fully round |
| Field's and dropdown's corner | 8 |
| Label column | 96, wrapping and never cut |

## Variants
One density, named as KOL names its others.

## Props
None. It is set on a container and reaches the controls inside it, windows opened from it included.

## Styling
- Fields and dropdowns share one ground, `--kol-ui-field`, with no border and 12 at each side.
- A colour swatch is 24 and can be pressed over 44.
- A caret at 12 and a chevron at 8 are inline sizes in KOL, so only `!important` reaches them today. They need to read the table.
- **App-specific bits to DROP:** every `[data-phone-…]` selector, the hold-to-look rules, and the rule on Morph's timeline.

## States & interactions
- **A dropdown gets an arrow at each side** (KOL's `DropdownStepper`): a press walks the options round the ends with no menu opened. fxr does this in its own rows (`RailDropdown.jsx`), but KOL's own panels, Kinetic's among them, still draw plain dropdowns on a phone.
- **A small window** (`WindowPane`: File, the colour picker) sits at the foot over the rail, 8 from each side, no taller than the space under the top bar. Today it hangs off the desk's left rail, which a phone does not draw, and so it never showed.

## Dependencies
KOL only.

## Recreation notes
If it works, fxr deletes `phone.css` up to the slider-focus rules and nothing changes on screen. That is the test.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-theme and kol-component Unreleased. `data-density="phone"` beside `comfortable` in `kol-design-tokens.css`, on any container and the windows (`[role=dialog]`, `.kol-panel-shell`) opened while one is up; no `!important`. `IconGlyph`'s chevron reads `--kol-chevron` and `--kol-chevron-glyph`, Dropdown's and MultiSelect's caret `--kol-dd-caret`. Measured at 390x844 in PhoneRail, light and dark: buttons, stepper arrows, dropdown, field 44; dropdown and field corner 8; buttons round; type 16 / 20; tabs 14 / 20; head icons 20; chevrons and caret 16; catalog rows 48; the same as fxr's own screen. Not done: the small window at the foot over the rail (WindowPane's placement lives in Popover, another builder's file).
