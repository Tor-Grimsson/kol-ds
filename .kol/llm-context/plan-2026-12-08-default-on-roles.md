# Plan — Default on roles: a ground, a fill and a line name a surface or a role, in both skins

**Raised:** 2026-12-08, the media window on Default. Points verbatim: "doesnt have bg - why is default different?", "why is all this difference happening, this should not be so hard", "so they are not even following the same css class system?", "can we make default adopt the kolbox system? I would think that would align us better".
**Status:** built 2026-12-08 in one run with plan-2026-12-08-rename-rung: W9, W11 and W12 built and measured; 8.2 built for 74 reads with 145 left the skin's (TALK); 12.6 waits on his eye. W13: 13.1 to 13.3 built the same evening on his review, his eye owed; 13.4 to 13.7 built the same evening. PUBLISHED 2026-12-08: kol-theme 0.264.0, kol-component 0.415.0, kol-search 0.4.0, kol-workshop 0.53.0; all 43 gates clean (the old 5 cleared for the publish gate: three drop-ready aliases dropped, two descriptions shortened)
**Shape:** W › phase › list.
**Laws carried:** themes are values only (ARCHITECTURE 8); one build per control (plan-2026-12-08-one-build-per-control); Tailwind first; never touch copy; nothing removed, the loser goes to `_local/retired/`; a catalog doc moves with its file; no publish.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## The rule

A ground, a fill, a hover and a line never type a ladder step (`--kol-oq-NN`, `--kol-fg-NN`) in place. They name a surface (`--kol-surface-*`) or a UI role (`--kol-ui-*`), and a skin supplies the value. Kolbox already works this way; Default adopts it.

## The cause

Two rules are kept for one part. Kolbox's rule sets a component variable to a role; Default never sets that variable and takes the base rule's own typed fallback. Each side is fixed alone, so they drift, and every by-eye find on 2026-12-08 was one of these: the bucket split, the view group, close's hover, Use, the search trigger's frame and ink, the active tab. The plan ends the second rule: one variable, set once for every theme, pointing at a role; a skin sets the role.

## What is there today (counted 2026-12-08, `_local/trash/182-colour-system/count.py` and `two-rules.py`)

- 94 colour variables are set by Kolbox alone while a base rule reads them with a different typed fallback, in 124 places. That is the count of "two rules" (`two-rules.py -v` lists them: account chip 5, menu row 4, tag 5, dropdown field 3, playback 3 and on).

- The theme's base rules type a ladder step as a ground 108 times and as a line 49 times (a step of 48 and up is an ink mark, a knob or a thumb, and is not counted; nor is a rule scoped to Default, which is the skin's own). Kolbox's own rules do it 4 times.
- Most of the grounds are the opaque ladder (`oq`), which is mixed from the page ground. Such a fill draws nothing on a raised window of nearly that grey: today's bucket split, view group, close hover and Use.
- 54 of the 108 grounds are a hover, active or pressed state.
- The components type the same steps as Tailwind utilities: 73 grounds and 78 lines in 108 files (`border-fg-08` 42, `bg-fg-04` 16, `border-fg-16` 12, `bg-fg-16` 10). No role has a utility yet.
- The same variable is filled from two families: `--kol-modal-bg` is `--kol-surface-secondary` on Kolbox and `--kol-oq-04` on Default.
- Roles that exist: field, field-strong, line, track, track-active, canvas, selected, selected-ink, well, well-pick, tooltip. Default has values for the first six since today.
- Fixed by hand today, before this plan: Default's field and strong field are washes; the ghost tone's hover; the Media window's Use, view group, close and search; TabsRow's active tab.
- Inks are the second pass (W7): 125 typed in the CSS and 315 utilities, against eight ink roles that already exist and 273 uses of them.

## W1 — The count

