# Plan — cut the Figma colours to the code's

**Raised:** 2026-12-16, the user, when the code's colours were cut. Verbatim: *"yes i remmeber its partly because there are so many colors it unmanagable to work with"*, *"these kind of variable DUMPs dont help me like at all"*, *"there should only be one accent"*.
**Status:** BUILT 2026-12-16, except 3.2 (values the code sets only inside a part, listed there). Waiting on his look and his publish.
**Shape:** W › phase › list.
**Goal:** 412 colour variables to about 190. A phase that does not lower the count or match a value to the code is not in this plan.
**Library:** `n48kE2bJtrFjl7wxst30xH`. Every variable, layer and style count below is its own, read 2026-12-16.
**Laws carried:** the code is the truth (kol-theme 0.295.0); the KOL Figma law; nothing leaves before its record is saved; he publishes the library, never an agent.
**Order:** W1 to W4 in one run. Figma is slow per page, so one agent does it all.
**How a phase closes:** on its acceptance line. One look at the changed components when the plan closes, kolbox and default, light and dark.

## What is there

| | variables | what reads them |
|---|---|---|
| Opacity steps nothing in code draws | 90 | 27 colour styles, 1 variable |
| Brand colours (kol-branding owns them) | 50 | the Colors page only |
| Already in `_stash/` and `_retired/` | 27 | 1 variable, the Colors page |
| Old greys (`neutral/*`) | 12 | 10 variables |
| Tile inks (`palette/ink`, `*-ink`) | 6 | 32 layers on Atoms |
| Second accent | 5 | 5 layers on Molecules |
| **Out, first group** | **190** | **37 layers outside the Colors page** |
| Names kol-theme dropped in the cut (`btn-field-bg`, `card-line`, `menu-tag-bg` and the like) | 32 | not counted yet |
| **Stay** | **190** | |

- The four `tone/*image` variables name no code colour either. 1.1 says whether the masters need them; they count as staying until then.
- The Sets page reads none of the first 190.

## W1 — Record and map

### 1.1 — The map — ✅ built 2026-12-16
- Save every colour variable's name, id, values per mode and code name to `_local/retired/237-figma-colours/variables.json`, with the 72 colour styles. INDEX row.
- Count the layers, styles and variables that read the 32 dropped names.
- Write `map.json` beside it: each name that leaves, and the variable its readers move to, taken from `docs/operations/01-release/04-retirements.md` and the code's own rule for that part.
- **Acceptance:** 412 variables and 72 styles on file; every leaving name that has a reader has a target; a name the code gives no target for is listed, not guessed.
- Measured: 412 variables, 72 styles in `variables.json`. 222 leave (the 190, plus 37 dropped names, less 4 kept below, less `oq-inverse/40` which the inverted tone hover still needs). Layers on a leaving colour, by page: Atoms 87, Molecules 546, Organisms 188, Modules 28, Utilities 5, Media 1126, Workshop 330, Folio 498, Sets 80, Colors 90, `_trash` 80, `_stash` 594; Iconset, Typography, Sizes, Docs 0. The 27 dead styles: 0 layer readers. 36 leaving names have a target in `map.json`; three new code names take readers: `--kol-ui-icon`, `--kol-page-ground`, `--kol-status-starred`.
- Kept and listed, no code name to move to: `palette/ink` and `palette/yellow-ink` (the code computes tile ink from the fill; these two match it in all four modes), `slider-stops/line` (code draws `color-mix(ab-black 32%)` inline), `oq-inverse/40` (inverted tone hover, `color-mix` inline). `_stash` layers on brand, neutral and stash colours have no code target: they keep their colour, unbound.

### 1.2 — A named version of the file — ✅ built 2026-12-16
- Save a named Figma version, "before colour cut".
- **Acceptance:** the version is in the file's history.
- Measured: "before colour cut" saved, version id 2433487192069338427.

## W2 — Move the readers

### 2.1 — Layers — ✅ built 2026-12-16
- The 32 tile-ink layers on Atoms go to what the code draws there.
- The 5 second-accent layers on Molecules go to the starred colour where they are a star, else the one accent.
- The layers reading the 32 dropped names go to their target in the map.
- **Acceptance:** 0 layers outside the Colors page read a leaving variable.
- Measured: 0 on every live page. Moved on the masters: Atoms 63, Molecules 345, Organisms 7, Utilities 1, Modules 4. On the screens, only layers that set their own colour: Media 48 own and 86 instance overrides, Workshop 160 overrides, Folio 46 overrides; plus 35 overrides on Organisms, 4 on Utilities, 3 on Modules. 802 in all, 0 failed. `_stash`, `_trash` and Sets left alone (his ruling): their layers keep the colour, unbound. The 5 second-accent layers were star IconToggles and moved to `status/starred`.

