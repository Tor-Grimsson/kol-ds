# Plan — Figma: the phone kit and the four loose parts

**Raised:** 2026-12-26, after the publish of the phone kit. Points verbatim:
- "when its done the update figma , u need a plan for it?"
- "the mobile parts go in?"
- "yes /p plan it and arm it to go when ur free"

**Status:** BUILT, 2026-12-26: 18 masters, 8 screens, sync gate 0 with 300 drawn. 3.2's audit reads 0. Open: the PhoneNav master is out of date against the code; the library and Code Connect are not published. Every call in it is decided.
**Shape:** W › phase › list.
**Laws carried:** the KOL Figma LAW and the kol-figma skill, read before the first write; a master is measured from the live code, never drawn by eye; values are bound to variables and text styles, none typed in; one master per code part, named as the export; nothing is deleted in the file, it moves to the file's trash page; `figma/sync-verdicts.json` changes only on the rows this plan names; no code in `packages/` or `apps/` changes; the library is not published from here, that is his.
**How a phase closes:** on its measurable acceptance line. The look and the gates happen once, when the plan closes; nothing here moves.

## What is drawn

Eighteen parts ruled `no-drawing` with the reason "Not drawn yet, waits on his keep" on 2026-12-26. Each becomes a master and its row flips to `keep`.

| Group | Parts | Library page |
|---|---|---|
| Phone bars | `PhoneTitleBar`, `PhoneFootBar`, `PhoneTabs` | Phone |
| Phone data | `PhoneCard`, `PhoneFigures`, `PhoneTable`, `PhoneValueRow`, `PhoneChips`, `PhoneStepper` | Phone |
| Phone rows and presses | `PhonePress`, `PhoneListRow`, `PhoneRow`, `PhoneCaption`, `PhoneHero` | Phone |
| Loose parts | `Text` (Atoms), `CardSection`, `NavGroup` (Molecules), `OutputFrame` (with the shell's frames) | as named |

Not drawn, and their rows stay as they are: `PhoneScreen`, `PhonePage`, `PhoneWindow`, `PhoneWindowRail`, `PhoneRailPage`, `PhoneDeskOnly` (whole frames), `PhoneStack`, `PhoneStrip`, `PhoneSection` (layout only), every Chess, Database and module part.

Sources: the code in `packages/shell/src/PhoneScreen.jsx`, `PhonePage.jsx`, `packages/component/src/atoms/Text.jsx`, `molecules/CardSection.jsx`, `molecules/NavGroup.jsx`, `packages/shell/src/OutputFrame.jsx`; the showcase pages PhoneScreen and PhoneRail on the showcase's dev server; the numbers in `docs/documentation/10-products/02-chassis/04-phone.md` (Tokens, Sizes).

## W0 — Ground

### 0.1 — Phone variables

- Read the phone tokens in `packages/theme/kol-design-tokens.css` (margin, the four type sizes with their line heights, the two weights, the control radius, the row height on a phone) against the library's variables and text styles.
- Add each one that is missing, in the collection and group its desk sibling is in, named as the token.
- Acceptance: a script over the file lists every `--kol-phone-*` token with a variable or text style of the same value; missing 0.

### 0.2 — Measure

- Open each of the 18 parts on its showcase page at 428 wide (the loose four at desk width) and read box, padding, gap, type, weight, colour role and radius for every state the page shows.
- Write the readings to `_local/tmp/NNN-figma-phone-kit/measures.json`, one entry per part and state.
- Acceptance: the file holds 18 parts, each with at least one state and no empty field.

## W1 — Phone masters

### 1.1 — Bars

- `PhoneTitleBar`: lead (back, close, none), title, end slot. `PhoneFootBar`: 4, 5 and 6 presses, with and without names. `PhoneTabs`: a tab with lit on and off, and the row.
- Acceptance: 3 masters on the Phone page; each one's box and type within 1 of its reading; 0 unbound fills, strokes, radii or text.

### 1.2 — Data

- `PhoneCard` (title on and off, flush on and off, body slot), `PhoneFigures` (2 and 3 figures, note on and off), `PhoneTable` (head row, a row plain and dense, tinted on and off, first column with a picture), `PhoneValueRow` (plain and press with chevron), `PhoneChips` (round button, pill lit and unlit, the row), `PhoneStepper`.
- Acceptance: 6 masters; same two measures as 1.1.

### 1.3 — Rows and presses

- `PhonePress` (plain, accent, field with chevron, icon on and off), `PhoneListRow` (icon on and off), `PhoneRow` (picture, icon, second line and end on and off), `PhoneCaption`, `PhoneHero`.
- Icons are instances of the Iconset masters, the solid ones where the code names a solid.
- Acceptance: 5 masters; same two measures as 1.1.

## W2 — Loose parts

### 2.1 — Text, CardSection, NavGroup, OutputFrame

- `Text`: one set with `variant` (8) by `ink` (6) only where the code draws a difference; a variant that takes its holder's style is one row. `CardSection`: title, control slot, body slot. `NavGroup`: label, open and shut, rows slot holding `NavRow` instances. `OutputFrame`: the frame with its body slot, shadow from the Effects styles.
- Acceptance: 4 masters on the pages named above; within 1 of their readings; 0 unbound values.

## W3 — Sync

### 3.1 — Verdicts, masters, Code Connect

- Flip the 18 rows in `figma/sync-verdicts.json` to `keep` and drop their reason. Retake `figma/masters.json`. Write a Code Connect file for each under `figma/` the way its neighbours are written.
- Acceptance: `node scripts/validate-figma-sync.mjs` reads 0 violations and its drawn-and-linked count is up by 18 (282 to 300).

### 3.2 — Showcase frames

- Add the 14 phone masters to the library's PhoneScreen showcase frame and the 4 loose ones to their groups' frames, as `10-figma/14-showcase-pages.md` builds one.
- Acceptance: each of the 18 masters has 1 instance or more on a showcase frame; the skill's audit and nesting check read 0 on the pages touched.

## W4 — Chess phone screens

### 4.1 — Eight screens from the masters

- Home, Games, Board, Explore, Play, Choose time, the game in play and More, at 428 by 926, dark, on the page the library keeps for app screens. Each is built from instances of the W1 masters and the existing `PhoneNav`.
- The board and the game cards' boards are pictures taken from the live app, since Chess parts are not drawn. Player rows, the moves strip and the time tiles are plain frames bound to variables, named after their code part.
- Acceptance: 8 frames; each one's parts within 4 of the same parts in `tools/phone-compare.js`'s measures; 0 detached instances; 0 unbound values outside the board pictures.

## Close

- One look: each W1 and W2 master beside its showcase picture, and each W4 frame beside `_local/trash/_media/screenshots/988` to `995`. A difference I can see is fixed before he is shown anything.
- Docs: `docs/operations/10-figma/15-sync-table.md` is regenerated by the gate; a row per new master in `10-figma/10-atoms.md`, `11-molecules.md` and `13-remaining-groups.md` where their siblings stand.
- Report to him: the node ids, what is waiting on his publish of the library, and anything not drawn with its reason.
