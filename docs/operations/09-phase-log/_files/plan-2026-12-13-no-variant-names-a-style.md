# Plan — No variant names a Style

**Raised:** 2026-12-13, him: "why fxr variant kolbox blabla not in the plan? its ds work right?", then "do you think variant kolbox needs seperate plan?" (yes). Carried from plan-2026-12-12-dropdown-filled-in-both-styles (PARKED DropdownField) and plan-2026-12-13-tones-mean-one-thing (PARKED fxr's File menu).
**Status:** BUILT — 2026-12-13.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 and `docs/documentation/00-overview/06-one-system.md`: one component set, a Style is values only, a variant is a job, never a look, no `variant="<theme>"`. An alias leaves by the retirement ledger; another repo changes only by ticket; publish at the end of the plan, after `pnpm validate` is green.
**Order:** after plan-2026-12-13-component-families W4 (both edit the barrels and the roster; the retirements first means fewer files to sweep).
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright against his own words.

## W1 — No variant names a Style

### 1.1 — Where `variant="kolbox"` still draws something
- 289 uses inside KOL and 306 in kol-fxr (2026-12-13). On most components the word is accepted and does nothing; on some it still picks a look or a second build: Dropdown (`DropdownField`, parked in plan-2026-12-12-dropdown-filled-in-both-styles), ButtonSplit (`variant === THEME_WORDS[0]` draws the joined split), ColorInputRow (draws `joined`), ContentCard (a `file` draws the record card).
- A sweep lists every component and what the word does there.
- Acceptance: one table here, every component that reads the word, with "nothing" or the look it picks.
- BUILT 2026-12-13, the sweep (every component whose code reads `kolbox`; 297 attribute uses inside KOL, all in kol-component, kol-shell and 3 previews):

| Component | What `variant="kolbox"` does | The job name that keeps the look |
|---|---|---|
| Button, Textarea, ToggleCheckbox, LabeledControl, Tooltip, Menu, ModalDialog, PopoverPanel, ContentCard, the Spectrum parts, XYPad | nothing | drop the word |
| Input, and FieldPair (it hands the word to its Inputs) | nothing but the default size `sm` (else `md`) | `size="sm"` when no size is given |
| ToggleSwitch | draws `bare` | `variant="bare"` |
| Dropdown, and DropdownStepper (it hands the word on) | the second build, DropdownField | `fused={false}` (DropdownStepper gains `fused`) |
| Slider | `minimal`, readout `value` | `variant="minimal"`, `readout="value"` when none is given |
| ButtonGroup | `icons` without a value, `track` with one | `variant="icons"` or `variant="track"` |
| ButtonSplit | the joined split (two Buttons) | `variant="joined"` (new) |
| ColorInputRow | `joined` | `variant="joined"` |
| TabsRow | `track` | `variant="track"` |
| TreeRow | the list row | `list` |
| RailHeader | docked | `docked` |
| RailHint | an 11 / 15 oq-64 line | `docked` (new) |
| StepList | the editor rail's steps (fxr's Morph rows) | `variant="rail"` (new) |
| SwatchControls | `compact` | `variant="compact"` |
| AlignmentGrid | layout `strips` | `layout="strips"` |
| QuantityInput | controls `field` | `controls="field"` |
| ParamBindDot | menu aligned `start` | `align="start"` |
| SectionText | `pageHeader` | `pageHeader` |
| ControlSection | `rail` | `variant="rail"` |
| Table | with `columns` `list`, without the file list | `variant="list"` or `variant="files"` (new) |
| TimelineDock | the layers build | `layers` |
| Rail | docked | `mode="docked"` |
| EditorShell | docked | `docked` |
| SelectionOverlay | `corners` | `variant="corners"` |
| ShortcutsOverlay | `search` | `variant="search"` |
| CommandOverlay | the host keeps the lit row while passing `results` | `active` (the host's row) |
| AppFloatNav | `toolbar` with a transport, else `phone` | `variant="toolbar"` or `variant="phone"` |
| CatalogGrid, CatalogPage | the browser build | `browser` |
| DocumentCapsule | the breadcrumb build | `breadcrumb` |
| MenuBar | `rail` | `variant="rail"` |
| ToolRail | `dock` | `variant="dock"` |
| Figure | (`folio` only) the image build | `src` |

### 1.2 — The look gets a job's name
- Each look the word picks today gets a variant named for its job (`joined`, `outline`, `record`, or a plain prop), the same in both Styles. A second build (DropdownField) folds into the one component.
- `variant="kolbox"` then does nothing anywhere, stays accepted as the old word, and is on the ledger.
- Acceptance: with the word removed from every call inside KOL, the showcase draws the same in both Styles (Playwright, the components 1.1 lists); 0 uses of `variant="kolbox"` inside KOL; every edited file parses (esbuild), since the sweep is a mass edit and a code-sample string must not be rewritten.
- BUILT 2026-12-13: 258 call sites rewritten by component (comments and `data-theme-variant` untouched), 0 `variant="kolbox"` left inside KOL, 192 touched files parse. New job names: ButtonSplit `joined`, RailHint `docked`, StepList `rail`, Table `files`, DropdownStepper `fused`; the sweep also found ColorPickerPopover's word drew `panel`. Eleven previews covering every rule (the windows, popovers and rails built from them), pictured before and after in both Styles: identical but for anti-aliasing (a 20-pixel caret edge in one, checked by eye). Ledger row and history line added. Published kol-component 0.440.0, kol-shell 0.160.0, kol-dashboards 0.22.0 after `pnpm validate` clean.

### 1.3 — kol-fxr moves by ticket
- One ticket to kol-fxr: its 306 uses, each with the job-named variant that keeps today's look, its 40 DropdownFields and its File menu's `<ButtonSplit variant="kolbox">` named.
- Acceptance: the ticket is filed with the files and their replacements.
- BUILT 2026-12-13: `kol-fxr/lobby/inbox/NoVariantKolbox.md` (INDEX row and history line, outbox stub here): 316 uses in 51 files listed with counts, the swap per component (40 DropdownFields → `fused={false}`, the File menu's ButtonSplit → `variant="joined"`, the RailHint, StepList, ParamBindDot and CommandOverlay cases named by file). It needs kol-component 0.440.0, publish 3.

