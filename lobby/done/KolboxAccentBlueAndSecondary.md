# Kolbox's primary accent is Figma's blue; the yellow becomes a second accent a part can be told to draw

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** the kolbox variant's accent tokens in kol-theme (two values changed, four added) and one new prop, `accent`, on the base parts that draw the accent

---

## The problem, in one case
The user's ruling, 2026-11-28, in fxr: *"lets just make new accent thats blue, I cant keep chasing this. primary accent is now figma blue and secondary is yellow"*, then *"you also have to ticket them to DS so they can affect base components"* and *"it should be on props primary or secondary accent? as tone value?"*.

Kolbox follows Figma's interface, and Figma's selected and primary things are its blue. Kolbox's one accent is the yellow `#fabd2f`, so every match to Figma has to translate blue into yellow by hand (the selected tile in the left strip took four rounds in one day). fxr has set the blue in its own sheet for now (`src/editor/kolbox.css`, the block "FXR'S TWO ACCENTS"), which reaches the base parts through `--kol-accent-primary`. But a base part cannot be told to draw the yellow, because there is no second accent token and no prop for it.

## The fix
1. **kol-theme, the kolbox variant** (`kol-color.css`, its dark block, its light block and the system-light copy). Values read from figma.com in Chrome's dev tools on 2026-11-28:

| token | dark | light |
|---|---|---|
| `--kol-accent-primary` | `#0c8ce9` (Figma's `--color-bg-brand`, dark) | `#0d99ff` (the same, light) |
| `--kol-accent-on-primary` | `#ffffff` | `#ffffff` |
| `--kol-accent-secondary` (new) | `#fabd2f` (was the primary) | `#9c4a1e` (was the primary) |
| `--kol-accent-on-secondary` (new) | `#1d2021` | `#f9f5d7` |

`--kol-accent-primary-strong`, `--kol-accent-tint` and `--kol-accent-tint-soft` keep following the primary by their mixes. Add the same three for the secondary (`-secondary-strong`, `-secondary-tint`, `-secondary-tint-soft`).

For reference, Figma's own selected look in dark, should the DS want exact tokens for it: the selected tile is an opaque `#394360` (`--color-bg-selected`), `#4a5878` on hover; the glyph on it is `#7cc4f8` (`--color-icon-brand`), which is the brand mixed half with white. In light: `#e5f4ff`, `#bde3ff`, `#007be5`.

2. **The base parts that draw the accent** take `accent="primary" | "secondary"`, default `primary`: `Button` (its primary tone), `ButtonSplit`, `ToggleSwitch`, `ToggleCheckbox`, `Slider`, `TabsRow`'s lit tab, the focus ring, `Menu`'s tick, and any other base part that reads `--kol-accent-primary`. With `accent="secondary"` the part reads the secondary tokens in every place it read the primary ones.

## Rejected alternative
A `tone` value. `tone="secondary"` already means the grey button on `Button`, so "secondary accent" needs its own prop, and `accent` reads the same on every part.

## Definition of done
- [ ] In the kolbox variant, dark and light, `--kol-accent-primary` and `--kol-accent-on-primary` compute to the values above, and the secondary tokens exist with theirs
- [ ] `<Button variant="kolbox" tone="primary">` draws on `#0c8ce9` with white words in dark; with `accent="secondary"` it draws on `#fabd2f` with `#1d2021` words
- [ ] Each part in the list takes `accent` and, set to `secondary`, uses no primary accent token (grep its rules)
- [ ] The other variants (kolcore, minimal, folio) are unchanged
- [ ] The versions are named in the return, so fxr can bump and take its own block out

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

Kolbox's primary accent is the repo's own blue, not Figma's (his ruling 2026-11-28, plan-2026-11-28-fxr-tickets-and-doc-frame 1.1): `#3b82f6` dark, `#1d4ed8` light, `--kol-accent-on-primary` `#ffffff`. The yellow (`#fabd2f` on `#1d2021`, dark) and rust (`#9c4a1e` on `#f9f5d7`, light) are `--kol-accent-secondary` / `-on-secondary`, with `-secondary-strong`, `-secondary-tint`, `-secondary-tint-soft`. One mechanism: `accent="secondary"` stamps `data-accent="secondary"` and one rule in `kol-color.css` points every primary accent token, the focus ring and border-focus at the secondary's. The prop is on Button, ButtonSplit, ToggleSwitch, ToggleCheckbox, ToggleBracket, Slider, TabsRow (kolbox look), TabsDocument, Menu, MenuRow, Dropdown, SwatchStack, AccountMenu, TreeRow, ColorInputRow, ContentCard, ParamBindDot, StepList, Kbd, Link, IconToggle, IconFrame, BezierPathEditor, FunctionPlot, OriginPicker. Measured: kolbox dark `<Button variant="kolbox" tone="primary">` `rgb(59, 130, 246)` on white, with `accent="secondary"` `rgb(250, 189, 47)` on `rgb(29, 32, 33)`; kolcore, minimal, folio accent tokens unchanged; no secondary falls back to the primary.

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.
