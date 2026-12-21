# Session: The button plan, built in code

**Date:** 2026-12-20
**Agent:** Grim (Claude Opus 5.5)
**Summary:** plan-2026-12-19-button-seven-looks W9 to W14 is built in code and drawn on `/demo/button`. Nothing from it is published; W15, the full check, has not run.

## Changes Made

### Features Added/Removed
- **`/demo/button`**: sections turn on and off from the floating list. New sections for Dropdown, Textarea, Combobox, SegmentedField, LabeledControl and LabeledControlSection. Last in: the LabeledControl examples "error" and "control at the end", in place of the two Field ones.
- **Button** does every press: CopyButton, CloseButton, ActionButton, RowMenuButton, MobileActionsPill and WorkViewToggle are old names.
- **Input and InputGroup** take over SearchInput, PasswordInput, InputMode, DropdownStepper and the rail fields.
- **LabeledControl** takes over Field and SettingsRow (new `error` and `align`). SettingsSwitch is Switch, SettingsChoice is Dropdown.
- **Icons**: one play and one pause, large by `scale="large"`.
- **kol-hardware**: Knob lives there; LedKey, LedKeyGrid and LedToggle are the new names of IconButton, IconButtonSelect and Toggle.
- **NavRow** holds rows under it (`children`, `heading`, `open`, `fold`), in place of kol-workshop's RailRow and RailSection.
- **kol-shell** holds the docs shell (ShellLayout, ShellRail, RightRail, their contexts), moved from kol-workshop. It now needs react-router-dom and brings kol-markdown and kol-search.
- **Showcase**: old names in the search words; every example function is called `Example`, checked by `validate:preview-files`.

### Files Modified
- `packages/{component,theme,hardware,shell,workshop,icons}` and every use in `apps/` and `showcase/`
- `docs/operations/01-release/04-retirements.md`, the component inventory and the changelogs under "Unreleased"
- `pnpm-lock.yaml`: the shell's links, and kol-theme 0.297.0 to 0.300.0 where the published one is used
- Retired to `_local/retired/` 302, 303 and 304

## Current State

### Working
- The small checks pass (syntax, roster, retirements, props, imports, taxonomy, previews, rails).
- The showcase, layouts and media apps load with no errors. LabeledControl, InputGroup and LED looked at in dark and light.

### Known Issues
- "icon button" finds nothing useful in the showcase search: the LED page is not listed there yet.
- Dropdown with `fused={false}` ignores `size` and `defaultOpen`. Textarea draws all four sizes alike.
- Settings windows and the InputGroup at phone width were not looked at after the change.

## Next Steps
1. His look at `/demo/button`.
2. On his yes, the full check (W15).
3. Publishing is parked in `plan-2026-12-20-button-publish.md` until he has viewed the page; Figma is parked in `plan-2026-12-20-button-figma.md`.
