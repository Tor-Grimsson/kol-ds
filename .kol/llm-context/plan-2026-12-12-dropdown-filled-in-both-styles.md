# Plan — The Dropdown is filled in both Styles, outline is a variant

**Raised:** 2026-12-12, him, on kol-website's ticket KolboxComponentsNotAligned (`lobby/inbox/`). Points verbatim:
- P1: "why does it need to be decided? isnt it just an option? I think filled default, but outline is a variant right?"
- P2: "but why is it a change in kolbox default, why are they not the same? kolbox and default shouldnt have different settings?"
- P3: "but dropdown is outline default in kolbox and filled in default? thats a mismatch?"
**Status:** CLOSED 2026-12-13. Built and published (kol-theme 0.277.0, kol-component 0.437.0). The estate step is done: kol-fxr's KolRelease0437Breaking names its changes, and kol-website's tickets closed with the version.
**Shape:** W › phase › list.
**Laws carried:** a Style is values only, it never picks a control's look (ARCHITECTURE 8); one build per control; smallest change; another repo's code changes only by ticket; nothing deleted, out goes to `_local/retired/`; a catalog doc moves with its file; gates and publish only on his word (11).
**How a phase closes:** measurable acceptance line first, gates green on his word, then Playwright against his own words.

## What was read (2026-12-12)

- The plain Dropdown (no `variant`) is a Button-built trigger, `.kol-dd-trigger`. On Default it is filled. Under Kolbox one rule strips the fill and draws a line: `[data-theme-variant="kolbox"] .kol-dd-trigger { background-color: transparent; border: 1px solid var(--kol-ui-line); border-radius: var(--kol-radius-4); … }` (`packages/theme/kol-components-molecules.css` 3463). That rule is the mismatch.
- The Input is filled in both Styles (`--kol-input-bg`, the field fill). So under Kolbox an Input is filled and the Dropdown beside it outlined: the website's foundry form.
- The Dropdown already has the outline as a variant: `variant="outline"`.
- Corners under Kolbox: Button and Input read radius 5 (`--kol-input-r: var(--kol-radius-5)`, "as the button"); the same Kolbox rule pins the Dropdown to radius 4.
- kol-fxr is not on this build. 40 of its 44 Dropdowns pass `variant="kolbox"`, which draws a second build (`DropdownField`, `.kol-dd-field`) that this plan does not touch. Its other 4 are plain Dropdowns and would turn from outlined to filled.
- This reverses one line of the 2026-12-08 ruling (plan-2026-12-08-one-build-per-control 2.2: "filled against outlined (the Dropdown) is colour"), on his P1 to P3.

## W1 — One look for the plain Dropdown (P1, P2, P3)

### 1.1 — Kolbox stops stripping the fill — ✅ built 2026-12-13: on the showcase's Dropdown page, the plain trigger's fill equals the Input's in all four (Default and Kolbox, light and dark); outline transparent with a visible line in all four; the old rules in `_local/retired/201-kolbox-dropdown-outline-rule/`
- The Kolbox rule keeps its values (font, size, ink) and loses `background-color: transparent` and the drawn line; its open and grey rules are trimmed to match. The trigger then takes the field fill in both Styles, as the Input does.
- The removed declarations go to `_local/retired/` with a note.
- Acceptance: a plain `<Dropdown>` and an `<Input>` side by side compute the same background colour at rest, on Default and on Kolbox; `<Dropdown variant="outline">` computes a transparent background and a visible 1px line on both.

### 1.2 — Kolbox's Dropdown takes Kolbox's corner — ✅ built 2026-12-13: Button and Dropdown 5 on Kolbox, 4 on Default. Then on his word 2026-12-13 ("4 px is better then 5px") every Kolbox control corner went to 4, so all three are 4 in both Styles. The small Input stays 4 on Kolbox (a Kolbox rule pins small fields, `kol-components-atoms.css` 76), left out as below
- The trigger reads radius 5 under Kolbox, as its Button and Input do; Default stays 4.
- Acceptance: under Kolbox, Button, Input and the Dropdown trigger at `sm` compute one border radius; under Default all three compute 4px.

### 1.3 — The books — ✅ built 2026-12-13: the inventory row and the kolbox reference carry it; the showcase's Dropdown page already offers Outline in its picker
- Dropdown's inventory row and the kolbox reference say: filled by default in both Styles, `variant="outline"` for the line.
- Acceptance: both docs carry the sentence; the showcase's Dropdown page shows a filled default and an Outline example in both Styles.

## W2 — Close — ✅ done 2026-12-13

### 2.1 — The estate
- A ticket to kol-fxr: its 4 plain Dropdowns turn filled on the next kol-theme; add `variant="outline"` where it wants the line. Its 40 `variant="kolbox"` Dropdowns do not move.
- A note on KolboxComponentsNotAligned with the version; kol-website rechecks its form.
- Acceptance: the fxr ticket is filed naming the 4 files; the note cites the published version.

## Left out, on purpose

- MOVED 2026-12-13 to plan-2026-12-13-no-variant-names-a-style.md. Was PARKED 2026-12-12 on his word ("park that for later"): the second build, `DropdownField`, still drawn when `variant="kolbox"` is passed, though that word is meant to do nothing since 2026-12-08. The fix: retire it, and kol-fxr's 40 move to plain Dropdowns with `variant="outline"`.
- Small Input's corner under Kolbox, and the rest of KolboxComponentsNotAligned's radius point beyond these three controls.
