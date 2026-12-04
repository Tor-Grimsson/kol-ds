# Plan — util off kolbox: the brand colours come into the library

**Raised:** 2026-12-03, him. Points verbatim: P1 *"what styles from kolbox are used in util?"* (Manage libraries: `◇ style-kolbox--kol-ds-ui` under "Used in this file"); P2 *"i mean we are retiring kolbox figma file right? all the style files are outdated right?"*; P3 *"we should have the inter title and mono values, and the swatchtile for sure is in kol-ds-ui. if not we move over"*; P4 *"should it go to this or kol-ds-ui?"* (library--kolkrabbi) — ruled kol-ds-ui; P5 *"ok so bring in all the kol-brand-colors to kol-ds-ui?"*; P6 *"and in colors … under styles in figma?"* (library Colors page `1453:66451`); P7 in 2.3.
**Status:** W1 built 2026-12-03 (util's text styles, `type` and the stray `theme` relinked to the library). He, 2026-12-03: deleted util's Styles page, published util, removed the six dead collections (5.2) and the glass effect styles, retired the kolbox file to `ds-styles--out`. W2 built and the library published by him 2026-12-03; he removed the local `doc` collection. Open: W3 (ready to run); W4 (float fold, TALK); 5.1.
**File names:** renamed by him 2026-12-03 (table in `plan-2026-11-29-figma-files.md`): the library is `❖ kol-ds-ui--library`, util is `❖ kol-ds-ui--util`. Keys unchanged.
**Shape:** W › phase › list.
**Laws carried:** code wins; the library is a view of code. Copy the code, never choose (Figma law 21). Page setup: `docs/operations/10-figma/06-page-setup.md`. Figma work goes to kol-figma-agent, one run at a time; each brief names its one check. Nothing deleted: Figma to `_trash` with a `_` name.
**How a phase closes:** measurable acceptance line first, then the one script count named in the phase, then one screenshot looked at by me.
**Time:** W2 one kol-figma-agent run, about 35 minutes; it runs back to back with W3 of `plan-2026-12-03-library-widths.md` (the doc rebind, about 20 minutes), so he publishes the library once for both. W3 one run, about 10 minutes. 5.1 one run, about 20 minutes. W4 is code: two kol-build-agent runs, about 3 hours, then a publish of kol-theme, kol-component, kol-shell, kol-dashboards and kol-icons (estimate, 75 files).
**His go, 2026-12-03 (dialog, "Go, all three"):** W2 here, then W3 and W7 of the widths plan, back to back, one library publish after. 5.1 still needs his own go. A go relayed by an agent is refused by the permission layer.

---

## W1 — util's kolbox links that the library already covers — ✅ built 2026-12-03

### 1.1 — Text styles, `type` variables, SwatchTile (P1, P3)
- `inter/title` → library `kolbox/title` (16/500/22); `mono/values` → library `mono/L6` (JetBrains Mono 12/16); kolbox `type` variables → library `type` by name. SwatchTile was already the library's.
- A stray second `theme` collection on SpecimenSheet relinked to the library `theme` by name.
- **Acceptance:** 0 kolbox text styles, 0 kolbox `type` variables, 0 kolbox components on every util page except `_trash` (script count).

## W2 — The KOL brand colours are in the library (P4–P6) — ✅ built 2026-12-03 (50 variables, 0 missing or mismatched; 50 bound swatches in Primitives `1445:6346`; section `Themes` `2810:2063`, frame `2810:2064`, 2400 wide, four columns; Colors audit 0; both frames looked at by me)

### 2.1 — The 50 brand colours as library variables
- Cause: `packages/framework/kol-brand-color.css` defines the KOL brand palette, but the library never got it, so util's Cover reached for kolbox's copy.
- Add every colour in that file to the library's `primitives` collection, named as the code (`blue/100`…`blue/500`, the same for cream, green, orange, purple, red, teal, yellow; `grey/…` ten steps), same value in every mode, scoped like the existing primitives, publishable. Values copied from the file, never picked.
- **Acceptance:** the library's `primitives` holds exactly the 50 hex colours of `kol-brand-color.css`, each value equal to the file (script diff: 0 missing, 0 mismatched).

### 2.2 — The Colors page shows them
- On `↳ Colors` (`1453:66451`), the Primitives doc frame gets one swatch row per hue (blue, cream, green, orange, purple, red, teal, yellow, grey) under the neutral row (the collection holds only `neutral`, 12, today; brand `grey` is a different ramp from `neutral`, both stay), each swatch bound to its new variable. Frame width per the page-setup ladder.
- **Acceptance:** 50 new swatches on the Colors page, each bound to one of the 50 variables (script count); one screenshot.

### 2.3 — The themes on the Colors page (P7 *"what about themes? since styles files are being retired shouldnt there be a themes? either its own page or in color page?"*)
- Cause: the style files that showed each theme are retiring; a theme is now only a mode of the library's `theme` collection, and no page shows the modes side by side.
- On `↳ Colors`, a Themes doc frame: the surface, ink and accent rows once per mode of the `theme` collection, side by side, each column with its mode set explicitly. Today that is four columns: Light, Dark, kolbox dark, kolbox light. Frame width per the page-setup ladder.
- **Acceptance:** one column per `theme` mode (script: column count equals the collection's mode count, each column's explicit mode set to a different mode); one screenshot.

## W3 — util's Cover relinks to the library (P2) — after W2 and his library publish

### 3.1 — The last kolbox links
- Cause: the Cover set (`1:313`) and its instance (`32:3`) bind kolbox `primitives` grey/900, cream/100, cream/400, yellow/300, blue/400, orange/300 and red/300 (119 links).
- Rebind each to the library's same-named primitive from W2.
- **Acceptance:** 0 links to `◇ style-kolbox--kol-ds-ui` (styles, variables, components) on every util page except `_trash` (script count); Manage libraries in util no longer lists kolbox under "Used in this file".

## W4 — Float leaves the code (P8 *"why does float stay? didnt we retire float?"*; P9 *"when does code drop float? are we waiting for something?"*; his 2026-11-24 ruling *"float is out, we dont use it anywhere"*)

### 4.1 — The float branches and parts — TALK until his go on the fold
- Cause: the one-set fold (2026-11-29) took the kolbox and folio branches out of the components and left float; float has no consumer since 2026-11-24.
- Today 75 source files carry float (`variant="float"` branches, `kol-float-*` classes): component 39, dashboards 18, shell 15, icons 2, styleguide 1; plus `packages/theme/kol-type-float-classes.css` and `--kol-font-family-float`. Float-only parts (RailFloat and the like) move to `_tmp/<date>-float-fold/`; shared parts lose their float branch. Old names stay as aliases on the 30-day retirement ledger, as the kolbox fold did.
- **Acceptance:** `grep -rlE "'float'|\"float\"|kol-float-" packages/*/src` returns 0 outside alias files; full build green; every component page in the showcase renders with 0 console errors.

## W5 — The library keeps only what the code has (P10 *"still have a bunch of styles that we can delete here right … variables for sure dont need all these collections?"*)

### 5.1 — Dead text and effect styles
- `_dup`, `_old`, `_ui-old` and the `glass` effect styles: removed by him 2026-12-03 (read 2026-12-03: effect styles are `shadow` only).
- `kolbox` text styles (38): the code renamed them to `ui` (`kol-type-ui-classes.css`; the old file is an alias until 2026-12-29), and the library already has `ui/*` (48). Every node on a `kolbox/*` style moves to its `ui/*` twin, util's `kolbox/title` from W1 included, then the kolbox styles go.
- `folio` text styles (34): the code renamed them to `reader` (`kol-type-reader-classes.css`; alias until 2026-12-29) and the library has no `reader/*`. The 34 are renamed in place to `reader/*`, so every node keeps its link.
- `float` text styles (16) go after W4.
- **Acceptance:** 0 nodes on a `kolbox/*` text style in the library and util (script count), then 0 `kolbox/*` and 0 `folio/*` styles and 34 `reader/*`; `float/*` reads 0 after W4.

### 5.2 — Dead variable collections
- ✅ `_ui-font`, `dock`, `avatar`, `mobile-tab`, `mobile-button`, `mobile-menu-item`: 0 bindings on every library page (script, 2026-12-03); removed by him the same day.
- `doc`: 24 bindings left; it goes after W3 of plan-2026-12-03-library-widths (his GUI step).
- `menu`, `tabs`, `tree`, `row`, `kbd`, `label`, `rail-docked`, `table` stay: they mirror code tokens.
- **Acceptance:** 0 nodes bound to the local `doc` collection in the library (script count), then he removes it.

## His steps
- ✅ Delete util's Styles page; ✅ publish util (2026-12-03).
- His go for the library writes (W2 here, W3 of the widths plan), then one publish of `❖ kol-ds-ui--library` for both. That publish also closes LibraryKolboxBehindCode and LibraryWebsiteMetricsBehindCode.
- Then W3 runs, then publish `❖ kol-ds-ui--util`, then remove the library's local `doc` collection.