### 2.2 — Variables and styles — ✅ built 2026-12-16
- The 12 variables that read a leaving one take their value from the code instead.
- The 27 colour styles on dead opacity steps go to `map.json` and leave with the variables.
- **Acceptance:** 0 variables and 0 styles read a leaving one.
- Measured: 0 and 0. The surfaces that aliased the old greys now hold the code's values; the 27 dead styles are gone (72 styles to 45).

## W3 — Cut and match

### 3.1 — Remove — ✅ built 2026-12-16
- Remove the first 190 and the 32, only after 2.1 and 2.2 read zero. They leave the file for good; the way back is the saved version or `variables.json`.
- Empty collections go too (`kol-brand-color`).
- **Acceptance:** about 190 colour variables left, none in a `_stash/` or `_retired/` group, none naming a colour the code does not have except those 1.1 listed.
- Measured: 222 removed, 193 left (kol-color 171, tone 11, base tokens 4, jacket 5, glass 2), 0 in `_stash/` or `_retired/`. `kol-brand-color` removed.

### 3.2 — Match the values
- Every colour that stays reads the code's value in all four modes: default and kolbox, light and dark. This carries the merged greys.
- Add the starred colour (`--kol-status-starred`).
- Every variable carries its code name.
- **Acceptance:** 0 values differ from kol-theme 0.295.0 in any mode; 0 variables without a code name, outside `jacket/*`.
- Not closed. Code names: met, 0 without one outside `jacket/*` (19 set). Values: 460 matched the code's root values; 59 set to them (black and white, the oq and oq-inverse steps that drifted, the tone collection per tone class, sheet accent, check and caret). What is left the code only sets inside a part or as a `color-mix`, so a root read can't give a value and nothing was guessed:
  - Set inside a part: `button/icon-pressed-fg` light and dark, `column-browser/chevron` kolbox, `account-chip/cut-color` kolbox, `avatar/ring` kolbox, `btn-split/fill` and `fill-filled`, `menu/bg`, `menu/icon-ink`, `media-picker/meta-ink`, `media/crumb-page` kolbox, `media/option-row-lead-ink`, `playback/scrub-thumb`, quicklook title and meta ink, `input/placeholder`.
  - Not set at the root at all: `option-row/*` light and dark, `doctabs/active`, `tree-row/field`, `oq-inverse/40`, `palette/ink`, `palette/yellow-ink`.
  - `color-mix`: `ui/*-tint` (4), `site-hero/overlay`, `overlay/scrim`, `column-browser/row-band`, tone outline hover border.

### 3.3 — The Colors page — ✅ built 2026-12-16
- Redraw it on what is left: surfaces, text, lines, accent, status, palette. Part colours are not listed on it.
- **Acceptance:** 0 swatches on a removed variable; one short frame per topic.
- Measured: 0. Section `01 Colors` (3546:3325): Surfaces 15, Text 9, Lines 5, Accent 6, Status 9, Palette 13 rows, on the util Header, Footer and Role row. The old section and the Themes section went to `_trash` as `_… (before colour cut)`.

## W4 — Close

### 4.1 — The Sets page — ✅ built 2026-12-16
- Its 20 sections move to `_trash` with the `_` prefix, and the empty page goes.
- **Acceptance:** no Sets page; 20 sections in `_trash`.
- Measured: 20 sections in `_trash` with the `_` prefix; the Sets page is gone. The `➤　Collection` chapter page is now empty.

### 4.2 — Other files — ✅ built 2026-12-16
- Read which leaving variables these use: `library--atlas`, `website--atlas`, `float--kol-ds-ui`, `iconset--kol-ds-ui`. Write the count per file here; changing those files is not in this plan.
- **Acceptance:** one number per file, or "cannot read" with the reason.
- Measured, layers on a leaving variable: `library--atlas` 0, `website--atlas` 0 (10012 bindings, all its own and atlas themes), `iconset--kol-ds-ui` 0, `float--kol-ds-ui` 0 on 10 of 16 pages; its Metric dashboard, ebook-web-style, folio-default, Ebook, `_trash-Ebook` and `_trash` pages cannot be read (the script stops with an unsupported-type error on them).

### 4.3 — Check and hand over — ✅ built 2026-12-16
- Count every layer, style and variable still on a removed colour, and run the invalid-assets check on the library. No full Figma audit (his word, 2026-12-16).
- He publishes the library.
- **Acceptance:** 0 layers, styles or variables on a removed colour (one count); invalid assets 0 before he publishes.
- Measured: 0 on every live page; invalid assets 0 unused, 0 corrupt (1487 components).

## PARKED

- The mono text styles on the old font: type, not colour. Its own job after this.
- The code's 71 part names where default and kolbox colour the same part differently: a design talk.
