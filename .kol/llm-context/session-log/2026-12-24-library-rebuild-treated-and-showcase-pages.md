# Session: Library rebuild, every part treated and the showcase pages built

**Date:** 2026-12-24
**Agent:** Grim (Claude Fable 5.2), Figma work by kol-figma-agent runs, one at a time
**Summary:** In the rebuilt library file (`pkH8n7uJB7rIZltD92GtFk`) every master on every library page was matched to the code and simplified, and all 95 showcase pages got a page frame built on library--util's `Example`. Nothing is published.

## Changes Made

### Figma, old library `n48kE2bJtrFjl7wxst30xH`
- Parts gathered into one `Cut to rebuild` section per lot (Molecules, Organisms, the rest); he cut them across.

### Figma, rebuilt file `pkH8n7uJB7rIZltD92GtFk`
- One Figma page per showcase group, one section per showcase page (W6 of `plan-2026-12-23-atoms.md`).
- Treated against the browser (kolbox, dark and light) and simplified: Molecules (five batches), Organisms, Charts, Files, Workbox, Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Foundry, Phone, Atoms. Colour and look are no longer variant piles; IconFrame is 5 variants by his ruling.
- Retired by the code and moved to `_trash`: Dropdown, MenuRow, Field, CloseButton, InputMode, CommandGroup, SettingsRow, SettingsGrid, SearchInput, RowMenuButton, ScheduleDate, ColorSwatch, `_SliderTrack`. Old sets are kept in dated `_… looks and states` sections on `_trash`.
- Built new from the code: ResizablePanel, the seven Analog parts (RockerSwitch, LabeledJack, PatchCableOverlay, KnobCv, LedKey, LedKeyGrid, LedToggle), DividerLabel, VectorLoader, MarkdownBody and its parts, MenuItem, SwatchCaption, SwatchTile, ColorRamp, SwatchControls, PaletteHarmonyWheel, ParamBindDot, SliderCv.
- Showcase page frames: 95 of 95, each in its own section beside the doc frames.

### Files Modified
- `docs/operations/10-figma/10-atoms.md`, `11-molecules.md`, `12-organisms.md`, `13-remaining-groups.md` — per master: variants, treated mark.
- `docs/operations/10-figma/14-showcase-pages.md` — new: the page-frame pattern and the table of pages with node ids.
- `docs/operations/10-figma/08-variables.md`, `INDEX.md` — kept in step.
- `packages/theme/kol-color.css` — the three Button tokens added to the kolbox light block (kol-theme 0.304.0, unpublished).
- `.kol/llm-context/playbook/2026-10-31-figma-library.md` — one entry per agent run.
- `_local/screenshots/` 494 to 805 — one picture per section and page frame.

## Current State

### Working
- 18 library pages, 13187 instances, 0 unlinked, 0 renamed, 0 on a master in `_trash`, 0 overlaps (agents' own check scripts).
- Sizes match the browser within about 1 px except the named Figma limits.

### Known Issues
- `audit.js`, `invalid-assets.js` and `nesting-check.js` were never run on the rebuilt file.
- util's `Example` reads white on white in light mode; it also lacks a code property, syntax colours and the View Code chevron. Changing util needs his yes and his publish.
- Figma limits: slider knobs, picker thumbs and knob pointers keep the master's position; no equal-width figures; text widths round up; no variable for weights 450 and 500.
- Colours drawn as plain fills, no variable: `--kol-ui-selected`, `--kol-modal-dim`, `--kol-ui-track`, `--kol-ui-track-active`, `--kol-dash-card-bg`, `--kol-app-well`, `--kol-ui-field-deep`, `--kol-ui-ruler-ink`, the knob greys.
- 5 old-library brand marks on Layouts; `_held` (27 masters) untouched; two Stroke headers still carry a middot.
- Code bugs seen, not touched: `Rail.jsx` with `mode="push"` and a footer throws; a ticked Checkbox card in Questionnaire does not light up; LabeledControl's Slider example draws 0 wide.

## Next Steps
1. His answer on fixing util's `Example` for light mode.
2. Run the three audit scripts on the rebuilt file before he publishes it.
3. He publishes the rebuilt file and kol-theme 0.304.0.