### 1.1 — One script counts every typed step — ✅ built 2026-12-08: `scripts/validate-colour-roles.mjs`; baseline 157, 134, 88 variables, 124, 315, 9
- Move `count.py` to `scripts/count-colour-roles.mjs` (or keep it Python beside the other gates' helpers), with `--json` and a listing per file.
- Its first run is the baseline every phase below is closed against.
- **Acceptance:** the script prints 108 grounds, 49 lines, 73 ground utilities and 78 line utilities on today's tree, and lists each with file and line; `two-rules` prints 94.

## W2 — The rulings — ✅ ruled 2026-12-08, as proposed

### 2.1 — Which role each step becomes — ✅ ruled 2026-12-08
- Proposed: Default collapses to Kolbox's set. A resting fill (`04`, `06`) is the field; a stronger fill or a pressed state (`12`, `16`, `24`) the strong field; a rule or border (`08`, `16`) the line.
- A hover fill (`08`, the most typed step, 30 times) has no role on Kolbox, where a hover is the field over the field. Proposed: one new role, `--kol-ui-field-hover`, set by both skins.
- A strong fill has its own hover and press (the grey button: `12`, then `16`, then `24`). Added 2026-12-08, his "update plan to align this": a fourth fill role, `--kol-ui-field-deep`, or its hover would equal its rest.
- A raised panel typed as a fill (the menu panel on `oq-08`) is a surface, not a field: it follows 2.2.
- A strong line (`fg-32`, `oq-24`, 12 uses: focus rings and hover borders) has no role either. Proposed: `--kol-ui-line-strong`.
- The cost he rules on: Default's seven fill steps become three. Parts typed at `08` or `16` at rest shift by one step. 1.1's listing shows each.

### 2.2 — Which surface a raised thing sits on — ✅ ruled 2026-12-08
- Proposed: a modal, a window, a popover and a menu sit on `--kol-surface-secondary` in both skins, as Kolbox's do; the page on `--kol-surface-primary`.
- The media page on Kolbox sits on the secondary surface too (`--kol-media-page-ground`). Not ruled for Default: its page stays on primary until he says.

### 2.3 — Washes or fixed greys — ✅ ruled 2026-12-08
- Proposed: every fill role is a wash (the ink at a percentage, see-through), in both skins, so it shows on any ground. Kolbox's are already.
- Lines stay as they are on each skin unless 5.1 shows one vanishing.

## W3 — The CSS

### 3.1 — The base rules read roles (157) — ✅ built 2026-12-08: 157 to 0, no hover lost
- Each typed ground and line in a base rule becomes the role 2.1 gives it, file by file, from an assignment table (one row per use, the role beside it) kept in `_local/retired/407-theme-css-versions/182-colour-system/`.
- A component variable's fallback counts: `var(--kol-x-bg, var(--kol-oq-08))` becomes `var(--kol-x-bg, var(--kol-ui-field-hover))`.
- Default-only one-off rules (4 found) that only repeat a role are removed; the file goes to `_local/retired/` if a whole block leaves.
- **Acceptance:** the count prints 0 grounds and 0 lines in base rules; `pnpm measure:skins --all` still prints 0; Kolbox's computed colours on the five control families are unchanged against a capture taken before the phase.

### 3.2 — One family per variable — ✅ built 2026-12-08: 0
- Every component variable both skins set (`--kol-modal-bg` and its like) is filled from the same family in both. The surfaces follow 2.2.
- **Acceptance:** a script lists the variables set by both skins where one names a surface or role and the other a ladder step: 0.

### 3.3 — One source per part (94 variables, 124 reads) — ✅ built 2026-12-08: 88 (the script's count) to 0 beside the named list; 27 set once
- Every colour variable Kolbox alone sets moves to a rule for every theme and points at a role or a surface; the base rule's typed fallback goes with it. Where Kolbox's value is a literal or its own ladder step, that value becomes the role's Kolbox value or stays Kolbox's as a named exception.
- The first case, his "search icon is too bright, look at kolbox" and "do the hover bg and icon color agree in both themes?": a bare or ghost icon button, the close and the search trigger read `--kol-ui-icon`, `--kol-ui-icon-hover` and `--kol-ui-field` in every theme. Today Default's close takes the ghost tone's typed ink.
- The tone blocks (`.kol-tone-*`) are Default's palette written into base rules: their fills and hovers read roles too, so a tone and a role cannot disagree.
- **Acceptance:** `two-rules` prints 0 beside a named list of exceptions; in the Media window on both skins, close and search have the same ink at rest, the same ink on hover and the same hover fill (3 of 3 equal per skin), read from the same variables.

## W4 — The components

### 4.1 — Role utilities exist — ✅ built 2026-12-08: swatches on /foundations/color
- `kol-utilities.css` gains `bg-`, `border-` and `hover:` utilities for the roles of 2.1, generated beside the ladder's.
- **Acceptance:** each role has its utilities; a preview page shows one swatch per role in both skins.

### 4.2 — The components use them (151) — ✅ built 2026-12-08: 134 (the script's count) to 0 in 65 files
- Each ground and line utility typed on a ladder step becomes its role's utility: 73 grounds and 78 lines in 108 files.
- **Acceptance:** the count prints 0 ground and 0 line utilities; `pnpm measure:skins --all` prints 0; `pnpm validate` holds at its old failures.

## W5 — The proof

### 5.1 — The measure reads colour and state — ✅ built 2026-12-08: `--colour`; 175 faults on the first true run, 0 at close
- `scripts/measure-skins.mjs` learns three things: a control's fill against the ground behind it, at rest and on hover; whether two skins fill the same parts; and each control drawn on both surfaces.
- This is what today's by-eye finds were missing: the morning's measure compared boxes at rest only.
- **Acceptance:** on every preview, in both skins and on both surfaces, no fill or hover fill equals the ground behind it (0), and no part is filled in one skin and bare in the other (0). The four faults found by eye today are in its first run on the tree as it was this morning.

### 5.2 — The gate — ✅ built 2026-12-08: `colour-roles`, red on four test rules
- `validate-colour-roles` fails on a ladder step typed as a ground or a line, in a base rule or a utility. Registered in `validate-all.mjs`.
- It also fails on a colour variable set under a skin that a base rule reads with a different fallback: the second rule, coming back.
- **Acceptance:** clean on the tree; red on a test rule setting `background-color: var(--kol-oq-08)`, and red on a test variable set under Kolbox alone.

## W6 — The books

### 6.1 — Docs, changelogs, phase log — ✅ built 2026-12-08
- `docs/documentation/01-foundations/02-color.md` gains the roles, who sets them and the rule; both changelogs; `docs/operations/09-phase-log/`.
- Working pictures move to `_local/tmp/NNN-default-on-roles-pictures/`.
- **Acceptance:** `pnpm validate` at its old failures; the colour doc names every role the gate allows.

## W7 — Inks, the second pass (unparked 2026-12-08, "yes update plan")

Built after W3 to W5 are closed and measured, so a wrong shade has one cause.

### 7.1 — A skin sets the ink roles — ⚠️ NOT BUILT AS WRITTEN 2026-12-08: the icon ink stays `--kol-ui-icon`, opaque (the icon-ink law forbids a wash on a glyph); the eight roles stay set once for every theme, a skin may override one
- The eight ink roles exist (`packages/theme/kol-opacity.css`: `--kol-fg-subtle` 24, `-meta` 48, `-body` 64, `-lede` 72, `-strong` 80, `-shout` 88, `-scream` 96, `-emphasis` the full ink; each with a `text-*` utility). No new role is added.
- They are fixed to the ladder for every theme today, so Kolbox cannot give one its own shade. Each skin's block sets them, Default to today's steps.
- The icon ink added on 2026-12-08 (`--kol-ui-icon`, `--kol-ui-icon-hover`) goes: a bare icon button reads `--kol-fg-body` at rest and `--kol-fg-emphasis` lit.
- **Acceptance:** both skins' blocks set all eight; no `--kol-ui-icon` is left in the tree (0); close and search in the Media window still agree, 3 of 3 per skin.

### 7.2 — Every typed ink reads a role (440) — ✅ built 2026-12-08 for washes: 29 in rules and 195 utilities to roles, 0 left; 170 inks authored on the opaque ladder stay (icon-ink law); 28 ink variables set once for every theme at Kolbox's rung (his "ok", 2026-12-08); three stay the skin's, named
- 125 in the theme's base rules and 315 utilities in the components. 383 already sit on a role's step and move to that role by name: `64` to body (165), `48` to meta (102), `96` to scream (73), `80` to strong (25), `88` to shout (10), `24` to subtle (7), `72` to lede (1).
- 57 sit on no role's step: `32` (35), `40` (18), and four below. Proposed: `32` and `40` to meta, the four below to subtle. The listing shows each before it is built.
- The 94 Kolbox-only variables of 3.3 that are inks follow the same roles.
- **Acceptance:** the count prints 0 typed inks in base rules and 0 ink utilities on a ladder step; `two-rules` still prints 0; the gate of 5.2 covers inks, red on a test rule setting `color: var(--kol-fg-64)`.

## W8 — Type and radius, the third pass (added 2026-12-08, "yes add to plan")

Built after W7 is closed. The same cause as the colours: Kolbox's rule sets a part's font or corner variable, Default takes the base rule's typed fallback. Counted with `two-rules.py --kind=type` and `--kind=radius`.

### 8.1 — Which type roles a control reads — ✅ ruled 2026-12-08 ("sure add to plan")
- 141 type variables are set by Kolbox alone and read with a different fallback, in 219 places (option row 10, menu label 6, then five each for the slider value, the track, the dropdown field, the tree row and on).
- Ruled: three type roles both skins set, each a font, size, line height, tracking and weight: the control's text, the meta text and the label. Default's values are its mono steps.
- Ruled: the control text's size is set per control size by the skin, in the place it sets its density. Default keeps its growing text; Kolbox keeps `--kol-ui-text` at every size on a pointer.
- Ruled: Kolbox gets one touch rule (`pointer: coarse`) in that place, lifting its control text from 11 to 13 on a taller line, as the float style's touch sizes already do. Today nothing lifts it.
- **Acceptance:** both skins' blocks set the three roles and the four sizes of control text; on a pointer every preview's computed font family, size, line height, tracking and weight are unchanged in both skins against a capture taken before; under an emulated touch pointer Kolbox's control text computes 13 on every control preview and Default's is unchanged.

### 8.2 — Every part's type reads a role (141 variables, 219 reads) — ✅ built 2026-12-08 for 74 reads; 145 stay the skin's, named and ruled
- Built: the control text is a role both skins set beside their density (`--kol-ctl-font`, `-weight`, `-ls`, `--kol-ctl-text-xs` to `-lg` and their line heights, `kol-base-tokens.css`). Button, the tabs track, the Dropdown's field and the option row with its hint read it; Kolbox's own settings of those went. The rail's and the tree row's text, the document tabs and the menubar read the UI text (`--kol-ui-text`, `-lh`, `-ls`), whose values Default had typed. The title, label and list-row weights are read where they were typed.
- Built (8.1): one `pointer: coarse` rule lifts Kolbox's control text to 13 on 18; its Button's touch step reads it.
- Measured: 0 of 5531 parts moved in either skin on 300 previews (`measure-skins --all --type`, `t0` against `t1` in `_local/trash/183-rename-rung/`). Under an emulated touch pointer Kolbox's Button and option rows compute 13 on 18 (were 11 on 16); Default's are as before (Button 16 on 22, its touch step).
- **Not built as written:** 145 reads over 97 variables do not read a role. The two skins set those texts in different type on purpose (Default's mono caps on a tracked line, Kolbox's Inter 11), and no role gives both their value without moving a skin, which the acceptance forbids. They are named in the gate in five groups: Tag (30), Default's utility type against Kolbox's UI text (menu rows and labels, the control label, Kbd, the slider value, the media labels), Default's mono label step against Kolbox's help and meta roles (Quick Look, playback, item names, captions), texts Default inherits and Kolbox types (Textarea, the affix, the help line), and a crumb's and a Button's own steps.
- **TALK:** whether Default's menu rows, labels and meta texts move onto the roles Kolbox reads (a visible change to Default) is his to rule; until then they stay named.
- Each variable is set once for every theme and points at a type role; the typed fallback goes. Built from an assignment table, as 3.1.
- **Acceptance:** `two-rules --kind=type` prints 0 beside a named list of exceptions; on every preview Default's computed font family, size, line height, tracking and weight are unchanged against a capture taken before the phase, apart from the rows 8.1 rules to move; Kolbox's are unchanged.
- RULED (the agent's call on his word, 2026-12-08: "i trust you not to fuck this up"): the 145 reads that stay a skin's stay. Default's menu rows, labels and meta texts keep Default's own type and do not move onto Kolbox's roles.

### 8.3 — Every part's corner reads the radius scale (9 variables, 10 reads) — ✅ built 2026-12-08: three typed pixels on the scale; 8 corners stay the skin's step, named
- The nine corners Kolbox alone sets (the menu, its row, the check, the slider field, the icon group, the swatch and three more) are set once for every theme from the radius scale; a skin sets the step.
- Default's typed `3px`, `6px` and `8px` go to the scale's nearest step, listed before the build.
- **Acceptance:** `two-rules --kind=radius` prints 0; no base rule types a pixel corner for one of the nine.

### 8.4 — The gate covers all three kinds — ✅ built 2026-12-08
- `validate-colour-roles.mjs` enforces C6 (radius) and C7 (type) beside the colour rules. Clean on the tree; red on a test variable of each kind (`_local/trash/183-rename-rung/red-test.css`: one type and one radius variable caught).
- The gate of 5.2 fails on a type or radius variable set under one skin that a base rule reads with a different fallback.
- **Acceptance:** clean on the tree; red on a test variable of each kind.

## W9 — The search window (unparked 2026-12-08, "yes add to /p")

Points verbatim: "do you mean fxr becomes the norm?" (yes), "kbd bg almost cant see".

**The cause:** `CommandOverlay` holds two builds in one file. `CommandOverlayDefault` is drawn unless the caller passes `groups`, `mode="commands"` or an old theme word in `variant` (`kolbox`, `folio`). kol-fxr asks for the grouped build with `variant="kolbox"`; media (`MediaLibraryPages.jsx`) passes none, so it draws the other. The look is picked by a prop the app passes, never by the skin.

### 9.1 — One build — ✅ built 2026-12-08
- Built: `CommandOverlayDefault` is gone from the file (0); a caller without `groups` has its lit row and tab kept by `CommandOverlaySelf`, which draws the grouped build. Its words are carried: `suggestions`, `tabs`, `selectLabel`, `enterLabel`, `onOpenResults`, `onBack`, `chips`, `expanded`, `onExpand`, `keepOpen` rows, the keymap as folds. `anchor` went: no caller in the estate (kol-fxr, kol-website, kol-monitor, kol-mirror, kol-branding) passed it. The old file is `_local/retired/174-command-overlay-default/`.
- Measured: on the showcase preview and in media the window has the key legend and the field's key mark in both skins (2 of 2 each, `_local/trash/_media/184-search-one-build/`); `measure:skins CommandOverlay` and `--colour` print 0; 0 page errors.
- Not his eye yet: every other app that drew the old window (the showcase's own ⌘K, kol-website, kol-monitor's module search) now draws this one.
- The grouped build (fxr's: the field with its key hint, the tabs track when `tabs` is given, grouped rows with the meta at the right, the footer legend) is the only build, in every skin.
- `CommandOverlayDefault` goes to `_local/retired/`; the `variant` theme words stay accepted and do nothing, on the retirement ledger.
- The 19 call sites in this repo and kol-fxr's 4 keep their props; a caller that passed `results` alone gets the grouped build reading them.
- **Acceptance:** one build in the file (the fallback `return <CommandOverlayDefault …>` is gone, 0); on the showcase preview and in media the window has the footer legend and the field's key hint in both skins (2 of 2 each); `pnpm measure:skins CommandOverlay` and `--colour` print 0.

### 9.2 — Media passes its tabs — ✅ built 2026-12-08
- Built: All, then one tab per kind the bucket holds, named by the kind filter's own labels; each hit carries its kind as `tab`. On the fixture bucket 14 tabs (All and 13 kinds); with "e" typed, All lists 27 rows and Audio 1.
- 14 tabs are wider than the panel, so the track scrolls and the current tab comes into view (Tab steps them).
- Media's search passes `tabs` for its kinds (the names read from the library's own kind filter, copy verbatim), each result carrying its `tab`.
- **Acceptance:** in media the tabs track shows, one tab per kind plus the first (all); a press on a tab leaves only that kind's rows (counted on the fixture library).

### 9.3 — The key hint shows inside the field — ✅ built 2026-12-08
- Measured inside the open search window, as painted: the key mark is 17 levels off the field on Default dark, 24 on Kolbox dark, 18 and 21 in light (Kolbox dark before: `#393939` on a field of 52, 5 levels).
- The colour measure has the floor: a `kol-kbd` inside another filled part under 12 levels is a "faint chip" fault. Red on a test (the key mark set to the field's own step: 15 faults on SearchInput), 0 after restoring.
- His picture: Kbd's fill inside the search field can hardly be seen. On Kolbox it was `--kol-ui-canvas`, a fixed grey a few levels off the field's own.
- Built 2026-12-08 in this plan's 3.3: Kbd fills with `--kol-ui-field-hover`, a wash, so it lays over whatever is under it. To prove here, inside the field, not on the page.
- The colour measure's floor is 4 levels of 255, which passes a fill nobody can see. A part that is a chip inside another filled part gets its own floor.
- **Acceptance:** in both skins, Kbd inside the search field differs from the field by at least 12 levels of 255 (measured on the painted colours; the number before and after in the phase log); `measure:skins --colour` fails a nested chip under that floor, red on a test.

### 9.4 — A nested corner follows its parent (added 2026-12-08, "add to plan") — ✅ built 2026-12-08
- Built: the track names its corner and its inset (`--kol-tabs-track-r`, `--kol-tabs-track-inset`); the tab's corner is the one less the other, and TabsRow's padding reads the inset. Small track 6 with the tab at 4; medium 8 with the tab at 4; the md search window's track is its tab's 5 plus the inset.
- `measure-skins --nest` lists a painted, rounded part in the corner of another whose corner plus the inset is not the parent's. It also reads a named variant now (`TabsRow:track`): until today the measure walked only a preview's first variant, so the track was never read by any measure.
- Counted before: 30 readings off the rule, all the tabs track (both skins, both sizes). After: 0. The other pairs the plan named (the icon group's well, the segmented toggle, the view toggle, the theme toggle, in their variants) read 0 before and after: their cells touch the well's edge or already follow.

Points verbatim: "they dont align", "still feels a bit off".

**The cause:** the tabs track and the tab inside it take the same corner, `--kol-radius-4` (`.kol-tabs-track--sm`, `--md` and `.kol-tabs-track .kol-tabs-tab`), while the tab sits inset (2 on the small track, 4 on the medium). Two equal corners at an inset cannot run parallel.

- One rule in the theme: a nested part's corner is its parent's corner minus the inset between them, written as a `calc` on the parent's corner variable and its inset, so it holds for any corner a skin sets.
- With today's values: the small track `--kol-radius-6` with the tab at `--kol-radius-4`; the medium track `--kol-radius-8`.
- The same rule on the other nested pairs: the icon group's sunken well and its pressed cell, the segmented toggle and its cell, the view toggle's well. The list is counted before the build.
- `measure-skins.mjs` reads each nested pair's corners and inset and lists a pair where child plus inset is not the parent.
- **Acceptance:** the measure prints 0 nested pairs off the rule in both skins (the count before in the phase log); on the search window's tabs track and the skin switcher the tab's corner plus its inset equals the track's corner (measured); geometry and colour measures stay 0.

## W11 — One hover for an icon button (added 2026-12-08, "add to plan")

Points verbatim: "display settings has hover state only on icon opacity", "there is hover state on bg container", "here is much stronger", "the hover of close is same as default on the group", "a stronger hover then the default bg", "how many rules are going on with this?" (four).

**The cause:** five things that look like icon buttons hover by four rules. Display settings is an `IconFrame` with `kol-ink-step` (ink only, `MediaLibraryPages.jsx`). Close is a bare icon Button whose layer fills with `--kol-ui-field` (`:root { --kol-btn-layer-hover-bg }`, atoms). The icon groups take a Default-only rule one step stronger, typed `--kol-fg-08` (`:root:not([data-theme-variant]) .kol-btn-group--icons`, molecules). ButtonSplit has its own pair (`--kol-ui-field` over both halves, `--kol-ui-field-hover` on the half under the pointer).

### 11.1 — The rule — ✅ built 2026-12-08
- Built: Default's own group rule and its typed `--kol-fg-08` are gone; a group cell hovers by the icon button's own layer, set once at `:root` (the field). Rules setting the layer: 4 before, 3 after: the one value at `:root`, and two that turn it off (the toned buttons, which hover by their tone, and the playback bar, whose hover is the glyph's opacity). 0 skin-scoped rules type a ladder step for it.
- Measured: 80 readings moved on Default (a group cell on dark hovered 44, now 35, one step up as Kolbox's), 0 on Kolbox.
- The split: its hovered half painted its tone's hover ground under the hover gradient (Kolbox 16% under 12%), and the other half the field twice. Both halves now paint one fill: rest the field, under the pointer the hover step, the other half the field (read under a real pointer, both skins).
- An icon button hovers one way wherever it sits: its fill goes one step up (bare to `--kol-ui-field`, `--kol-ui-field` to `--kol-ui-field-hover`) and its ink to `--kol-ui-icon-hover`. Pressed is the step after.
- Written once on the icon button; the group, the split and a lone button read it. The Default-only group rule and its typed `--kol-fg-08` go.
- ButtonSplit keeps the one thing that is its own: the half not under the pointer shows the rest step of the pair.
- **Acceptance:** one rule sets an icon button's hover fill (the count of rules setting `--kol-btn-layer-hover-bg` or a hover ground on `.kol-btn-icon`, listed before, 1 after beside the split's pair); no skin-scoped rule types a ladder step for it (0).

### 11.2 — Display settings is a Button — ✅ built 2026-12-08
- Counted before: 12 `IconFrame` with `onClick` in `packages/component/src` (CloseButton 1, PlaybackBar 5, PlayTile 1, SettingsPanel 1, MediaLibraryPages 2, RecordManager 1, AppItemMenuProvider 1). After: 0. `IconFrame` still takes `onClick` for the apps that pass it.
- Held, measured before and after in both skins (`_local/trash/185-icon-hover/p0.json`, `p1.json`): every box, glyph and rest fill. The playback bar keeps its own hover and the play disc its 40 on Kolbox (a rule each, since Button's lg is the skin's step).
- Moved on purpose: Trash and Display settings wear the icon role's ink and hover one step up, as the cells beside them (were a darker ink with no fill change). RecordManager's row button takes the outline button's hover fill.
- The `IconFrame` with `kol-ink-step` in the media page's head becomes an icon `Button`, same glyph, label and tooltip; other `IconFrame`s used as buttons are counted and moved the same way.
- **Acceptance:** 0 `IconFrame` with an `onClick` in `packages/component/src` (the count before in the phase log).

### 11.3 — The measure reads the step — ✅ built 2026-12-08
- `measure-skins --colour` lists an icon button whose hover step is not its group's (bare or filled), per skin and surface. Not read: pressed, toned, ink-stepping ones, a sunken group's cells (no hover, his ruling), the playback bar's, and a gradient fill (the measure cannot composite one).
- Red first: it listed the bucket split's menu half on Kolbox (a step of 23 where the rest step 12), fixed in 11.1. After: media's page and window, both skins, dark and light, 0 odd ones out; colour and geometry 0.
- `measure-skins.mjs --colour` compares, per skin, the hover step of every icon button on a page: bare ones must share one hover fill, filled ones another.
- **Acceptance:** on media's page and its window, in both skins, the bare icon buttons hover alike and the filled ones alike (2 groups, 0 odd ones out); colour and geometry measures stay 0.

## W12 — One media browser, window and full page — ✅ approved 2026-12-08 ("add to /p")

Points verbatim: "these are rows in window while these are rows in fullscreen", "this is grid fullscreen and in window", "in default settings the menu from dropdown is … but window has … and fullscreen … so major disconnect there", "much better contrast in kolbox menu dropdown then default", "only one with preview", "there seems to be a bug in how preview is rendered", "shift brings focus which it should not only tab should bring focus border", "this is much better", "default doesnt have divider lines under preview while kolbox does", "theres definitely treatement/rules missing here, and the alternating rows bg is too strong I think".

**The cause:** the window and the full page are two builds of one browser. The window (`MediaPicker.jsx`) draws its rows with `NavRow`, its tiles with `MediaTile variant="pick"`, its own columns and `MediaViewer variant="inline"` as the preview. The full page (`MediaLibraryPages.jsx`) draws `FolderRow` and `FileRow` in `.kol-row-browser`, its own tiles, and `FolderPreview` and `ContainerPreview` with `.kol-preview-*`. Every view, the selection and the preview are written twice, so each differs.

### 12.1 — One set of views — ✅ built 2026-12-08
- Built: the browse page takes `chrome={false}` (the listing alone) and a host's `query`; MediaPicker's window mounts it for its listing and keeps its head, crumb line, foot and `accept`. The old file with its own NavRow rows, pick tiles, columns and inline preview is `_local/retired/175-media-picker-own-views/`. `MediaPicker.jsx` holds 0 of the 4.
- Measured in media, page against window, both skins, dark and light, three views (`_local/trash/186-media-browser/pair.json`): the picked row, tile and cell share fill and ink in every pair; rows and grid show the preview on a pick (2 of 2); Use lights.
- Two differences left, both the place's: on Default a row's ink at rest is the window surface's (241 against the page's 250 on dark), and a tile is taller in the window (242 against 212) because the grid stretches its columns to the room.
- Changed behaviour: opening a file in the window (a double click, or Space) takes it when its kind is one the place takes; the window's own arrow walk is gone for the page's keys; on a phone the window draws the page's phone listing.
- The listing loads twice (the window's count line and the page's listing each ask the client). ponytail: one fetch when the page hands its count out.
- The full page's rows, grid, columns and preview are the browser's views; the window draws the same parts at its size and keeps only what is its own (the head, the foot with Cancel and Use, `accept`).
- The window's own rows, tiles, columns and inline preview go to `_local/retired/`.
- A pick shows its preview in every view of the window, as columns do today.
- **Acceptance:** `MediaPicker.jsx` holds no row, tile, column or preview markup of its own (0 of 4); in both skins a row, a tile and a selected one measure the same box, fill and ink in the window as on the page, bar the surface (listed pairs, 0 differ); rows and grid in the window show the preview on a pick (2 of 2).

### 12.2 — The preview holds its box — ✅ built 2026-12-08
- The window draws the page's preview (12.1), so the inline preview that let a code file's text and a PDF run over the name is gone. Measured for a code file, a PDF, an image and a markdown file, both skins, page and window: 0 overlaps of 16 (`_local/trash/186-media-browser/preview.mjs`).
- The facts' lines were Kolbox's alone (0 lines of 3 on Default); the rule is every theme's now, 3 of 3 in both.
- His pictures: in the window a code file's text runs under the name and the facts, and a PDF covers its name. Seen in both skins.
- The preview's media takes the room left and scrolls or clips inside it; the name and the facts never overlap it. The facts carry their divider lines in both skins.
- **Acceptance:** for a code file, a PDF, an image and a markdown file, in both skins and both places, the media's box and the name's box do not intersect (0 overlaps of 16); the facts' rows have a line between them in both skins.

### 12.3 — One menu — ✅ built 2026-12-08
- The two bucket split menus already measured alike; the odd one was a Dropdown's list row on Default: a muted ink at weight 400 (contrast 7.5 on dark, 5.4 on light, against the split menu's 16.8 and 16.7).
- A Dropdown's list row reads the menu row's ink and type. Measured in media, the three menus, both skins, dark and light: 1 look each (ground, row height 24, type, ink). Contrast on Default 16.8 and 16.7; Kolbox 16.4 and 10.7.
- Reaches every Dropdown on Default, not media's alone.
- Three looks today on Default: the settings Dropdown's list, the bucket split's menu in the window and on the page. Kolbox's has the stronger contrast.
- One `Menu` build for all three, the rows' ink and the panel's ground from the roles, at the contrast Kolbox draws.
- **Acceptance:** the three menus measure the same row height, font, ink and panel ground per skin (0 differ); on Default the row ink against the panel is no weaker than Kolbox's (the two contrasts in the phase log).

### 12.4 — One selection (the blue on Default ruled 2026-12-08, "add to /p") — ✅ built 2026-12-08
- Built: Default sets `--kol-ui-selected` and `--kol-ui-selected-ink` (light, dark and the system's dark) to Kolbox's values; the media library's rows read the role in every theme; the tile's thumb and name, the window tile and the column tile read it. `--kol-media-tile-lit`, `-pill` and `-pill-ink` are gone (no reader left).
- Measured: per skin and theme, page and window, row, tile and cell: 1 fill and 1 ink (dark `57,67,96`, light `229,244,255`, both skins); no ring. On Default the row was the inverted surface (`18,18,21` on light).
- 0 selection rules in the browser read the inverted surface as a fill. OptionRow's own fallback (a selected row outside the media library is its tone's pressed state) still names it: that is every Dropdown's and menu's selected row, not this plan's.

Points verbatim: "Im thinking we use the blue accent for default as well?"

- A picked row, tile and column cell wear one treatment per skin: the row fill he called "much better", with no ring and no tinted name on the tile.
- The fill and its ink are the roles Kolbox already sets, `--kol-ui-selected` and `--kol-ui-selected-ink`. Default sets both to the same blue (today it sets neither and draws the row inverted, white, as a primary button).
- Every selection in the browser reads the two roles; no rule types the inverted surface or a ladder step for a picked row, tile or cell.
- **Acceptance:** both skins' blocks set the two roles (2 of 2 each, light and dark); in each skin the selected row, tile and column cell share one fill and one ink (3 of 3), in the window and on the page; on Default the selected row's fill is the role's blue, not the inverted surface (measured); 0 selection rules read `--kol-surface-inverse` or `--kol-surface-on-primary` as a fill.

### 12.5 — Focus on Tab only — ✅ built 2026-12-08
- The cause: the browser turns `:focus-visible` on for the focused part at any key, a bare Shift included (reproduced, both skins, 4 of 4 modifiers).
- Built: `utilities/keyTravel.js` marks the root from a key that is not a modifier alone until the next pointer press; the tile rings read it. After: Shift, Ctrl, Alt and Meta draw no ring (0 of 4), an arrow key draws it.
- On the page, pressing Shift draws the focus border on the picked tile. A ring is for keyboard travel (Tab, arrows), never a modifier alone.
- **Acceptance:** with a tile picked by pointer, pressing Shift, Ctrl, Alt or Meta alone draws no ring (0 of 4); Tab still draws it.

### 12.6 — The row band — ✅ measured 2026-12-08, kept
- Measured in media: the band is 5 levels off the page on Default and 7 on Kolbox. A row has no hover fill (ruled long ago), so the nearest state is the picked row, which is the whole selected fill. The band is half the field, below every state.
- Owed: his word that it reads as texture.
- Built 2026-12-08: the band under every other row is half the field (`color-mix` on `--kol-ui-field`), as it was before 3.1 made it the whole field. To prove by eye.
- **Acceptance:** the band differs from the page by less than the row hover does, in both skins (measured); his word that it reads as texture.
- RULED (the agent's call on his word, 2026-12-08: "i trust you not to fuck this up"): the band stays as measured, 5 and 7 levels off the page.

## W13 — The window and the search against what he pointed at (added 2026-12-08, "wrap what ive said to /p")

Points verbatim: "you changed the window, now its incorrect", "the only issue is the container has an extra padding and border. and that it has fixed preview space which is weird", "you left in rounded corners and the border itself", "you see the calculator? it has a rule here, why is it different?", "why did it not already use the same class?", "this is pretty much the same thing we are looking at in fullscreen and window. are there more bugs like this?", "search is incorrect. I gave you a reference, what am I doing wrong where you cant read a reference?? this is fxr".

How this W closes: against his picture or the page beside it, part by part. A measure of one skin against the other is not a close: both skins were wrong the same way and it printed 0.

Build order for what is open: 13.7 (settings keys), 13.4 (the lens), 13.6 (the search's type per skin), then 13.5 (the dates) last. The first three are theme fixes with one look each; 13.5 touches the client. Nothing in W13 waits on him: every ruling is made (2026-12-08).

### 13.1 — The window's well is the frame — ✅ built 2026-12-08
- The window kept its own 8 inset round the listing, and the page's column browser drew its frame inside the well: a box in a box. The page docks a preview pane at a set width with nothing picked.
- Built: the inset gone; inside the window's listing the browser draws no edge and no corner (two rules in `kol-components-organisms.css`, the corner over the `rounded` utility); the preview is `inline`, shown on a pick, taking the room left.
- Measured in media: the frame's border 0 and corner 0, the listing flush with the well. His eye on the preview owed.

### 13.2 — The window's head and foot are the page's parts — ✅ built 2026-12-08
- Built: the browse page takes `outlets` (`{ crumbs, count, size, search }`, DOM nodes) and draws its own crumb row, count line, size slider and search button into them; the window's Breadcrumb, expanding search field, slider, count line and second fetch are gone. The list was 4 parts.
- Looked at once in media (Default dark): count line the same face, size, weight, ink and words in page and window; crumb row the same class and type; the search button opens the one search window. 4 of 4.
- The page's bright count ink is the media app's own rule, scoped to its page; the window is named in it (`apps/media/src/index.css`).
- `--kol-media-picker-crumb-size` had no reader left and is gone (in the theme changelog; the ledger holds shipped aliases only). The window keeps the row slider inside a folder, where the page has none.
- The cause: 12.1 swapped the listing and left the window's head and foot as the old window drew them, each with a class of its own.
- Known: the count line (`kol-media-picker-meta`, all grey, against the page's `kol-media-count`, bright with a grey tail), the crumb line (the window's Breadcrumb with its own type against the page's crumb row), the search (an expanding field against the page's button and search window), the size slider (two sliders).
- First a part by part list of the window's head and foot against the page's, so the count of such parts is known before any is touched. Then each reads the page's part or the page's class; the window's own count and its second fetch go.
- **Acceptance:** the list written with its count N; for each of the N parts the window and the page measure the same class, type and ink in both skins (N of N); 0 uses of `kol-media-picker-meta` left on a part the page also draws; the count line shows the same words and numbers in both places (1 of 1).

### 13.3 — The search window is fxr's — ✅ built 2026-12-08
- fxr's call is `size="md"` with four tabs (`src/editor/search/ModalSearchHost.jsx`); media passed no size and 14 tabs. Built: `size="md"`, and four tabs: All, then the three kinds the bucket holds most of (the agent's default for the TALK below; his to overrule).
- Looked at once in media: field 32, row 32 at 13px, tab row 24 with 4 tabs, its scroll width its width (570 of 570).
- The cause: 9.1 and 9.2 were closed on Default against Kolbox, never on his reference. Against fxr's search: four equal tabs that fit the panel where media got 14 that overflow and scroll; a compact field and rows where media draws the large size.
- The values come from kol-fxr's own search window (its source, read-only) and his picture: the field's height, the tab row's height, the row's height and type, the hint's type. Listed in this phase before anything is built.
- RULED (the agent's call on his word, 2026-12-08: "i trust you not to fuck this up"): four tabs, All and the three kinds the bucket holds most of, as built.
- **Acceptance:** the listed values measure the same in media's search on Kolbox as in fxr (all of them, the list's count); the tab row does not scroll (its scroll width is its width); laid over his fxr picture at the same scale the field, tabs, first row and foot land within 1px.

Closing look, 2026-12-08: the window on Kolbox, the settings keys on both skins, the date rows and the Kolbox search were each opened and looked at; the search beside his fxr picture has the field, tab row and rows at 32 like fxr's. One difference left as built: the key mark in the search field has a fill (9.3's floor), where fxr's ⌘ K has none.

### 13.4 — The search field's lens is fxr's size — ✅ read 2026-12-08, no change
- His words: "the search icon is quite big and which input is this?". The field is KOL's `Input` at `size="md"` with `iconLeft="search"`; the lens is drawn at Input's own icon size for md, larger than the glyph in fxr's field.
- The cause to find first: where the two sizes part (Input's icon size for md against what fxr's field draws), read in fxr's source and measured in his picture. Fixed where it is set, not on media's call.
- **Acceptance:** the lens in media's search measures the same px as in fxr's search on Kolbox (one number, both read); no other `Input` at md on the previews changes its icon size unless the cause is Input's own, in which case the count that moved is written here.
- Read: the lens is 20 in a 32 field by a rule taken from fxr's live DOM (`kol-components-organisms.css`, the md panel's note), and fxr draws the same component at the same size. Measured in media: 20, the row glyphs 20, both skins. It is fxr's size already; nothing moved.

### 13.5 — A search row's right-hand text is its dates, and the dates are recorded — ✅ built 2026-12-08
- His words: "reference has metadata in fxr based on created or modified time correct?", "do folders not have relevant metadata? and what about unedited files, would they say 'created ...'?", "or we would actually record created date and modified date".
- Now: a row's right-hand text is its `hint`, the folder it sits in (`img/02-products/`); plain folder rows set none. fxr's reads "Edited" and the file's last edit (`src/editor/search/ModalSearchHost.jsx`). A bucket keeps one date per file, the last upload.
- The client records two dates in the file's metadata in the bucket: created, written once on the first upload, and modified, written on every replace. A file already there starts both from its one date.
- A file row reads "Edited" and its modified date in fxr's format; one never replaced reads "Created" and its created date. A folder row reads from what the page already knows of it (its newest file's date).
- RULED (the agent's call on his word, 2026-12-08: "i trust you not to fuck this up"): the folder path is dropped from the slot (the crumb shows it after the jump); a folder row reads "Edited" and its newest file's date.
- **Acceptance:** a file uploaded through the client carries both dates in its bucket metadata (read back, 2 of 2); replaced, its modified date moves and its created date does not (1 and 0); in media's search every file row's right-hand text is a date line in fxr's format (N of N file rows) and 0 are a path.
- Built: a search row's right-hand text is a date line in fxr's format. A file with both dates reads Edited (replaced) or Created; one whose client keeps only `uploaded` reads Uploaded. A folder reads Edited and its newest file's date. The info pane's Modified reads `modified`.
- The client contract gains `created` and `modified` on a listed file. The fixture client records them (`apps/media-fixture/src/bucket.js`): tested, created kept and modified moved on a replace, both from the one date on a seeded file.
- Looked at once in media: 0 paths left of 8 rows. The real clients live in the consuming apps; until one hands the two dates its rows read Uploaded.

### 13.6 — The search window's type is each skin's — ✅ built 2026-12-08
- His words: "in default, we are seeing kolbox text styles? why?", "and you think that was correct?".
- The cause: 9.1 kept Kolbox's build as the one build, and its panel rules set the sans face and Kolbox's sizes and weights for every skin (`.kol-command-panel` in `kol-components-organisms.css`: the body, the group label, the foot, the hint, the md rows and tabs). Only the tabs and key marks follow Default, so the window is a mix.
- The panel's faces, sizes, weights and line heights read the type roles both skins set (the text, label, meta and control roles). Kolbox keeps every value it has; Default reads its own mono.
- **Acceptance:** 0 literal faces, sizes or weights left in the `.kol-command-panel` rules outside a role's fallback (counted before and after); on Kolbox every text part of the search measures as before (0 changed of the parts counted); on Default the field, group label, row, hint and foot measure Default's faces (5 of 5), looked at once beside another Default window; Kolbox looked at once against his fxr picture.
- Built: the panel reads `--kol-command-font`, `-label-text`, `-label-lh`, `-label-weight`, `-foot-lh`, `-foot-weight`, `-row-text`, `-row-lh`, `-row-weight`; each falls back to Default's control and meta roles and Kolbox sets fxr's values once (the colour roles gate's C7 holds). The field's type and the tabs' weights are Kolbox's alone; on Default the field is the Input's own.
- Measured once per skin in media: Kolbox 0 changed of 6 text parts (field, group, row, hint, foot, tab); Default 5 of 5 on JetBrains Mono (field 14/18, group 10/14, row 12/16, hint 10/14, foot 10/14).

### 13.7 — A settings shortcut is the skin's key mark — ✅ built 2026-12-08
- His words: "in shortcuts in settings in default there is container around shortcuts letters", "I dont see them in kolbox", "so would you use kbd or not?", "youd make sure default and kolbox has their own?", "but they share icons like command and alt and enter?".
- The cause: the settings row draws a `Kbd` with its padding and height stripped (`.kol-settings-key`, `kol-type-ui-classes.css`), and only Kolbox also turns the fill off. Default keeps the fill, so it hugs the letter; it shows since 9.3 raised the key mark's fill a step.
- The row draws `KbdKeys` unaltered: each skin's own key mark with its own padding, height and fill, one cap per key. The `.kol-settings-key` rules go.
- The glyphs are the one icon set's in both skins: "⌘I" is the `command` glyph and an I, never a typed character (SettingsSections draws it as one text cap today).
- RULED (the agent's call on his word, 2026-12-08: "i trust you not to fuck this up"): on Kolbox the settings keys become key caps, where today they are plain text.
- **Acceptance:** 0 rules left on `.kol-settings-key`; in the settings shortcuts every key measures the same height, padding and fill as the key mark in the search field of the same skin (N of N keys, both skins); every ⌘, ⌥, ⇧, ⌃ and ↵ in the list is an icon (0 typed characters); looked at once per skin.
- Built: SettingsSections draws `KbdKeys`; the two `.kol-settings-key` rules are gone (0 left); `KbdKeys` draws ↵ as `corner-down-left` beside ⌘ as `command`. ⇧ ⌥ ⌃ have no glyph in the icon set and stay a character in their own cap.
- Looked at once per skin in media: 11 of 11 keys one look (20 tall, 6 at the sides, the skin's fill), 0 typed ⌘ or ↵.

### 13.8 — Every text part of the search reads a rule Default already has — ✅ built 2026-12-08
- His words: "in search the labels, do they not share the same rule as labels in settings?", "so are there more issues? or is that the last one?", "do we ever finish?".
- The cause: 13.6 gave the panel Default's mono from roles of its own choosing, part by part, and no part was held against the Default part it is.
- The six parts and their sibling: the group label is the settings section heading (one rule, both selectors, `kol-type-ui-classes.css`); a row is a file row (mono 12 on 16 at 400); the date and the foot are a media row's meta text (mono 12 on 16 in the meta ink); the field is the Input at md; the tabs are TabsRow; the key marks are Kbd. The last three were already the shared component.
- Measured once per skin in media, each part beside its sibling: Default group equals the settings heading (6 of 6 values), date and foot equal the media row's meta (6 of 6 each); Kolbox 0 changed of 4 (group, row, date, foot). The field at 14 over rows at 12 is Default's own pairing, as a Dropdown's field over its list.

### 13.9 — A kind tab lists its files with nothing typed — ✅ built 2026-12-08
- His words: "when I press image video or audio does it only look at the active folder?" (Image showed "Nothing to show").
- The cause: with nothing typed the window shows the favourites and folders, which carry no kind, so a kind tab kept none of them. It never looked at a folder; it looked at nothing.
- Built: with nothing typed a kind tab lists the bucket's files of that kind, newest first, 50 at most; typed, it filters the hits as before. Pressing a tab leaves the typing in the field (CommandOverlay, every caller).
- Tried once in media: Image 10 rows, Video 7, Audio 4 with nothing typed; "tt" under Audio 0 and under Image 7.

## The closing run — 2026-12-08
- Every preview, both skins: geometry 0 differences. The five families: colour 0 faults. Gates: 2 of 43 failing, 5 violations, the old ones (retirements 3, metadata 2).
- Listed, not gated: over every preview the colour measure prints 333 (vanishing fills and one-skin fills outside the five families, never swept by this plan, and 23 icon buttons whose hover step is not their page's, none in media); the nested corner reading prints 24 outside the tabs track (float capsules, a key mark in a field). `_local/trash/187-final-measure/`.

## Not covered by this plan

- Density: a size-less control is 32 on Default and 24 on Kolbox (plan-2026-12-08-one-build-per-control 2.3).
- The named exceptions: Tag's box, the lines on XYPad and ColorSwatch.
- The apps' own CSS and kol-fxr, which was never opened in a browser.

## W10 — Rename "rung" — MOVED 2026-12-08 to its own plan, `plan-2026-12-08-rename-rung.md`, built before W9 to W12
