# Plan — media in kolbox, done right

**Raised:** 2026-12-06, the user, on `apps/media` (localhost:5218) with the Kolbox skin. Points verbatim:
- P1 "what is this? where are the dividers, and why are there 2 bg colors?" (the explorer page)
- P2 "wrong, kolbox is like this" (the bucket Dropdown's list, against fxr's play ButtonSplit menu and the file name menu)
- P3 "you know what split button is and the menu that fxr sets?"
- P4 "you see the colors? so what is the issue?" (fxr's editor: rails, canvas, the lines)
- P5 "we also need to design a overlay modal like this" (fxr's editor Media window)
- Carried: "fxr again has the colors text styles and components" (earlier today).
- P6 "I cant work like this. I need a page in kol-ds-ui library for media" (with ◇ kol-ds-ui--media, `GqMIvP0T7WKfH8QjFCl98c`)
- P7 "just seems like an extra file for no eral benefit, why dont i just paste [the media file's sections] back into library? and we consolidate media view there?"
- P8 "funny, you have the same exact issue here [the Media window] so that wil be what? ... 5th time i mention the same issue?" (MediaPicker under Kolbox on media, 2026-12-06: a darker listing well, no lines between its regions)
- P9 "i hate this tag, its broken in every theme and style. find it and explain why its like this?" (the file's Tags in media's preview Rail, `#SHOOT ×`, 2026-12-06)
- P10 "why is this \"dropdown\" or whatever component it is (i bet inline NOT component from DS) using a caret? we never use caret... and what the fuck is this menu all of a sudden with the little form at the bottom like speaking bubble?" (Add a tag's suggestions, 2026-12-06)
- P11 "image background completly folds into background, dont we have bg on theme to use for images? also look at finder [Finder's column view] this is how the preview should behave NOT be fixed like we do at hte way right" (the Columns preview, 2026-12-06)
- P12 "how is this kolbox theme? bg at leeast looks like default? and are you telling me segmented control labels in kolbox uses inter uppercase? thats fine, but then why are not swapping this labels from mono to something kolbox would use ? [the Rail's title, tabs and section headings] kolbox ui text styles? right>?" (media's settings Rail, 2026-12-06)
- P13 "I hate the fucking focus, its like an obsession with you? it literally should ONLY exist if I press tab if i dont then it should be DEAD!" (the Kinds field lit blue)
- P14 "I want to show you a screenshot that i have shared 2000 million times. FXR [the editor, the play menu, the file menu, the Home filter menu, the Home menu] --- just reflect on this when you look at this [media's settings fields and the Kinds menu] -- happy with this? you think this makes sense?"
- P15 "3 strokes, 1 divider 2 chevron 3 border ALL DIFFERENT. stroke and opacity ?? so stupid..." (the settings Rail's Count line field and the rule under it)
- P16 "dont you think a labeledcontrolsectionlable or whatever 'Layout' is should differ from the labeled controls? I think we'd be fine if labelled control was just Sentence case and light? it says 450 but I find it actually too thick/bold -- we have to create hieararchy"
- P17 "does this component not use width? is it fixed at some width? just seems like it might easily just grow to width like the dropdowns" (the Skin row's Default/Kolbox track beside the full-width fields)
- P18 "shortcuts do not use labelledcontrolsection ? why not" (the Rail's Shortcuts tab)
- P19 "this has very weak hierarchy relative to [Default's preview: name, mono labels grey, values white] at least you can read this clearly.."
- P20 "also look at icons and icons containers [Default: the tools and the bucket field in wells] vs. nothing [Kolbox: bare glyphs]"
- P21 "why do you only use outline? dont we have other dropdowns? grey?" (Kolbox's bucket field)
- P22 "this is weak [Kolbox: the KOL-R2B2 title, smaller than the crumbs under it]"
- P23 "and randomly mono here [Kolbox: the count line] ???/ im just looking for consistency and logic ,, hard to find"
- P24 "before we do this, Im wondering if we should go into fxr and document how its setup in docs. try to analyse surfaces and borders and all that, ink roles, sizes dropdowns etc."
- P25 "did we link dropdown with menu in code, we talked about it before that no one has a clear way to find which menus goe with which buttons, split buttons or dropdowns? I would even propose a new component called something 'control-menu-list'? that would work for split button, button dropdown, etc. + menus that fxr has set, we ccould name them as variants, they are what 4-6?" His nine fxr menus: 1 Home's account menu (avatar head, icon rows, Settings… ⌘,), 2 Home's sort (✓ Last modified, Created, Name), 3 a file's right-click menu (icon rows, Move to › a submenu with ✓ Drafts and New folder…), 4 Not signed in (a grey label head, Sign in…), 5 the editor's file menu (Save ⌘S … Files… ⌘O, dividers), 6 the play split's menu (✓ ▷ Present ⌥⌘↵, Preview ⇧Space), 7 the zoom button 36% ⌄ opening a field row (36%) then Zoom in ⌘+ … Zoom to 100% ⌘1, 8 Effects + (icon rows, › submenus, a dimmed Morph), 9 "odd one but still" Home's More (coloured app tiles, a divider, icon rows). "there might be more, i just noticed these in home and editor."
- P26 "then we need in to kol ds components like this [Home's search popover: a field, Type: By: In: filter chips with their hints, Recent rows of two lines] if its not already - also [the Sign in window] - [the colour picker popover] [the colour style editor popover] there are def more, the point im making is that I cant verify whats in ds because its not in figma, and not on showcase? and you agents havee been workig actively against me last 2 days..."
- P27 "I mean its either that or ds takes again ownership over fxr .. we at least NEED to find a way to make this process work .. something is not working"
- P28 "so ds owns the ui and fxr owns the engines? is that the split?" Answered yes: KOL owns every part you see and its Kolbox look; fxr owns its engines, its data and how its screens are put together from KOL's parts.
- P29 "how is that your proposal when I literally just proposed it are you fucked? how is this a blocker? same nr 2. these aare my FIUCKING PROPOSALS" (W0 and 8.1 are his own proposals, so both are ruled; nothing blocks)
- P30 "I think it should just look like a chip/tab not fully round or broken like this [`#SHOOT ×`] which is just straight up broken." (the tag's look, ruled)
**Status:** CLOSED 2026-12-06. W5 to W10 and 12.1 built; W11 folded into plan-2026-12-06-media-one-build W4 (masters rebuilt from the code, audit 0 errors, Kolbox screens from the same masters, the media file repointed), closed the same day.

**Earlier status:** W1, W2, 3.1 and 3.2 built 2026-12-06 (validate 40 clean). W0 and 8.1 ruled 2026-12-06 (his own proposals, P27, P25, P29). 7.5 ruled 2026-12-06 (P30). W4 built 2026-12-06 (the doc, its gaps written into 5.1 to 10.1, new 5.4 and 7.7). Open: W5 to W12, nothing blocking, no TALK left.
**Shape:** W › phase › list. Tightened 2026-12-06: phases regrouped by cause, open work renumbered (map at the foot; the plan as it stood is `_local/retired/413-notes-and-plan-drafts/166-media-kolbox-plan-before-tighten/`).
**Laws carried:** one component set, a theme is values only (ARCHITECTURE §8); Default 0 pixels changed in every phase; copy untouched; never `rm`.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; every "read live" is `getComputedStyle` on fxr (5165) and on media (5218), never by eye.

## The causes, once

1. **Two owners.** fxr draws its own parts and KOL copies them off fxr's screens, a second build checked by eye (W0).
2. **fxr was never read whole.** Each pass matched one picture, so a part got the fxr value nearest to it, not the value of the role it plays (W4).
3. **Values a theme cannot reach.** Looks written into a class, a call-site utility, a code transform or the browser's own widget: Kolbox sets nothing there, or patches one spot (W5 to W8).

## W0 — One owner for the look (P27, P28) — ruled 2026-12-06

### 0.1 — KOL owns the UI, fxr owns the engines — ruled 2026-12-06
- His ruling (P27, P28): every visible part and its Kolbox look live in KOL once; fxr keeps its engines, its data and the composition of its screens, and imports the parts with no local copy.
- A part moves by a swap, never a redraw: picture fxr's screen, switch that spot to the KOL part, picture again. fxr's local part then retires to its `_local/retired/` with a ticket.
- W4's doc is written from kol-theme's kolbox values, checked against fxr's screens; W10 is where moved parts land.
- Acceptance: per moved part, fxr's before and after pictures 0 pixels apart in both skins; 0 local copies left in fxr (grep); its showcase preview and Figma master exist.

## W1 — The page wears fxr's page look (P1, P4) — ✅ built 2026-12-06

### 1.1 — One ground, lines between regions — ✅ built 2026-12-06
- Under Kolbox the explorer is one ground, its title row, crumb row, listing, columns and count line parted by `--kol-ui-line` (#444).
- Closed on: every background transparent or the panel; a 1px line at each region and column boundary; Default unchanged.

### 1.2 — The rows and selection as fxr's lists — ✅ built 2026-12-06
- The pick is `--kol-ui-selected` (57 67 96, fxr's selected layer row); the open path is `--kol-column-browser-trail`, fxr's field grey.

## W2 — Menus are fxr's menus (P2, P3) — ✅ built 2026-12-06

### 2.1 — The Dropdown's list under Kolbox is fxr's Menu — ✅ built 2026-12-06
- Panel 29 32 33, radius 13, pad 8; rows 24, Inter 11/450; check at x16, label at x40; gap 4 under the field.
- Two parts of it are undone later: the open trigger's accent border (7.1) and the outline forced on every tone (7.2).

### 2.2 — Every menu media opens — ✅ built 2026-12-06
- ContextMenu's rows take the menu's row through `--kol-menu-item-*`. Filter and the gear open no menu.

## W3 — The Media window, a KOL part (P5) — ✅ built 2026-12-06

### 3.1 — `MediaPicker`, from fxr's WindowMediaPicker — ✅ built 2026-12-06
- `organisms/MediaPicker.jsx`, data as a `client`; NavRow `xs` and `trailing`; the old `MediaPicker` alias retired. 820 by 656 from fxr's source (its server was down for the live pair).
- Its grounds and lines are wrong (P8): fixed in 5.1.

### 3.2 — Where it opens — ✅ built 2026-12-06
- Media's Media button after Search (`onMedia`), folio's Insert image, the showcase preview. A pick in folio inserts the image.

## W4 — fxr written down first (P24)

### 4.1 — The Kolbox reference doc — ✅ built 2026-12-06
- Read live off fxr (5165) and media (5218), dark, 1440 by 900; pictures `_local/trash/_media/167-kolbox-reference/`. Light is kol-theme's block, not read live (fxr runs dark).
- Closed on: validate 40 clean; every row has a value, the element it was read on, and a variable or "none yet"; the nine menus, both tab tracks, the chip and the focus read; four fxr parts answered (Sign in and the style editor compose KOL parts; the colour picker differs; the search popover and Home rail are missing).
- `docs/documentation/01-foundations/18-kolbox-reference.md` (reference archetype, lookup tables on top), from kol-theme's kolbox values, each checked against fxr's Home and editor read live.
- Tables: surfaces, lines, ink roles, type roles, sizes, controls (buttons, ButtonSplit, field tones, tracks, wells), menus (P25's nine, row anatomy), windows and popovers, focus.
- The type table is the role map W6 reads: page title, heading, crumb, current crumb, control label, value, preview name, label and value, meta, key, ordered so each reads below the one above.
- The parts table answers P26: one row per fxr part (the search popover, Sign in, the colour picker, the style editor, more as found), its KOL part, "differs" or "missing".
- Each value cites its source element and the KOL variable that carries it, or "none yet".
- Acceptance: validate clean; 0 rows without a value, a source and a variable or "none yet"; every text node on media's page, Rail, window and menus has a role in the type table; 0 fxr parts unanswered.

### 4.2 — The doc's gaps are the work list — ✅ written 2026-12-06
- Every "none yet" and every KOL value that differs from fxr's becomes an acceptance line under W5 to W10. Nothing is built from a picture.
- Acceptance: 0 differing rows in the doc without a plan line.
- Where each row went: the well and the selected glyph to 5.2; the caret to 5.3 (corrected); the eight type "none yet" rows to 6.1; the corner 5 to 7.7 (new); focus to 7.1 (amended); the chip's radius to 7.5 (corrected); the two tab tracks to 7.3; the menu check column to 8.2; the sizes "none yet" to 5.4 (new); the colour picker, search popover and Home rail to 10.1; fxr's Media window measured against the page rule, not copied (5.1).

## W5 — Surfaces and lines read the theme (P8, P11, P12, P15, P20)

### 5.1 — One region rule for every media surface (P8, P12) — ✅ built 2026-12-06
- Closed on: the window's only ground is its panel (#282828), a 1px #444 line under the head, the crumbs, the listing and the count, and between columns, the column lines meeting both; with the Rail open the page outside it 0 pixels changed, the Rail #282828 with a #444 edge, no scrim, a click outside closes; Default 0 pixels changed for the window and the open Rail (before and after pictures, `_local/trash/_media/167-kolbox-reference/w51-*`). Backups `_local/retired/167-media-kolbox-regions/`.
- Not taken: the page's own head and foot lines stay on `.kol-media-library` (they already match); folding them into `[data-region]` waits until the page is touched again.
- Cause: 1.1 put the look on `.kol-media-library` alone, so each new surface draws its own. MediaPicker paints its listing `--kol-surface-primary` with no lines; the settings Rail reads fixed values (the menu panel's 29 32 33, a 48% black scrim).
- The region look (one ground, the line between regions and columns) becomes one rule a surface opts into; the page, MediaPicker and the Rail opt in. The Rail's fill and scrim read variables: Kolbox sets fxr's rail panel and a clear scrim (a click outside still closes).
- 4.1 found fxr's own Media window carries P8 (a `#1d2021` listing well, radius 4, no lines) and P23 (a mono count): the window follows the page rule, never fxr's window.
- Acceptance: in the open window, every background is transparent or the window's panel, with a 1px `--kol-ui-line` between each of its five regions and each column.
- Acceptance: with the Rail open, the page's pixels equal the closed page's, and the Rail's fill equals fxr's right rail read live.
- Acceptance: Default 0 pixels changed.

### 5.2 — Wells: where pictures and tools sit (P11, P20) — ✅ built 2026-12-06
- Closed on: the preview frame #393939 for an image, a PDF, a folder and a text file; both tool groups and the gear, lock and trash in a well equal to fxr's view toggle (white 6%, radius 5, 24 cells, no gap, the pick #1d2021 in white, the rest #b2b2b2); Default 0 pixels changed with a preview open (`_local/trash/_media/167-kolbox-reference/w52-*`). Open: fxr's ticket to read `--kol-ui-selected-ink` (filed in W12).
- Cause: the preview frame is a call-site utility (`bg-fg-04`, `ColumnBrowser.jsx` 330) that vanishes on the one ground; the tool wells were set to nothing (`--kol-media-tools-*`, `--kol-view-toggle-*`) after one fxr bar, though fxr keeps its tool groups in wells.
- The frame reads `--kol-column-browser-preview-well` (unset fg-04; Kolbox `--kol-ui-canvas`, #393939). The tool group, the view group and the gear take fxr's well values.
- Acceptance: the preview frame's fill equals `--kol-ui-canvas` for an image, a folder and a text file.
- 4.1: fxr's well is white 6%, radius 5, its picked segment `#1d2021` at 24 by 24 (Home's view toggle, `kol-btn-group--icons-sunken`); no KOL variable yet: `--kol-ui-well` and `--kol-ui-well-pick`. The glyph on a selected tile is `#7cc4f8` (fxr's `--fxr-accent-on-selected`): `--kol-ui-selected-ink`.
- Acceptance: each tool group and the gear sit in a well whose fill, radius and padding equal fxr's Home view toggle read live; Default 0 pixels changed.
- Acceptance: the two variables exist in kol-theme's Kolbox blocks, dark and light, and fxr's `--fxr-accent-on-selected` reads `--kol-ui-selected-ink` (ticket).

### 5.3 — One stroke (P15) — ✅ built 2026-12-06
- Closed on: under kolbox the settings Rail's header rule, its section rules, its footer edge and the field edges all #444; the caret 8 by 8, 1px non-scaling, #b2b2b2; Default with the Rail open 0 pixels changed (`_local/trash/_media/167-kolbox-reference/w53-*`, the retaken after picture: the first caught Close's ink mid-transition).
- Read live: the field edge #444 at 1px, the caret #b2b2b2 at 0.75px on screen (1.5 on a 24 box drawn at 12), the Rail's rule white 8% (`bg-fg-08` at the call site).
- The rule reads `--kol-ui-line`; the caret's ink and on-screen weight read the theme's stroke, per 4.1's lines table.
- Corrected by 4.1: fxr's caret is not the edge colour. It is `#b2b2b2` (`--kol-oq-64`), 8 by 8, 1px on screen (non-scaling); rules and field edges are `#444`. The menu divider is a third, on purpose: white 12%, full panel width.
- Acceptance: the Rail's rule and the field edge are `--kol-ui-line`; the caret is `--kol-oq-64` at 1px on screen; Default 0 pixels changed.

### 5.4 — Sizes fxr draws that KOL does not name (4.1) — ✅ built 2026-12-06
- Closed on: nine variables in `kol-design-tokens.css`, resolved live; NavRow sm 28 and MediaPicker 820 by 656 read them (grep finds no 28, 820 or 656 literal left in either); the reference's and `09-sizes.md`'s tables name them. List row, rail head, the 320 popover and the search popover have no KOL part yet: W10 builds them on these.
- Rail row 28 on a 32 pitch, list row 48, rail head 48 (64 with a crumb), window 820 by 656, popover 320, search popover 380.
- Each becomes a variable in `kol-design-tokens.css` beside `--kol-rail-docked-w`, and the KOL part that draws it reads it.
- Acceptance: 0 of these literals left in kol-component for a Kolbox part (grep); the sizes table in 4.1 updated from "none yet" to the variable.

## W6 — Text reads a role (P12, P16, P18, P19, P22, P23)

### 6.1 — Every text on media maps to 4.1's type table — ✅ built 2026-12-06
- Closed on: under kolbox no mono text on the page, the Rail or the window (the README's own code and package card are file content); the title 13/22 550 over the crumb's 13/22 450; Rail title 13/22 550, tabs 11/16 450 (#b2b2b2, the open one white), headings 11/16 550 white, labels 11/16 400 #b2b2b2 as written, values 11/16 450 white; window meta and the count line 11/16 450 #b2b2b2; the Shortcuts keys `Kbd` at fxr's ⌘S (Inter 11/16 450 #b2b2b2, no plate, right-aligned); 0 `toUpperCase` in SettingsPanel; every type row in 4.1 names a variable. Default 0 pixels changed on the page, the Rail and the window; the Shortcuts tab changes on purpose (its keys are caps, labels 1px up), `_local/trash/_media/167-kolbox-reference/w6-*`.
- Cause: type set where it is drawn, not by role. The Rail's title, tabs and headings carry mono classes (`kol-helper-14`, `kol-helper-12`, `kol-eyebrow`); the control label is uppercased in code (`SettingsPanel.jsx` 158); the count line had only its ink set; the page title took fxr's small header (11/500) under lg crumbs; a shortcut's key is a bare string, not `Kbd`.
- Each reads a role variable Kolbox sets from the table. The label renders its string as written, lighter than its value (his ruling: "Sentence case and light"); a shortcut row draws `Kbd` (media and kol-shell's HubSettingsRail).
- Acceptance: under Kolbox 0 mono text on the page, the Rail and the window outside file keys and `Kbd`.
- Acceptance: the order holds in size, weight or ink: title above current crumb; heading above label and value; label below value; preview label below preview value; meta lowest.
- Acceptance: 0 `toUpperCase` in SettingsPanel; the label reads "Count line"; every key on the Shortcuts tab is a `Kbd` equal to fxr's ⌘S read live.
- Acceptance: each element equals its row in the table; Default 0 pixels changed (its uppercase kept as a theme role).
- 4.1's "none yet" rows, each a `--kol-ui-*` role a theme sets: current crumb and crumb (13/22 450, white and `#b2b2b2`), row strong (11/16 550), control label (11/16 400 `#b2b2b2`), small meta (11/15 400 `#b2b2b2`), the dimmed header name (white 80%).
- Acceptance: every type row in 4.1 names a variable; media's title is 13/22 550 above its 13/22 450 crumb.

## W7 — Controls (P9, P10, P13, P17, P21)

### 7.1 — Focus shows on Tab only (P13) — ✅ built 2026-12-06
- Closed on: under kolbox, opened and closed by mouse the header Dropdown and the Kinds field show no line (open: #444 edge, white 6% fill), the gear clicked none; reached by Tab a Dropdown, a Button and an IconFrame draw 1px #b2b2b2 at offset 0; Default by Tab 2px at 2 as before. Open: fxr's `kolbox.css` 536 retires (W12 ticket).
- Cause: the accent line is drawn on states a mouse reaches: 2.1's open-trigger border, and fields lit after a click. fxr's triggers carry none.
- Every field, trigger and button draws its accent line on `:focus-visible` only; 2.1's open border goes.
- Amended by 4.1: fxr's line is not the accent. Reached by Tab it is 1px solid `#b2b2b2`, offset 0; opened by mouse the trigger only fills (white 6%). fxr forces it with `!important` in its `kolbox.css`. Kolbox's focus becomes `--kol-focus-ring: var(--kol-oq-64)` at 1px in kol-theme, and fxr's rule retires (ticket).
- Acceptance: opened and closed by mouse, the Kinds field, a Dropdown and a Button show 0 accent pixels; reached by Tab, the line; both skins.

### 7.2 — Dropdown keeps its tone (P21) — ✅ built 2026-12-06
- Closed on: under kolbox an unset Dropdown is 24, 1px #444, radius 4, Inter 11/16 450 (All types); a grey one 24, white 6%, no edge, radius 4, the same type (Page colour). Media has no grey Dropdown today; read by giving the bucket trigger the grey tone live. A kolbox-only rule: Default unchanged.
- Cause: 2.1 outlined every Kolbox trigger, overriding `tone`. fxr has both: outlined (Home's All types) and the grey field (the editor's Page colour).
- Kolbox sets values per tone; media's fields take the tone 4.1 gives them.
- Acceptance: an outline Dropdown equals fxr's All types and a grey one fxr's Page colour field (fill, edge, radius, height, type) read live; Default 0 pixels changed.

### 7.3 — A choice track fills its cell (P17) — ✅ built 2026-12-06
- Closed on: Skin's edges equal the Kinds field's above it in both skins (kolbox 1245 to 1420), its two options 85 each; under kolbox the filled track (white 6%, the pick white 24%, radius 4); a non-`choice` track keeps `inline-flex` and `flex-none` (unchanged code path).
- Cause: the sm track is `inline-flex`, each option `flex-none` (`TabsRow.jsx` TabsTrack), a rule made for tabs; Skin asks to fill (`apps/media/src/App.jsx` 101).
- A `choice` track fills its cell and shares it equally; a track of tabs keeps hugging.
- 4.1 read two Kolbox tracks: open (transparent, padding 4, active white 6%: Design and Prototype) and filled (white 6%, active white 24%: the colour picker's Custom). Skin is a setting in a Rail: the filled track.
- Acceptance: Skin's left and right edges equal the fields' above it, its options equal widths; a non-`choice` track 0 pixels changed.

### 7.4 — Tag reads variables (P9) — ✅ built 2026-12-06
- Closed on: every `.kol-tag` value a theme changes is a `--kol-tag-*` variable with its old value as the fallback (`docs/documentation/03-components/05-control-chrome.md`); Default moves only by 7.5's ruled radius and tracking.
- Cause: every value is written into `.kol-tag*` (`kol-components-molecules.css` 536 to 718); only the hue and the dismiss focus are variables, and Kolbox patched it inside OptionRow alone. The size rule's 0.10em beats the ruled 0.04em by file order.
- Type, case, tracking, fill, line, radius, height, padding, gap and dismiss read `--kol-tag-*`, unset today's values.
- Acceptance: every `.kol-tag` value a theme would change is a variable; the Tag preview and media's Tags field 0 pixels changed under Default.

### 7.5 — The tag's look — ruled 2026-12-06 (P30) — ✅ built 2026-12-06
- Closed on: under kolbox media's Tags chip is Inter 11/16 450, as written, white 6%, no edge, radius 6, 24 high, 8 in (fxr's chip); in both skins radius 6 and the label-side space equals the ×-side space measured on the drawn ink (kolbox 8 and 8, Default 11 and 11).
- His ruling: a chip, as a tab chip, not fully round. Under Kolbox fxr's chip: the UI type 11, no forced case, no border, the field fill, radius 6, 24 high, padding 8, the × balanced with the left padding (radius corrected from 4 by 4.1: the search popover's chips read 6 live).
- Default's tracking is the ruled 0.04em; its pill radius goes to the chip radius too, in every theme.
- Acceptance: under Kolbox the Tags chip equals fxr's chip read live (font, size, case, fill, radius, height); in both skins its radius is the chip's (not `--kol-radius-full`) and the space left of the label equals the space right of the ×.

### 7.6 — Add a tag is KOL's Combobox (P10) — ✅ built 2026-12-06
- Closed on: 0 `<datalist>` in kol-component; the field has no `list` and no caret; its list is the menu panel (#1d2021, radius 13, rows 24 in Inter 11/16 450); Enter on `zz-probe` added it and cleared the field (removed after). Default: the tag field is KOL's, 28 against the old 22, so the preview's picture is 6 shorter; the chips move only by 7.5's ruling (`_local/trash/_media/167-kolbox-reference/w7-preview-*`).
- Also closed here (6.1's preview roles, found with a file open): the preview's name 11/16 550 white, labels 11/16 450 #b2b2b2, values 11/16 450 white, no mono on the media page under kolbox; media's count-ink rule no longer catches the name (Default keeps its 80).
- Cause: TagEditor hands its Input a native `<datalist>` (`MediaLibraryPages.jsx` 334), so Chrome draws the ▼ and its bubble popup; the only one in kol-component.
- It becomes `Combobox` on the bucket's tags; Combobox gains Enter to commit typed text (comma-separated adds several), additive.
- Acceptance: 0 `<datalist>` in kol-component; no caret in the field; its panel and rows equal 8.2's list; Enter on a new word adds it.

### 7.7 — The control corner is 5 (4.1) — ✅ built 2026-12-06
- Closed on: under kolbox the media window's buttons and the inputs read radius 5, the Dropdown 4; kolbox's small control shell (the tag Combobox) equals the outlined Dropdown (24, #444, radius 4, Inter 11/16 450), was 28, radius 2, mono 8. Open: fxr's `kolbox.css` 588 to 591 retire (W12 ticket). Default unchanged (kolbox-only values).
- fxr reads 5 on every Button and Input (`--kol-btn-r`, `--kol-input-r`, set in its own `kolbox.css`); kol-theme's Kolbox sets 4. Dropdown fields, colour rows, tabs and the chip keep their own (4, 4, 4, 6).
- Kolbox's two variables become `--kol-radius-5` in kol-theme; fxr's local rule retires (ticket).
- Acceptance: a Kolbox Button and Input on media read radius 5; fxr's sheet carries no `--kol-btn-r` or `--kol-input-r`; Default 0 pixels changed.

## W8 — One menu list every trigger draws (P14, P25)

Read 2026-12-06: Dropdown draws its own list (`.kol-dd-list`, `Dropdown.jsx` 410); ButtonSplit, ContextMenu and Menu go through `MenuList`; the showcase has 15 menu previews and no map of trigger to menu.

### 8.1 — The list's name and variants — ruled 2026-12-06
- His ruling (P25): one list for split button, button dropdown and fxr's menus, its variants named. In code it is `MenuList` (his "control-menu-list"), with three variants by row: `plain` (label and key: menus 5, 7), `choice` (a ✓ column: 2, 6, 3's submenu), `icon` (a glyph column: 1, 3, 8, 9's lower rows).
- Parts any variant takes: a head (avatar 1, label 4, field 7), dividers, a key, a submenu chevron, a dimmed row (8's Morph), app tiles (9).

### 8.2 — Every trigger draws it and names its variant — ✅ built 2026-12-06
- Closed on: 0 `<MenuRow>` outside `MenuList` (grep across packages and apps; Dropdown and Combobox keep `.kol-dd-list` as the frame their MenuList sits in); under kolbox the Kinds menu reads check 18, label 40, 0 trailing marks; the showcase Controls set has a Menu map page with the nine fxr pictures (`public/fxr-menus/`) beside KOL triggers, read live: sort 128 by 88, the play split 171 by 64 with check 18, icon 40, label 64, the file menu 160 by 229, Effects 160 by 184, icon rows label 44, large rows icon 20 label 48, all as fxr; an inventory table maps trigger to list and variant. Default 0 pixels changed (bucket, Kinds and file context menus, `_local/trash/_media/167-kolbox-reference/w8-*`). Backups `_local/retired/169-media-kolbox-menus/`. Open: fxr's `kolbox.css` 595 retires (W12 ticket).
- Dropdown, ButtonSplit, the menu button, ContextMenu and submenus draw the one list; Dropdown's `.kol-dd-list` retires into it. A multi-select is `choice`: its check in the left column, no trailing mark (P14: today label at x32, check at x138).
- One inventory row per trigger naming its variant (`docs/documentation/03-components/01-inventory.md`); the 15 previews fold into one showcase page, each trigger beside fxr's picture of its menu.
- Acceptance: 0 menu lists outside `MenuList` (grep); the nine fxr menus drawn in KOL with 0 values outside 4.1's menu table, read live.
- Acceptance: the Kinds menu's checks at x16, labels at x40, 0 trailing marks; the showcase page shows the nine pairs; Default 0 pixels changed.
- 4.1's x values, from the panel edge: a check at 18 and its label at 40 (corrects "x16" above); an icon at 20 and its label at 44; check and icon, 18, 40, 64. fxr's local rule that keeps the check column on icon rows (menu 6) moves into `MenuList`'s `choice` variant and retires in fxr (ticket).

## W9 — The Columns preview behaves as Finder's (P11)

### 9.1 — The preview is the column after the last one — ✅ built 2026-12-06; SUPERSEDED for the explorer 2026-12-07 by plan-2026-12-06-media-explorer-back W1 (MediaLibraryPages' preview is docked again, `inline` on request)
- Closed on: media's Columns under kolbox with a file picked, the last column ends at 721, the preview fills 721 to 1391 (the browser's inner edge), its 320 content centred (both centres 1056); Rows and Grid untouched (the change is ColumnBrowser's inline path and MediaLibraryPages' default). Backups `_local/retired/170-media-kolbox-columns/`. Open: kol-website passes `previewPlacement="dock"` (W12 ticket).
- Cause: media docks the preview at the right edge (`previewPlacement = 'dock'`, from kol-website's ColumnPreviewDocked), leaving empty columns before a fixed pane.
- Media's Columns uses ColumnBrowser's `inline` placement, the pane filling the rest of the width with its content capped and centred. kol-website keeps `dock` as a prop it passes, and gets a ticket.
- Acceptance: with a file picked two levels deep, the preview's left edge equals the last column's right edge and its right edge the browser's; content capped and centred; Rows and Grid unchanged; the ticket filed.

## W10 — fxr's parts KOL lacks (P26)

### 10.1 — Built, and shown where he can check them — ✅ built 2026-12-06
- Closed on: KOL `SearchPopover` and `HomeRail` (on NavRow's new `iconColor` and `lit`) read live under kolbox dark equal to fxr's: the rail 240 on #282828, head 48, trigger 8,8 184 by 32 radius 4, title 13/22 550 at 45, the bell 200,8, field 8,48 224 by 32 radius 8, rows 28 at a 32 pitch with the glyph at 15 and the label at 44, the selected fill 57 67 96, Starred at 474, the foot 852 by 48; the panel 380 on #282828 radius 13 pad 8, field 364 by 32, filter rows 40, file rows 48, the chip 47 by 24 (kolbox's chip had lost fxr's clear 1px line and its 6 gap: restored), Recent 11/15 400 #b2b2b2. The colour picker ruled: KOL's `ColorPickerPopover` is the one (fxr's PopoverPaint is it class for class, 240 by 487, header 40, equal), fxr's four other paint kinds stay fxr's. The showcase Controls set's fxr parts page shows each beside fxr's picture (`public/fxr-parts/`). Backups `_local/retired/171-media-kolbox-parts/`. Open: fxr draws `HomeRail` and `SearchPopover` from KOL (W12 ticket).
- Each "missing" or "differs" row in 4.1's parts table is built in KOL from fxr's code, data as props (as 3.1), or moved by 0.1's swap.
- Acceptance: every row has a showcase preview beside fxr's picture; each part equals fxr read live.
- 4.1's rows: the search popover (380, field 32, filter chips with hints, Recent rows) and the Home rail (`HomeRail.jsx`) are missing; the colour picker differs (fxr's `PopoverPaint.jsx` beside KOL's `ColorPickerPopover`: one is kept, its call ruled when built). Sign in and the style editor compose KOL parts and need nothing.

## W11 — Media in the library, one Figma file (P6, P7)

### 11.1 — The Media page
- Pasted 2026-12-06 at library node `3221:24459`. Every instance is relinked from the published copy to the library's own component; the page named per PAGE-SETUP.
- Acceptance: 0 remote and 0 detached instances on the page; his three sections as pasted; the KOL Figma audit 0 errors.

### 11.2 — Masters and the Kolbox screens
- Masters for `MediaPicker` and W10's parts, built from the code's tree, Default and Kolbox as variable modes. A Kolbox section on the Media page: the explorer, the bucket menu open, the picker open, 1440×900.
- Acceptance: each master's tree equals the code's (0 loose frames); each screen equals its live page box for box; audit 0 errors; waits on his publish.

### 11.3 — The media file retires
- After his publish, ◇ kol-ds-ui--media is his to archive; references to `GqMIvP0T7WKfH8QjFCl98c` are repointed to the library's Media page.
- Acceptance: 0 references left in kol-ds-ui's docs and plans.

## W12 — Close

### 12.1 — Pairs, log, tickets — ✅ built 2026-12-06
- Closed on: four pairs in `_local/screenshots/`, fxr then ours under kolbox dark: the window 028 and 029, the bucket menu 030 and 031, the Rail 032 and 033, the page 034 (fxr's Home) and 035; working pictures stay in `_local/trash/_media/167-kolbox-reference/`. Tickets filed: kol-fxr `MediaKolboxDrawFromKol` (HomeRail and SearchPopover from KOL; retire `kolbox.css` 536, 588 to 591, 595; the selected ink), kol-website `ColumnsPreviewDock` (9.1); both in this lobby's Filed elsewhere. Gates 40 clean.
- Pairs in `_local/screenshots/` (fxr then ours): the page, the bucket menu, the window, the Rail. Working pictures move to `_local/tmp/`.
- Phase log entry; tickets to kol-fxr (draw from KOL's parts, retire its copies) and kol-website (9.1).
- Acceptance: four pairs saved; both tickets filed; `pnpm validate` all gates clean.

## Order

W4 → W5 → W6 → W7 (7.1 first) → 8.2 → W9 → W10 → W11 → W12.

W4 first, since W5 to W10 measure against it. 7.1 and 7.2 first in W7, since they undo parts of 2.1. 7.6 after 8.2, since it draws the one list. W11 last of the build, since Figma copies the built code.

## Renumbering, 2026-12-06

| Was | Now |
|---|---|
| 3.3 | 5.1 |
| W4 (Figma) 4.1, 4.2, 4.3 | W11: 11.1, 11.2, 11.3 |
| W5 (Close) | W12 |
| 6.1, 6.2 (Tag) | 7.4, 7.5 |
| 7.1 (tag suggestions) | 7.6 |
| 8.1 (preview well) | 5.2 |
| 8.2 (preview placement) | 9.1 |
| 9.1 (Rail ground) | 5.1 |
| 9.2, 9.6, 9.8 (Rail type, labels, keys) | 6.1 |
| 9.3 (focus) | 7.1 |
| 9.4 (multi-select check) | 8.2 |
| 9.5 (strokes) | 5.3 |
| 9.7 (choice width) | 7.3 |
| 10.1 (role map) | 4.1 |
| 10.2 (text reads the map) | 6.1 |
| 10.3 (tool wells) | 5.2 |
| 10.4 (Dropdown tone) | 7.2 |
| 11.1, 11.2 (fxr doc) | 4.1, 4.2 |
| 12.1, 12.2 (menu list) | 8.1, 8.2 |
| 13.1, 13.2 (missing parts) | 4.1, 10.1 |

**Folded 2026-12-06:** W11 continues in plan-2026-12-06-media-one-build W4.
