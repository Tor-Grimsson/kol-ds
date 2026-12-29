# Plan — One build per control: geometry is the component's, a skin changes colour, font and radius

**Raised:** 2026-12-08, the media library session. Points verbatim: "these are the same components right? they should be, kolbox is correct", "these arent fixes you just overlaid kolbox colors on default", "we want things to match so theme changing isnt a problem", "button is build very differently?", "when I say built different thats what i mean, different padding, different icon size. etc.", "that affects all controls right?", "can we make a plan for the whole operation?".
**Status:** W1 to W5 built 2026-12-08, not published. Open: W6 (Figma, parked); the showcase and the apps were measured, kol-fxr was not opened. Built today, before this plan: Default's three colour roles and the media page's tool groups, bucket split and Skin track (see "What is there today"). Open: everything below.
**Shape:** W › phase › list.
**Laws carried:** themes are values only (ARCHITECTURE 8); Tailwind first; never touch copy; smallest change; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; no publish.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## The rule

A control has ONE build. Height, padding, gap, icon box, border width, hit area and the shape of its states belong to the component and are the same in every skin. A skin sets colour, font (family, size, weight, tracking) and radius, nothing else. Width may differ only as far as the font makes it.

## What is there today (read 2026-12-08)

- Kolbox's rules set 247 geometry variables across 37 families and 101 raw layout properties, beside 488 colour, font and radius values. The largest: Input 34, Button 31, Menu 29, OptionRow 11, ToggleSwitch 11, Label 10, Kbd 9, Slider 8.
- Measured on the media page: Button sm is 24 high in both, but Kolbox pins the height with 0 padding and a 16 icon, Default pads 3 px around a 16 line with a 1 px border and a 14 icon. ToggleSwitch sm is 12 high on Default and 24 on Kolbox.
- Kolbox sets 164 per-component colour variables that base rules read. On Default each falls to its own typed fallback, and 49 have none.
- Built today: `--kol-ui-field`, `--kol-ui-field-strong` (oq-12, his ruling) and `--kol-ui-line` exist on Default; the icon ButtonGroup, the bucket ButtonSplit and TabsRow's sm track draw one build in both skins and read the roles. The Default-only media block is in `_local/retired/173-default-media-explorer-overrides/`.

## W1 — The measure

### 1.1 — One script measures every control in both skins — ✅ built 2026-12-08
- BUILT: `scripts/measure-skins.mjs` (showcase running, `node scripts/measure-skins.mjs <url> --out <file>`). Baseline 1130 differences: Button 263, Input 374, Dropdown 151, Toggle 187, Rest 155 (`_local/trash/181-skin-measure/baseline.json`).
- A Playwright script opens the showcase page of each control, in each size, on Default and on Kolbox, and writes one JSON: height, padding, gap, border width, icon box, hit area.
- It prints the differences per family. This is the acceptance tool for every phase below, and its first run is the baseline.
- **Acceptance:** the script runs clean on both skins and its baseline lists a difference count per family; the count for the three families built today is 0.

## W2 — The rulings — ✅ ruled 2026-12-08

### 2.1 — Which build wins where the two differ — ✅ ruled 2026-12-08
- RULED: Kolbox's geometry is the one build everywhere; the button icon beside a label is Kolbox's 16; ToggleSwitch is Kolbox's 24. Approved as proposed.
- Default assumption from "kolbox is correct": Kolbox's geometry becomes the one build (pinned height, 0 vertical padding, no border on the cell). He confirms or names the families where Default's wins.
- Button's icon beside a label: Kolbox 16, Default's ladder 14 at sm. One number per size, his call.
- ToggleSwitch: 12 high (Default) or 24 (Kolbox).

### 2.2 — What counts as the skin's — ✅ ruled 2026-12-08
- RULED: colour, font including size, and radius. Approved as proposed.
- Proposed: colour, font family, font size, weight, tracking, radius. Font size moves text width, which is accepted.
- Filled against outlined (the Dropdown) is colour: the same border, drawn clear or visible. He confirms.

### 2.3 — The size ladder against Kolbox's one size — ✅ decided 2026-12-08 (his "I need you to make logical decisions and finish the plan")
- Found by the baseline: Kolbox's Button ignores the size prop. xs, sm and md are all 24 and lg is 32, where Default's ladder is 22, 24, 32 and 39.
- "Kolbox's geometry everywhere" read to the letter would make every md button on every Default site 24. 4.1 does not start before he rules.
- RULED ("ok"): the ladder is the component's and holds in both skins, built Kolbox's way (pinned height, 0 vertical padding, no border). Kolbox's apps ask for sm where they want 24.
- COUNTED after the ruling: kol-fxr, the Kolbox app, imports KOL's Button and has 341 buttons with no size (72 with one). Each would grow from 24 to 32 on its next package bump; this repo has 64 more inside components.
- Re-proposed: the ladder holds in both skins, and a button with NO size takes the skin's one control height (`--kol-ctl`, which exists: Default 32, Kolbox 24). Density becomes the fourth thing a skin may set. 4.1 waits for his word.
- DECIDED: density is the skin's, as ONE ladder. A skin may set the four control heights (`--kol-ctl-xs/sm/md/lg`) and the glyph sizes that go with them, the way the coarse pointer already re-maps them. Kolbox's ladder is 24, 24, 24, 32, so no Kolbox button moves and kol-fxr changes nothing.
- No component reads a height of its own from a skin: every control reads the ladder. The measure counts a height as the same when both skins draw the same rung.
- The glyph follows the cell: solo 12, 16, 20, 24 and beside a label 10, 16, 16, 18 for cells of 22, 24, 32 and 40. Default's sm beside a label goes 14 to 16 (his 2.1 ruling).

## W3 — The colour roles, finished

### 3.1 — Every Kolbox-born colour reads a role on Default — ✅ built 2026-12-08
- The 164 component colour variables fall to `--kol-ui-field`, `--kol-ui-field-strong`, `--kol-ui-line` or an existing surface or ink, never a typed one-off. The 49 with no fallback go first.
- Any further role Default lacks (track, selected, canvas, tooltip, well) gets a Default value read off Default's own controls, proposed to him as one list before it is set.
- **Acceptance:** a script finds 0 base-rule reads of a Kolbox-set colour variable without a fallback, and 0 fallbacks that are a literal colour.

## W4 — One build, family by family

Each phase: move the geometry out of Kolbox's rules into the component's base rule, leave Kolbox its colour, font and radius, retire what falls out, update the inventory and the size lookup.

### 4.1 — Button, ButtonSplit, ButtonGroup (31) — ✅ built 2026-12-08
- **Acceptance:** W1 reports 0 geometry differences for the family at xs, sm, md and lg; Kolbox's own measurements do not move.

### 4.2 — Input, Textarea, Label (48) — ✅ built 2026-12-08
- **Acceptance:** as 4.1.

### 4.3 — Dropdown, Menu, MenuItem, OptionRow (44) — ✅ built 2026-12-08
- The Dropdown's chevron is Kolbox's in every skin: a 12 box with the 8 glyph (his "does that also adress the chevron size in dropdown default to match kolbox size?"). Default draws it at 16 today.
- **Acceptance:** as 4.1.

### 4.4 — ToggleSwitch, ToggleCheckbox, Slider, SegmentedToggle, TabsRow (28) — ✅ built 2026-12-08
- **Acceptance:** as 4.1.

### 4.5 — The rest: Kbd, Tag, Tooltip, Breadcrumb, Modal, rows and the media and playback parts (about 96) — ✅ built 2026-12-08
- **Acceptance:** as 4.1, and W1's total across all families is 0.

## W5 — The gate

### 5.1 — A skin cannot set geometry again — ✅ built 2026-12-08
- A `pnpm validate` gate reads the theme CSS and fails on a geometry variable or a raw layout property inside a `[data-theme-variant]` rule. Rulings from 2.1 that keep a difference are listed in it by name.
- **Acceptance:** the gate is green on the finished tree and red on a test rule that sets `--kol-btn-py` under Kolbox.

## W6 — Figma — PARKED: code first

### 6.1 — The library follows the one build — PARKED: after W4, and the library still has sm at 26
- The Default and Kolbox masters are measured against the code and brought to the one build.

## How it closed (2026-12-08)

- Measured: the five families 1129 to 0, every showcase preview 0; Kolbox against the baseline moved in one place, a Dropdown at lg (24 to 32, as its Button).
- Named exceptions: Tag's box stays the skin's (fxr's chip against a four-size pill); the line a skin draws or leaves out on XYPad and ColorSwatch; ParallaxShelf is left out of the measure because it moves.
- Decided on the way: Input lg is Kolbox's 44 in both skins; IconFrame, SegmentedToggle and MenuItem stay on the fixed ladder, so they are the same in both and Kolbox's do not move; `ADJACENT` stays 14 at sm for every reader but Button.
- Not done here: kol-fxr was read for its counts only and never opened in a browser; nothing is published.
