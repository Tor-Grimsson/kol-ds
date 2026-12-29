# Plan — Button, seven looks

**Raised:** 2026-12-19, chat about the Button set in Figma. Points verbatim: "the button is FUCKING BLOATED"; "how can we slim it down to the 7 we talked about?"; "destructive can stay its fine, but lets call it danger like before"; "but where is accent button?"; on field, "this can be seperate button, it has nothign to do with button component"; on disclosure, "sounds like another button that will drift" and "one opens something the other goes to link?"; on `quiet`, "can be replaced by ghost?"; on Figma, "buttons in figma dont need half of those states"; on `pressed`, "this is the kind of drift we are trying to avoid! and why is every 'pressed' the same?"; on the page with Toggle, "yes but we are missing the base button", then "perfect"; on the icon sets, "is button icon not just button without text? same with toggle icon?" and "sounds to me like added noise".
**Status:** W0 to W3 built 2026-12-19 and published. Figma is out of this plan (his word 2026-12-20); W4 and 6.5 moved to `plan-2026-12-20-button-figma.md`. W5: the page is approved and the code is built, not published. The demo pages are in `_local/reference/`. W6: the looks get new names in every button. 6.2, 6.3, 6.4 and 6.7 are built in code, not published, and `/demo/button` draws the real parts. W7 (2026-12-20): the tool bars, drawn on `/demo/button` and looked at one by one, are built in code 2026-12-20, not published, and `/demo/button` draws the real parts. W8, Input, InputGroup and ToolRail, is built in code 2026-12-20, not published, and the page draws the real parts. W9 to W13 (written, reviewed and accepted 2026-12-20): the single-purpose buttons and inputs, the labels, the hardware names and the page; nothing in them is built except the Combobox and SegmentedField sections on the page. Open, in the order of W14: W9 to W13, then W15. 7.12 and 7.13 parked. The publish, the apps' tickets and the old names' drop are in `plan-2026-12-20-button-publish.md`.
**Order:** W14 holds it. No publish is in this plan: he views the page first (his word 2026-12-20).
**Shape:** W › phase › list.
**Laws carried:** one component set, a look is never a theme (ARCHITECTURE §8); never delete, retire to `_local/retired/NNN-<what>/`; old names stay as aliases with a row in `docs/operations/01-release/04-retirements.md`; gates run last and only on his yes (§11); no publish without his word; no git.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

**The seven looks, all through `variant`:** primary, accent, secondary, outline, ghost, danger, text. W6 makes them eight and gives primary and secondary new meanings. Nothing set stays as it is today: the grey fill, and no fill on an icon alone.

**Today:** 14 looks through three settings (`variant` 7, `kind` 5, `tone` 2 more), 34 settings, 284 lines.

## W0 — The button sheet

### 0.1 — A demo page of the finished button ("view the buttons together like you would set them up in figma, with hover states and labels")
- Cause: no page shows the whole button side by side.
- It shows the end result and nothing else (his word 2026-12-19: "I dont want demo page to show anything but the end result"): the seven looks, no old names, nothing that is leaving, no before and after.
- `/demo/button` in `apps/showcase`, the full width, outside the docs frame. It runs in dev only and never in the public build.
- Rows are the seven looks, labelled at the left: primary, accent, secondary, outline, ghost, danger, text. Each has a text row and an icon row; text has a row with its chevron, closed and open, in place of the icon.
- Columns are the states, labelled on top: rest, hover, held, on, focus, disabled, loading. Each is drawn standing still, read from the button's own hover and press values; the real hover still works on the rest column.
- Under them, one block for the four sizes and one for round corners. One switch at the top, light or dark.
- `variant="text"` (1.1) is built with the page, since the sheet needs all seven.
- Acceptance: seven looks, seven states, 0 empty cells, 0 unlabelled rows or columns; the drawn hover computes the same fill, ink and line as a real hover in light and dark, for every look; words on the page that name an old look or setting: 0; the public build holds no `/demo/button`.
- Built 2026-12-19: 16 rows, 7 states, 112 cells, 0 empty; the drawn hover and press equal the real ones in light and dark; the public build holds no sheet. A danger icon alone drew as ghost, and is red now.

### 0.2 — The Figma page, seen before Figma is drawn ("LIKE FUCKING FIGMA excactly 1:1 match") — ✅ built 2026-12-19
- `/demo/button4` is the page before the icon sets were merged (0.3): `apps/showcase/src/demo/ButtonFigma.jsx`, dev only, on the measured frame, header, labels and gaps of the Button page in `❖ library--kol-ds-ui`.
- `/demo/button2` (364 drawings) and `/demo/button3` (52, with `pressed` on Button) are the turned-down rounds.
- Review: the Toggle sets first drew Button's ghost and secondary. They draw the real `Toggle` now, and its `plain` look is added as a third row of Toggle icon.
- Acceptance: ButtonBase 3, Button 21, Button icon 18, Toggle 8, Toggle icon 12, with 0 empty cells and 0 parts past a frame; each Toggle's drawn hover equals its real one, and on differs from rest and from hover. Read and true. The two icon sets were ruled out after; see 0.3.

### 0.3 — The page shows three sets, not five ("sounds to me like added noise") — ✅ built 2026-12-19 as `/demo/button5`, approved
- Cause: `/demo/button4` draws Button icon and Toggle icon as their own sets. In code the icon alone is a setting of Button and of Toggle, so the two sets are parts that do not exist.
- The page holds ButtonBase, Button and Toggle. The icon alone is a setting, so it is one example under each set and has no drawings ("isnt this fucking prop!!!").
- Acceptance: sets on the page: 3; Button 21 drawings, Toggle 12, ButtonBase 3; 0 empty cells and 0 parts past a frame.

## W1 — The extra looks leave Button

### 1.1 — `link` becomes `text`, and disclosure goes into it
- Cause: `link` names a job, but it only sets a look, so opening and going somewhere read as one thing.
- `variant="text"`: words, no fill, no line. The underline on hover shows only with an `href`.
- The chevron of a text Button turns when `aria-expanded` is true. Built for the text look only: NavRail and others swap the icon themselves, and would turn twice.
- `ButtonDisclosure`'s uses (CodeBlock, and two in `apps/showcase/src/ComponentPage.jsx`) become `<Button variant="text" iconLeft="chevron-down">`. `ButtonDisclosure` stays one release as an alias.
- Review: `Link` (kol-component) is already "a small text button" with `onClick` or `href` and an underline on hover. See 1.7 before this is built.
- Acceptance: `kind="disclosure"` in `packages/` and `apps/`: 0. A text button with `href` computes an underline on hover, one without computes none, and the open chevron computes 180 degrees.

### 1.2 — field becomes `RailFieldButton`
- Cause: it is a row of the editor's right rail, drawn by Button only for its press.
- A new part in kol-component on `ButtonBase`, taking the leading swatch or icon, the label, `pressed`, `muted` and `disabled`. It draws what `variant="field"` draws today.
- `RailSections` and `RailEffectRow` use it. The three uses in fxr go by ticket (3.2).
- Acceptance: the fill, ink, height, padding and open outline compute the same before and after, in light and dark; `muted` and `isField` in `Button.jsx`: 0.
- Built 2026-12-19: the five rail rows compute the same as before, light and dark.

### 1.3 — tab and tab-filled go to the parts that draw them
- Cause: they are the looks of MenuTrigger, Toggle, ToggleGroup and TabsRow, and Button carries them.
- Those four keep their looks under their own class. The one direct use in KOL, in `ShellLayout`, takes MenuTrigger or ghost, whichever it is.
- Acceptance: those four compute the same fill and ink at rest, hovered, on and disabled, before and after, in light and dark; `tab` in `Button.jsx`: 0.
- Built 2026-12-19: MenuTrigger, Toggle, ToggleGroup and TabsRow compute the same as before, rest and hover, light and dark. `ShellLayout` took ghost.

### 1.4 — nav becomes ghost
- Cause: two looks with no fill at rest and the same hover fill. Ghost's words are fainter at rest.
- KOL's uses move to `variant="ghost"`. The current-page rules on `.kol-btn-nav` (rail, shell, workshop) move to `[aria-current="page"]` on the ghost button in the same places.
- ModalHeader's hand-written `kol-btn kol-btn-nav` classes become a Button.
- Review: this is the widest change on screen. Every nav button at rest goes from ink at 80 percent to ghost's 64, in 57 places here and 35 in the apps.
- Acceptance: `variant="nav"` in `packages/`, `apps/`, `showcase/` and `workbench/`: 0; a current page in each rail computes the fill and ink it does today.
- Built 2026-12-19: icon buttons and the current page compute the same; words went from 80 to 64 percent. ModalHeader's still title is plain text, since it is never pressed.

### 1.5 — The old `tone` goes
- Cause: `variant` took its place on 2026-12-17, and two looks, sunken and the page-colored secondary, are reachable only through `tone`.
- KOL's uses of every `tone` on Button move to `variant`: primary, grey and faint to secondary, inverted to primary, the rest by name. Sunken (ColorInputRow, SourceCard, CaptureCard) and the old secondary become secondary and turn grey.
- `tone` on ButtonSplit becomes `variant` the same way; its own `variant` (joined, tool, action) is read first so the two do not clash.
- Review: only Button and ButtonSplit lose `tone`. Eighteen other parts take it (Dropdown, Input, IconFrame, Toggle and more) and are not in this plan.
- Review: a Button with nothing set still takes the tone of a `kol-tone-*` wrapper around it. Two places use that, both in kol-branding; they go in its ticket, and the inheritance drops with 3.3.
- Review: 19 files hand Button a computed `variant` (RowMenuButton, DropdownStepper, SectionNewsletter and others); each is read by hand for an old name.
- Acceptance: `<Button` with `tone=` in `packages/`, `apps/`, `showcase/` and `workbench/`: 0.
- Built 2026-12-19: ButtonSplit has `variant` for the look and `joined` for the pair.

### 1.6 — bare, plain and control go
- Cause: `bare` and `plain` draw nothing, which is what `ButtonBase` is for. `control` is ghost, and nothing sets it.
- KOL's `bare` and `plain` uses become `ButtonBase`.
- Acceptance: `kind=`, `variant="bare"` and `variant="plain"` on Button in `packages/` and `apps/`: 0.

### 1.7 — `Link` goes, and the text look does its job ("arent we trying to fucking simplify") — ✅ built 2026-12-19
- Cause: two parts draw words with no fill. `Link` is the older one, and Button's `link` look and the chevron one are already one look, `text` (1.1).
- Ruled 2026-12-19: each `<Link>` becomes `<Button variant="text">`. The words go from teal to the text look's grey, with the underline on hover when they go to an address.
- Uses here: Toast, RailFind, WindowSignIn and the showcase's Figma page, with one example in each showcase.
- WindowSignIn and the Figma page have it inside a sentence. Those two take the height and side padding off with `className`, as 2.2 rules, and keep the sentence's type size.
- `Link` stays one release as an alias that draws the text look and warns once, with a row in the retirement ledger. Its showcase page goes to `_local/retired/`, and its inventory row and Toast's are rewritten.
- Acceptance: `<Link` from kol-component in `packages/`, `apps/`, `showcase/` and `workbench/`: 0; `--kol-link-ink` is read by nothing; the two lines with a sentence compute the same height and word spacing as before.
- Built: the in-sentence lines measure 24 high and 128.8 wide, the same as plain words. `LinkPreview` keeps a showcase page of its own; the rest of the old page is in `_local/retired/291-link/`.

## W2 — Button itself

### 2.1 — One setting for the look
- `kind`, `tone` and `muted` leave the documented settings. Their old values still draw, each with one warning in dev, for one release.
- The alias rows go in the retirement ledger, with the replacement for each.
- `scripts/validate-variants.mjs` reads the new list.
- Review: the theme's classes cannot simply leave. `.kol-btn-nav`, `-tab`, `-tab-filled`, `-field`, `-quiet` and `-narrow` are on the theme's class baseline, so each stays as a marked alias until 3.3 (retirements rule R5).
- Review: `docs/documentation/00-overview/06-one-system.md` rows 11 and 14 still say a colour is a tone and `variant` is a job only. They are rewritten to this plan, and `03-components/05-control-chrome.md` where it names Button's tones.
- Review: the old showcase (`showcase/`, 9 nav and 8 `tone`) and `workbench/` (1 nav, 9 `tone`) move with KOL's own uses.
- Acceptance: `LOOK` holds exactly seven names; each old name warns once and draws its replacement.
- Built 2026-12-19: every old name draws what took its place, measured side by side, and warns once.

### 2.2 — The other settings, 34 down to 20 (ruled 2026-12-19: "ok update plan")
- Cause: settings were added one at a time and never counted, so eight have no use and three repeat what a look or another setting does.
- **Gone, no use anywhere (review: read again, spreads included):** `iconRightHover`, `iconOnlyHover`, `iconGap`, `glyph`, `keepFocus`.
- **Built as proposed, all three gone** (the Kbd example is in `_local/retired/290-button-seven-looks/`): `kbd` has a showcase example of its own (Kbd, "In a button", two buttons) and no other use; `animateIcon` and `iconLeftHover` are used once, together, in the showcase's Card example. Proposed: all three go and the two examples with them, since no app uses them.
- **`selected` goes into `pressed`** (13 uses, 10 in KOL and 3 in the apps).
- **`quiet` becomes `variant="ghost"`** (29 uses: 7 in KOL, 11 in kol-website, 11 in kol-branding). It fades a working button exactly as much as a disabled one.
- **`narrow` goes** (3 uses: Export in `RightRail`, Export in Folio's `Writer`, Previous and Next in `Pagination`). They take the size's own padding. If Export is too wide in the rail, the rail sets it with `className`.
- **No padding setting.** The size decides the padding; a real exception is a `className` at the place that needs it.
- `kind`, `tone` and `muted` go in W1, which makes 20. `iconSize`, `confirmIcon`, `confirmed` and the rest stay.
- `selected`, `quiet` and `narrow` keep working for one release with a warning, as in 2.1.
- Acceptance: `Button.jsx` documents 20 settings (23 if the three in TALK stay); uses of the eleven on Button in `packages/` and `apps/`: 0; the three `narrow` places compute the padding of their size.

### 2.3 — The Button page
- The showcase page shows the seven looks in this order: primary, accent, secondary, outline, ghost, danger, text. Accent is new on it, and Link becomes Text.
- The inventory row for Button is rewritten to what it takes now.
- Acceptance: seven look examples on the page; the settings listed there equal the ones in `Button.jsx`.

### 2.4 — `pressed` leaves Button, and Toggle is the button that stays on — ✅ built 2026-12-19
- Cause: Button and `Toggle` both do the job, and the theme holds one pressed color for every look, so a blue or a red button turns grey. React Aria, Base UI and Radix all keep it out of Button.
- Review: `Toggle` keeps the look it has today. Measured, it is not ghost or secondary: off it has full ink, its hover is one grey stronger, and on it takes `--kol-state-on`, which differs from rest and from hover. Redrawing it as ghost would have changed its 97 uses.
- `Toggle` already draws Button, on `ButtonBase`. It hands Button the pressed class and `aria-pressed` itself, so Button needs no `pressed` setting.
- The `plain` Toggle moves from its own `<button>` onto `ButtonBase`. Its icon colors (`tone`) stay.
- Button keeps `pressed` working for one release with one warning, with a row in the retirement ledger.
- Review: ToggleGroup, TabsRow and MenuTrigger keep their own looks from 1.3 and do not change.
- The showcase's Button page loses its pressed example. The inventory rows for Button and Toggle are rewritten.
- Acceptance: every Toggle computes the same box, fill, ink and line as before, off, hovered, on and disabled, in light and dark; `Button.jsx` documents 18 settings and no `pressed`; `<button` in `Toggle.jsx`: 0.
- Built: 170 parts measured before and after in light and dark. Only Pagination's current page (hover one step stronger) and Toast's action changed.

### 2.5 — A button that opens something says so with `aria-expanded` — ✅ built 2026-12-19
- Cause: 37 of the 87 Buttons that set `pressed` are not toggles. They open a menu, a popover or a rail, and `pressed` is used only to keep them lit. For those the ARIA button pattern asks for `aria-expanded`, and `aria-pressed` tells a screen reader the wrong thing.
- A Button with `aria-expanded="true"` holds its own look's hover fill while it is open. One rule in the theme, for every look, with no new color and no new drawing in Figma.
- The 37 drop `pressed` and set `aria-expanded`. They stay Buttons, and the round white one in `VariantsControl` stays primary.
- Review: a secondary one that is open gets the hover grey; today it looks the same open as closed. A ghost one computes the same as today.
- Review: the text look's chevron already turns on `aria-expanded` (1.1) and is not touched.
- Acceptance: of the 37, `pressed=`: 0 and `aria-pressed`: 0; an open Button of each look computes its hover fill and ink, in light and dark.
- Built: every look, words and icon, computes its own hover while open, in light and dark. The text look is left out on purpose: `/demo/button5` draws it open in its rest grey. A button with `aria-haspopup` keeps its fill, as fxr asked.

### 2.6 — The real toggles move to Toggle — ✅ built 2026-12-19
- 37 Buttons are real toggles (lock, loop, match case, bold) and become `<Toggle>`. Secondary ones become `<Toggle filled>`.
- The settings are renamed at each use: `iconOnly` and `iconLeft` to `icon`, `aria-label` to `label`, and `onClick` to `onChange`, which is given the next value.
- 10 pick one of several (a page number, a view, a language). Each is read by hand: ToggleGroup or TabsRow where it is a set, `aria-current` on the page number, Toggle for the rest.
- 4 are parts that set it on Button: ToggleGroup twice, TabsRow and Toggle itself. They keep it through the pressed class and `aria-pressed`.
- Two ButtonSplits keep their own `pressed`.
- Review: a moved toggle takes Toggle's look. Off, its words go from ghost's 64 percent to full ink; on, it takes the stronger grey; and an icon with a solid twin turns solid when on. The icons that change are listed when it is built.
- Acceptance: `<Button` with `pressed=` in `packages/`, `apps/`, `showcase/` and `workbench/`: 0; each moved toggle still sets `aria-pressed` and computes the same height and width as before.
- Built: page numbers and chess moves became secondary or ghost Buttons with `aria-current`; a saved camera pose and a set media filter became secondary. `pressed=` left on Button in the repo: 0 outside `/demo/button`, which draws the old state on purpose.

## W3 — Out to the apps

### 3.1 — Publish — ✅ published 2026-12-19: kol-component 0.459.0, kol-theme 0.300.0 and seven more; the three fxr tickets closed
- kol-component, kol-theme and every package W1 touched, with the three fxr fixes of 2026-12-19 that are already unreleased.
- Acceptance: the versions are on npm, and the three fxr tickets are closed with their receipts returned.

### 3.2 — The apps' tickets, at the publish — ✅ sent 2026-12-19: six amended; website, branding and fxr have `ButtonSevenLooks`
- Review: seven `KolRelease1217` tickets are still open (atlas, chess, foundry, fxr, hq, mirror, monitor), and they ask for the same `tone` to `variant` move and name `destructive`. A second ticket on the same work is not filed: each open one is amended with this plan's names and that repo's counts.
- kol-website's and kol-branding's are closed, so those two get a new ticket.
- Counts: kol-website (22 nav, 8 bare, 27 `tone`, 11 `quiet`), kol-foundry (29 `tone`, 3 bare), kol-monitor (6 nav, 18 `tone`, 1 `danger` that is right again), kol-branding (6 nav, 1 tab, 11 `quiet`, 2 tone wrappers), kol-mirror (5 `tone`, and a `.kol-btn-nav` rule in `mirror-overrides.css`), kol-fxr (3 field, 2 bare), kol-atlas (1 nav, 1 `tone`), kol-chess (`selected`), kol-hq (read at the publish).
- `pressed` on Button is counted in each repo at the publish, sorted into opens, toggles and choices as in 2.5 and 2.6, and goes into the same tickets.
- Acceptance: seven tickets amended and two filed, each with its receipt here.

## W5 — ButtonGroup and ButtonSplit, the next parts up
His word 2026-12-19: base first, then build from there. The page he agrees on first, then the code. Figma for these parts is out of this plan (his word).

### 5.1 — The page — done 2026-12-19, `/demo/button-group` (`_local/reference/button-group.jsx`)
- ButtonGroup (his word 2026-12-19): `variant` is `buttons` or `icons`, `direction` a prop of its own, `row` or `stack`. `wrap` and `columns` are settings of `buttons`. Each button keeps its own states.
- The row's gap is 8, as stack, wrap and columns; it was 16.
- ButtonSplit, 20: primary, accent, secondary, outline and ghost by rest, hover, open and disabled, made of two Buttons. The open chevron holds its look's hover fill.
- His look 2026-12-19: outline's two halves share one line, disabled covers both halves, and the chevrons open a real Menu on the page.

### 5.2 — The code — built 2026-12-19, not published
- ButtonGroup: `icons` takes icon buttons only. A `value` with `options` and the `sunken` bar are ToggleGroup's job.
- ButtonSplit: words and a chevron, one build of two Buttons.
- ToolSplit, its own part (his word 2026-12-19): the tool bar and the play button, which were ButtonSplit's `iconOnly`. It keeps the 22 icon, the 16 chevron, blue when pressed, and `tool`, `action` and `filled`; the tool's chevron gets its hover back, lost in an earlier release.
- Play at `iconSize={28}` was put in without his go (RightRail, ScreenLanding and the page). 5.3 takes it out.
- Acceptance: old names still draw for one release and warn; 0 hand-drawn `<button>` in ButtonSplit; every look equals the page.

### 5.3 — The player icons, larger ("it uses the space better anyway") — ✅ built 2026-12-19, not published
- Redraw as the Larger row of `_local/trash/_media/screenshots/001-before-888/429-player-icons-same-corners.png`: play, pause, stop, rewind, fast-forward, skip-start and skip-end. Every corner is 2, the line 1.5, and the height 18.5 with the line on the 24 grid (14.6 today).
- `play-reverse` and `reverse` follow the same rule, though the picture does not show them. The solid versions and the two steps are out of this plan (his word); they are parked in `AGENT-CONTEXT.md`.
- The play button goes back to the normal icon size, 22: `iconSize={28}` leaves RightRail, ScreenLanding and the demo page, and Writer's goes from 28 to 22.
- The carets, loop, repeat, shuffle, stop-circle and the two seeks stay as they are.
- Acceptance: every icon named here is 18.5 high with corners of 2; play in the play button is 14 by 17, give or take 1; 0 uses of `iconSize={28}` on a play; the icon checks pass.

### 5.4 — Every button in the bar is a ToolSplit ("why would we use a seperate component ?") — ✅ built 2026-12-19, not published
- A ToolSplit with no menu has no chevron, as Frame in the editor's bar: not there, not faded. It stands on ButtonBase as the rest does.
- `ToolRailSlot` goes. ToolSplit takes over what it does: a switch that is on in grey (Timeline, Loop), two tiles that meet (previous and next), its own icon size, and its key in the tooltip.
- The uses here move: ToolRail, AppFloatNav's playback, ScreenLanding, DeckScreenChrome, chess Analysis and the showcase example. fxr's two files (`Transport.jsx`, `ToolDockMonitor.jsx`) get a ticket at the publish.
- `ToolRailSlot` still draws for one release through ToolSplit and warns, with a row in the retirements list.
- The pill-shaped ToolRail and kol-foundry are not part of this.
- The demo page shows ToolSplit without a chevron and the grey switch.
- Acceptance: 0 uses of `ToolRailSlot` in `packages/` and `apps/`; 0 hand-drawn `<button>` in it; every tile measures as before in light and dark.

### 5.5 — The open chevron is grey, blue is an option ("grey yes, but I want the option available") — ✅ built 2026-12-19, not published
- An open ToolSplit's chevron is grey with the plain ink in every look. `accent` on the ToolSplit turns it blue.
- The demo page shows both.
- Acceptance: by default the open chevron has the fill and ink of the file title's, light and dark; with `accent` it measures as today's blue.

### 5.6 — His review of the page — ✅ built 2026-12-19, not published
- ToolSplit shows four states: rest, hover, clicked and disabled. An action's clicked look lasts while the mouse is down, one grey stronger than its hover; a tool's is the blue that stays on.
- ButtonSplit's chevron has no clicked look of its own, and its text half no longer moves down when clicked ("it has the option of changing text").
- ButtonSplit takes `accent`, as ToolSplit: the open chevron is blue on the grey, outline and ghost looks.
- Acceptance: clicked measures the same as hover on both halves of every ButtonSplit look; ToolSplit's actions go back to rest when let go. Read and true.

## W6 — Primary is the grey button, the white one is inverse
His word 2026-12-19: "what you have as 'secondary' is what I have always viewed 'primary' I want that as the first option"; "that goes not only for button split, that goes for any button that had primary white".

**The eight looks, in this order:**

| Look | What it is | Its name today |
|---|---|---|
| primary | the normal grey fill | secondary |
| secondary | the stronger grey | new |
| inverse | white on dark, black on light | primary |
| accent, outline, ghost, danger, text | as today | the same |

### 6.1 — The pages — first drawing built 2026-12-19; he looks after the code ("I cant make any approval until I see the change")
- Button shows the eight looks in the order above. The toggles stay on when clicked.
- One page for all of it, `/demo/button` (his word: "so I dont have to work 2 pages"): ButtonBase, Button, Toggle, ButtonGroup, ToggleGroup (his word: "it belongs in there"), ButtonSplit and ToolSplit. `/demo/button-group` is gone; its part of the page is `_local/reference/parts/button-group.jsx`.
- ButtonSplit has primary, secondary, inverse, accent, outline and ghost. ButtonGroup has two variants, `icons` and `buttons`; stack, wrap and columns are examples under it.
- The page draws the real parts; its own names and paint are out (6.2).
- The examples of all sets follow one rule, written in the kol-figma skill's `PAGE-SETUP.md` (Usage examples): four columns of 160, sizes first, a bar on its own row.
- Toggle's `plain` takes words too, built in code 2026-12-19.
- Built in code 2026-12-19 ("looks good to me, shall we sync the code"): ToggleGroup is one bar with `variant` `primary` (what is on is lighter) or `outline` (what is on is darker, with a line), and the third variant `multiple` for several on, drawn as joined buttons like ButtonGroup's icons and not as rounded cells in a bar. There is no outline with several on (his word). It has no hover. ButtonGroup's icons are white at rest, have hover, nothing when clicked, and can be disabled.
- Primary and secondary are not swapped (his word: "regardless, dont swap").
- Acceptance: the page draws the real Button, ButtonSplit, ButtonGroup and Toggle with 0 paint of their own, and then he says it is done.

### 6.2 — The looks in Button's code — ✅ built 2026-12-19, not published
- Cause: the name `primary` sits on the white button, and the grey one he uses as the main button is called `secondary`.
- `primary` draws today's `secondary`, and `inverse` draws today's `primary`. `secondary` is new: 12% white at rest and 24% on hover in dark, as on the pages.
- A button with no look set stays the normal grey, so it equals `primary`.
- It reaches everything that takes Button's looks: the icon alone, ButtonSplit and ButtonGroup's buttons. Badge and Tag have a `primary` of their own and stay as they are.
- In light, primary is 242 and its hover 238, too close to tell apart. So `secondary` in light is 230, the next grey in the set, and one grey darker again on hover.
- The theme already calls the grey `kol-tone-primary` and the white `kol-tone-inverted`, so only Button's list of looks changes; `secondary` gets a class of its own. `kol-tone-secondary` is taken (CatalogPage) and is not reused.
- The old `tone` names follow: the ones that gave the grey give `primary`, and `inverted` gives `inverse`. Old `tone="inverse"` gave the grey and still does: it is the one old name that now reads the other way, and it keeps its warning.
- Acceptance: new `primary` measures as old `secondary`, and `inverse` as old `primary`, in every state, size and style, light and dark; the pages look the same after their own paint is taken out.

### 6.3 — Toggle keeps its width ("filled true changes width on toggle/untoggle why?") — ✅ built 2026-12-19, not published
- Cause: in kolbox a button has no border (`--kol-btn-border-w: 0px`) but one that is on gets 1px (`--kol-btn-pressed-border-w: 1px`), so it is 2 wider when on (63.2 and 65.2). `filled false` does the same.
- On takes the same border width as off, for Toggle and ToggleGroup only. Dropdown's field sets that 1px on purpose and keeps it; ButtonGroup's icons already have 0.
- Acceptance: on and off measure the same width and height, with and without the fill, words and icon, all four sizes, both styles; the fill and ink of on stay as they are.

### 6.4 — Every button in this repo takes its new name — ✅ built 2026-12-19, not published
- Every button that says `primary` today says `inverse`, and every one that says `secondary` says `primary`: about 25 and 150 places in `packages/` and `apps/`. It goes in together with 6.2, white first and grey second, so no button is renamed twice.
- Nothing changes on screen. Which white buttons should turn grey is his call, later.
- Each place is read first, since Badge and Tag use the same words.
- A search for `variant="…"` misses the looks set another way, and those move too: by a condition (Pagination, RailLabs, MediaLibrary, PathNodeOverlay, chess NotationPanel and VariationTree), by a default (ScreenRow, AlertDialog) and by a list (SectionNewsletter, RowMenuButton, CatalogFile).
- The Button and ButtonGroup pages in the showcase, the inventory and the changelogs follow.
- Acceptance: every showcase example pictured before and after, light and dark, with 0 that differ; 0 buttons with the old meaning left; the variants check knows the eight names.
- Built: 197 places in 121 files. Measured on 56 showcase pages, light and dark, both styles: 7568 of 7604 button readings are the same. The 36 others are Toggle and ToggleGroup's on state losing its border (6.3) and the Secondary example on the Button page drawing the new look.

### 6.7 — Toggle has one `variant` ("filled false and true sound like props and plain is icon only?") — ✅ built 2026-12-19, not published
- Cause: the three looks are two on/off settings, `filled` and `plain`, so the set's rows are named after settings and not after looks.
- `variant` is `ghost` (no fill until hover, the default), `primary` (the grey fill) or `plain` (the icon alone, no fill in any state). They are Button's names for the same looks.
- `filled` and `plain` as settings still draw for one release and warn, with a row in the retirements list. The uses in `packages/` and `apps/` move.
- The set on `/demo/button` shows ghost, primary and plain, and its example `iconOnly` stays: the icon alone with a fill.
- Acceptance: each look measures as today's in every state, light and dark; 0 uses of the old settings in this repo.

## W7 — The tool bars, from the page into the code
His word 2026-12-20: "lets plan sync to code". The page `/demo/button` is the drawing (`_local/reference/parts/button-group.jsx`). As each phase is built, the page swaps its own drawing for the real part, so the two cannot differ. Reviewed 2026-12-20 against the code; the Review lines are what that found.

### 7.1 — The step icons get play's shape ("should not be so wide, it should be like play ratio?"), and `expand` gets Select's size ("ok redraw expand")
- Status: built 2026-12-20.
- Cause: `step-back` and `step-forward` are 15.5 wide, and their lines run flatter than play's.
- Both are redrawn as play without its back edge: the same slant, height and round tip, about 12 wide and 17 high, centered.
- `expand` is 12 across in the 24 drawing, so it is 11 in a tool where Select is 16.5. It is redrawn 18 across with the same 1.5 line; Constrain proportions and Fullscreen get it too.
- Review: `skip-back`, `skip-forward` and their `-solid` names all point at these two, and chess's Takeback uses `step-back`, so each changes with them.
- Acceptance: the slant equals play's; the height is 17; `expand` measures 16.5 in a tool; the icon checks pass.

### 7.2 — The filled player icons are drawn as solid shapes ("filled icons are weird")
- Status: built in the set 2026-12-20, after his look ("I like it, unified both"). Outline and filled are one triangle and one bar, 16 high; the steps follow. `record` is new, and the big play is `preview`, for the Preview button. This replaces the sizes above and in 7.1.
- Cause: they are the outline icons with the shape filled in, so two shapes side by side run together and a bar stays a thin line.
- `rewind-solid` and `fast-forward-solid` become two separate triangles with a clear gap. `reverse-solid` gets a wider gap between its halves.
- The bar of `skip-start-solid` and `skip-end-solid` becomes rounded and about as wide as a bar of pause.
- Play, play reversed, pause and stop stay as they are. The steps get no filled version; they are plain arrows, not skip without a line (agreed 2026-12-20).
- They are drawn on the page first, beside the outline row, and go into the set once he has seen them.
- Acceptance: at 22 and at 16 every gap is at least 1 wide on screen; each filled icon is as wide and high as its outline, give or take 0.5.

### 7.3 — The tools keep their 4 corners — ✅ ruled 2026-12-20: "I thought we just stay at 4"
- ToolSplit is not changed: 4 at both sizes, icon and chevron. Figma's own 32 high tool has 5.
- The 8 set by hand on the page's transport and chess bars is taken off.

### 7.4 — ButtonSplit's field is one field ("same input, you are using 2 inputs?")
- Status: built 2026-12-20.
- Cause: with `onRename`, a click on the words swaps in a second field over both halves, with its own text size and corners.
- The words half is one `Input` the whole time. At rest it looks like the button, and while typing the text is selected.
- Only one is open at a time: clicking the field closes the menu, and opening the menu ends the typing and keeps it.
- The field draws in the looks Input has a fill for: primary, secondary, outline and ghost. In the others `onRename` warns and the words stay a button.
- This round the field has Input's lines as they are in the code. The grey line on hover and the blue one while typing stay on the page only, and go into the code with the Input round, for every Input at once (his word 2026-12-20: "thats input we will deal with it more next round").
- Review: nothing uses `onRename` today, here or in fxr, so no place has to move. `menuIcon` is built (2026-12-20).
- Acceptance: the text has the same place, size and weight at rest and while typing; the menu half stays visible; the field and the menu are never both open, by mouse or by Tab.

### 7.5 — Dropdown's `variant` works on every Dropdown
- Status: built 2026-12-20.
- Cause: with `fused={false}` the field reads `tone` only, so `variant` does nothing there.
- `variant` `primary` is the grey fill and `outline` is the line. With nothing set it stays the line. `tone="primary"` draws as before for one release, and the 11 uses in this repo move to `variant`.
- The fill's text starts where an Input's does, 8 from the edge.
- Review: the fill's text starts at 12 today, so those 11 places move 4 to the left. They are the search and filter bars, the zoom fields, Find and the stroke position.
- Acceptance: with `variant="primary"` the fill computes the field grey and no line; with `outline` a 1 wide line and no fill; a Dropdown with neither set measures as today; `Dropdown` with `tone="primary"` in this repo: 0.

### 7.6 — ToolRail is one bar: across or down, two sizes ("I would just draw it like the dock")
- Status: built 2026-12-20.
- Cause: ToolRail has two looks, the dock every app uses and the older round column no app uses.
- The dock is ToolRail. `orientation` is `horizontal` or `vertical`, and `size` is `md` (48 thick) or `xs` (32).
- Down the side a tool with others has no chevron. Holding it for 0.4 seconds, or the right arrow key, opens them beside the bar, and a small triangle in its corner shows it has them. This lives in ToolRail; ToolSplit gets no new setting ("we are done with toolsplit").
- Overruled 2026-12-20: a field, a ButtonSplit or a stepper inside the bar has 8 corners, since the tools beside it show no shape at rest. The tools keep 4.
- A field or a ButtonSplit inside the bar gets 4 corners, set by the bar, so it matches the tools beside it (ruled 2026-12-20: "thats fine"). Outside a bar a 32 high field keeps its 8.
- An app that opens the menu itself gets the hold through `onVariants`, as it gets the chevron's press today.
- The round column goes to `_local/retired/`, with its settings `surface`, `more` and `search`, its rules and its showcase example. `variant="dock"` is still accepted and does nothing.
- Review: `orientation` exists today for the round column and starts as `vertical`. It starts as `horizontal` now; nothing uses the column, here or in fxr, website or branding.
- Acceptance: the four bars measure as on the page; hold, arrow key and Escape work; today's dock measures the same; a field and a split in the bar compute 4 on their outer corners, and 8 outside it; uses of the round column in this repo: 0.

### 7.7 — The second bar ("secondary toolrail smaller then first?")
- Status: built 2026-12-20.
- ToolRail takes `labels`: tools as words with their icon, 24 high in a bar of 40. It runs across only.
- Each word is a Toggle, since Button no longer stays on (2.4). The one in use is blue, as a tool in the first bar.
- A tool with `more` is a word with a chevron and no fill, grey on hover, blue tinted while open. `onClose` adds the X at the end.
- The bar sets its buttons' spacing itself: 4 on the icon side, 8 on the text side, 4 between. Button and Toggle get no new setting.
- `tools` take groups with a line between them, as in the first bar.
- Review: leaving the first bar unlit while the second is open is the app's doing, by giving it no `value`. It goes in the docs and in fxr's ticket, not in ToolRail.
- Acceptance: the bar is 40 high and its words 24; 549 wide with the page's seven words and the X, give or take 2; no word moves when the tool in use changes.

### 7.8 — Transport is its own part ("undo output file - which i dont think should be in transport")
- Status: built 2026-12-20.
- Cause: the transport is a look of `AppFloatNav`, a floating nav, and each app fills it with its own buttons.
- New `Transport` in kol-shell, on ToolRail: one button for Play and Pause, auto-keyframe (red when on, only with `onKeyframe`), and the time as the field of 7.4 with a sliders button.
- The sliders button opens a small window with Units, Length and Loop. Length and Loop show only when the app gives them; Units is kept by the part itself, seconds or milliseconds. With none of the three there is no sliders button and the time is a plain field.
- `time` as a number is shown and read in the unit, and typing calls `onTime(seconds)`. As text it is shown as given and typing calls `onTime(text)`, which is how chess gives 12/34. Without `onTime` the field cannot be typed in.
- `before` and `after` sit either side of the field, and `end` after a line, for an app's own tools.
- Rewind and Stop are not in the new part: typing 0 goes to the start.
- `AppFloatNav variant="toolbar"` draws the new part for one release and warns. `more` goes to `end` and `onTimeline` draws its button there.
- Review: an app on the old name has no `onTime`, so it could not get back to the start. Under the old name Rewind and Stop still draw while `onRewind` and `onStop` are given.
- Review: fxr's tune page uses Stop to leave its preview, which is more than going to the start. It is named in the ticket.
- It gets its page in the showcase, its row in the inventory and its preview.
- Acceptance: on the page `Transport` draws `transport` and `chess`, and the page adds nothing but the field's two lines of 7.4; the time field and its sliders button have 4 corners. Play turns into Pause and back; typing 2.25 gives 2.25 s; milliseconds shows 2250 ms; a length of 3 holds the time at 3 or under; with loop off it stops at the end; an old-name bar still shows Rewind and Stop.

### 7.9 — This repo's bars move
- Status: built 2026-12-20.
- chess: the finished game's bar is Play, step back, 12/34, step forward, then flip and setup. The bar for playing a game keeps its four tools.
- Slides and the showcase: Select takes the `pointer-node` icon, and so does the name `tool-select`. The showcase's ToolRail page shows both bars, both directions and the transport.
- Docs: the inventory, the families pages, the chassis page, the retirements list and the four changelogs (component, theme, shell, icons).
- Acceptance: `AppFloatNav variant="toolbar"` in this repo: 0; Select drawn with `pointer`: 0; one look at chess, slides and the page, light and dark, 0 errors.

### 7.10 — The apps
- fxr, one ticket at the publish (`plan-2026-12-20-button-publish.md`): its four transports move to `Transport`; undo and redo go to the top of the right rail, output and file to the main menu; the first tool is Select, Hand and Scale, with Hand out of the zoom group; node select goes to the second bar, shown while a shape's points are edited, with the first bar unlit; `ToolRailSlot` becomes `ToolSplit`.
- The button in fxr's Labs that collapses the rails stays in its transport, in `end`, until he says where it goes.
- Acceptance: one ticket, with its places listed.

### 7.11 — The icons for Scale, Shape builder and Variable width — ✅ ruled 2026-12-20: "are fine"
- Scale is `expand`, the diagonal arrow with a head at both ends, redrawn in 7.1. Shape builder is `boolean-unite` and Variable width is `stroke-weight`; nothing new is drawn.

### 7.12 — The older floating looks of AppFloatNav — PARKED: its own session, his word 2026-12-20
- His word: "we should remove older float looks asap". `AppShell` and `HubHome` still draw the phone bar, the dock and the round transport, and so does fxr on a phone.
- The round column of ToolRail does not wait for this; it goes in 7.6.

### 7.13 — A row for the rail that lights up — PARKED: his word 2026-12-20

- The parent of a rail's line of fields (fill, size, stroke, effect, export): edge to edge, 32 high around parts of 24, 16 at the left and 8 at the right, its icon buttons at the end. It is not part of InputGroup.
- Three states: rest, open (grey, `#444444`, while a picker or menu of its is open) and selected (blue, `--kol-ui-selected`). Measured from his pictures.
- The reorder icon (three short lines) sits in the 16 at the left of the row, before the fields, to drag the row up or down its list.
- In a selected row the group or button in it has the blue line around it and keeps its dark fill.
- In a fill row the hex field takes the spare width and the opacity keeps its own; width and height share it.
- FieldPair already lays out such a row and has no states, so it is the part to build on.
- His pictures:
  - `_local/trash/_media/screenshots/001-before-888/434-rail-row-open-picker.png`: open, grey, its color picker beside it
  - `_local/trash/_media/screenshots/001-before-888/435-rail-row-open-export.png`: open, grey, on an export row
  - `_local/trash/_media/screenshots/001-before-888/436-rail-row-selected-effect.png`: selected, blue, on an effect row
  - `_local/trash/_media/screenshots/001-before-888/437-rail-row-selected-reorder.png`: selected, blue, on a fill row, with the reorder icon

## W8 — Input, InputGroup and ToolRail, from the page into the code
His words 2026-12-20: "input is done", "thats it, perfect" (InputGroup), "awesome" (ToolRail), then "makes sense, lets wrap that to /p". The page `/demo/button` is the drawing, and it swaps to the real part as each phase is built. Code only: no Figma, no publish. The player icons and the square `aspect-ratio` are already in the set. Reviewed 2026-12-20 against the code; the Review lines are what that found.

### 8.1 — Input takes Button's spacing and gets its lines ("its same as button, should be 12 8 right?")
- Status: built 2026-12-20, not published.
- Cause: Input has its own spacing numbers, and hover draws nothing.
- Space at the sides: 12 at xs, sm and md, 16 at lg, with 8 between the parts. The side that holds an icon, the x or the chevrons has 4 less.
- Narrow places keep 8 at both sides: rails, windows and popovers. The theme sets it by place, so the many small fields there are not edited one by one.
- Review: xs and sm have 8 at the sides and 4 between today, so they are the sizes that change; md and lg only get the 8 between. The theme has no rule by place yet, only the `rail` preset one file uses, so the three place rules are new and each is measured.
- Hover draws the thin grey line, and typing draws the blue one in place of it.
- Review: only kolbox draws a line on a field today, and the command panel turns it off. The lines are kolbox's, classic stays as it is, and the command panel gets no hover line.
- `outline` is a line with no fill, and its hover line is one step brighter than at rest.
- The x is 16 and gets the same hover colors as the chevrons. Today its grey class wins over the hover.
- The error words lose their icon and are 12 on a line of 16, and 14 at lg. The description under a field gets the same size.
- Review: the text style they use today is also the description in Card, Item, Checkbox, Switch, RadioGroup, the menu and the questionnaire. That style stays at 14; the error and the description under a field get their own size, so nothing else changes.
- Acceptance: sides measure 12, 12, 12 and 16 by size, 4 less on a side with an icon, 8 between parts, the x 16; a field in a rail, in a window and in a popover each has 8 at both sides; hover, typing and both at once read grey, blue, blue, in dark and light; outline's rest and hover lines differ; 0 icons in the error words; a Card's description is still 14; a classic field computes the same as before.

### 8.2 — InputGroup is a new part ("we could use the stepper as grouped inputs? input group?")
- Status: built 2026-12-20, not published.
- `variant` is `joined` or `linked`, with `link`, `size` and `corner`. It holds Inputs and Buttons, and draws no buttons of its own.
- Joined: a gap of 1 and round outer ends. One line goes around the whole group, grey on hover and blue while typing, and the gap's line stays grey.
- Linked: a gap of 8, and the bridge shows while `link` is on. Only the field under the pointer or the one being typed in gets a line.
- Corners are 4 at xs and sm, 8 at md and lg, and 4 in a tool bar. A button in the group does not move when pressed.
- Review: it is a molecule in `packages/component`, exported and listed in the inventory. A group of one part draws nothing extra.
- Needs 8.1.
- Acceptance: the group on the page is the real part, with 0 of the page's own group styles left; a pressed button moves 0; typing in one linked field leaves the other without a line.

### 8.3 — The parts that are groups are built on it
- Status: built 2026-12-20, not published.
- Cause: Stepper, QuantityInput and ColorInputRow each draw their own joined fields, and none has the group's lines.
- Stepper is Button, Input, Button in a joined group. Its stacked layout goes: TransformationsPanel and PaletteGenerator take Input with `stepper`, and the old setting still works and warns.
- Review: stacked is Stepper's default, so every plain Stepper is one, in fxr and the website too. A plain Stepper keeps today's look by drawing Input with `stepper`; the group is `layout="joined"`, and only a written `layout="stacked"` warns.
- QuantityInput's `controls="field"` is that same Stepper. Folio's paragraph and image width fields follow with no edit.
- Review: QuantityInput's other two looks are drawn by hand and are not touched here.
- ColorInputRow's joined look is the group: hex and opacity, the swatch with no border and the same room on its left as above and below. The hex takes the spare width, and the opacity is 56 at xs and 72 at md.
- Review: most of its 17 uses have no opacity. Those stay one plain field with the swatch, with no group around it.
- Width and height share the width. FieldPair gets `link`, which draws the bridge between its two fields, and RailLayout turns it on with the lock. The lock's icon becomes `aspect-ratio`, blue while on.
- Review: the rail's size fields go into FieldPair as ready parts, not as plain Inputs, so the bridge is one piece that InputGroup owns and FieldPair draws in its gap. The lock uses `expand` today, which 7.1 redrew for it; `aspect-ratio` replaces it there, and Fullscreen keeps `expand`.
- Only size pairs are linked. X and Y, the corners and the stroke sides stay plain pairs.
- The hardware modules keep their inline steppers and get the new look.
- Needs 8.2.
- Acceptance: `layout="stacked"` written in this repo: 0; a plain Stepper measures as before; the bridge is drawn in 1 file; with the lock on, a new width changes the height by the ratio, and with it off the height stays; `100 %` is not cut off at xs and md; swatch room is equal on three sides.

### 8.4 — ToolRail is tools or labels, across or down ("so we dont need xs? and just tools and lables?")
- Status: built 2026-12-20, not published.
- `variant` is `tools` or `labels`, and both take `orientation`. `labels` as an on or off setting still works and warns.
- `size` goes, and with it the xs bar. ToolSplit keeps its xs ("its fine as is"). This replaces the two sizes in 7.6.
- Review: fxr still writes `variant="dock"` in four files, the name 7.6 retired. It reads as `tools` and warns, so those bars do not break, and it goes in the fxr ticket.
- Labels down are icons only, with the triangle: tiles of 24 in a bar of 40, corner 12, with 8 around and between them. Its menus open 12 from the bar.
- The Move tool on the page has the node icon, the same as Select.
- The showcase example `small.jsx` goes to `_local/retired/`.
- Acceptance: all four bars on the page are the real part; `size=` on a ToolRail in this repo: 0; `variant="dock"` draws the tools bar.

### 8.5 — Chess's move number is the joined stepper ("could we not use this type of split button for [12/34]")
- Status: built 2026-12-20, not published.
- The move number in Transport becomes the stepper, with `corner={4}`: back, the number, forward. Typing a number goes to that move.
- Review: Transport's field is the time field every player uses, and chess passes its two step buttons as `before` and `after`. Transport gets `onStep`: with it, the field is the joined stepper; without it, nothing changes. Chess drops its two step buttons.
- Needs 8.3.
- Acceptance: the steps and a typed number land on the right move, the first and last moves turn their button off, and the bar's height does not change; a Transport without `onStep` measures as before.

### 8.6 — The papers and the one check
- Status: the docs, the single checks and the look are done 2026-12-20. The full `validate` waits for his yes.
- 8.3 corrected 2026-12-20: Stepper is only the left and right one, on InputGroup, with no `layout`. Up and down arrows are Input's `stepper`, which takes `min`, `max`, `step` and `options`. QuantityInput is retired into Stepper (`_local/retired/301-quantity-input/`).
- On publish: kol-mirror's StudioRail (two) and kol-fxr's RuleRow draw a plain Stepper and move to `<Input stepper>`.
- Built otherwise than written in 8.5: Transport also takes `atStart` and `atEnd`, which turn its step buttons off.
- Docs change with each part: showcase pages and examples for Input, InputGroup, Stepper, ToolRail and ColorInputRow, the component inventory, the changelogs, and a row in `04-retirements.md` for each old setting.
- One look in dark and light at the end: the page, the right rail, Folio's paragraph fields, the hardware modules and chess.
- The full `validate` runs once, on his yes.
- Review: the website's record app uses Stepper and writes `layout="stacked"`, so the website ticket gets Stepper too.
- Acceptance: the single checks for props, tags, syntax, imports, groups and comments pass; 0 of the page's drawings of these parts are left.

## W9 — One Button for every press

His words: 2026-12-09, "the weridest component of all time >>CLOSE BUTTON<" and "another bullshit button"; 2026-12-17, "copy button is an action, close button is an action, action button star and download are both actions" and "they have ONE icon button, not 100"; 2026-12-20, "why can we not just have ONE Action Button for all of this?". The parts were redrawn with Button on 2026-12-17 and their names were kept. This time the names go.

### 9.1 — On the page first
- The Button section gets six examples: copy with its tick, download with its tick, close, the three dots, the round one over a photo, and the bare one in a card's row.
- The Toggle section gets star. The ToggleGroup section gets grid and list. The ButtonGroup section gets comments and more.
- They are drawn from Button, Toggle, ToggleGroup and ButtonGroup as those are today, with nothing new in code.
- Acceptance: 9 new examples, 0 of them one of the parts that go.

### 9.2 — The presses become Button
- `CopyButton`, `CloseButton`, `ActionButton` and `RowMenuButton` become `<Button iconOnly>`, with `confirmIcon` where a tick shows. Uses here: 6, 13, 44 and 5; outside: branding 15, `_kol-out` 2, fxr 1, mirror 1, monitor 1.
- Review: Button's tick shows at the press. ActionButton's waits until the press has finished, so a failed download shows no tick. Button's tick waits too, with no new setting; nothing sets ActionButton's `hold`.
- Copying to the clipboard becomes one small function the press calls.
- Review: the three dots show on touch only, in three files. Each uses the touch check that exists, `useCoarsePointer`.
- Review: CloseButton's `frame` is set nowhere and goes. Its `hover={false}` (4 uses) is ghost with no fill on hover; its `variant="media"` (1 use) is the round one of 9.4.
- Acceptance: the four names written in this repo outside their aliases: 0; a copy, a failed download and a close each behave as before; every close measures as before.

### 9.3 — What stays on becomes Toggle or a group
- ActionButton with `toggle` (7 uses, the star) becomes Toggle with its `starred` color, which Toggle has.
- Review: `IconToggle` is an old name for Toggle already, with 0 uses here and 2 in monitor. Nothing to build.
- `ViewToggle` has 0 uses here and 6 in `_kol-out`; `WorkViewToggle` is in kol-content, used by layouts here and twice by the website. Both become ToggleGroup, and ViewToggle's one button that flips between two becomes a Toggle.
- `MobileActionsPill` becomes a ButtonGroup with round ends; fxr has 1.
- Acceptance: these names in this repo outside their aliases: 0.

### 9.4 — The round button over a photo and the bare one in a row
- Review: these two are most of ActionButton: 51 uses of the bare one and 18 of the round one, of 76. ActionButton asks Button for a look that was retired on 2026-12-19, and Button drops it without a word, so both get their look from their own class alone.
- They are not an eighth and ninth look of Button. The card and the row give their Buttons the look, as a ToolRail does for its tools: a Button with the card's or the row's class, as today, and the retired setting is not passed.
- Acceptance: both draw as before on a card and in a row; Button's looks: 8.

## W10 — One Input, one InputGroup

His words, 2026-12-20: "does this need to be SearchInput, does it not fit in InputGroup?"; "now we are just making components to make components? or?"; "are there more that should merge into input or input group?".

### 10.1 — On the page first
- The Input section gets: `$ 0.00 USD`, `https:// studio .com`, an icon at both ends, search with its x, search with a shortcut, search that opens from an icon, and password.
- The InputGroup section gets: an Input with a menu button (320, with Fixed, Hug and Fill), and a Dropdown with previous and next.
- These are drawn with today's parts, so the page shows how they look now. After 10.2, 10.3 and 10.4 the page draws them from Input and InputGroup.
- Combobox and SegmentedField have their own sections after InputGroup. Placed 2026-12-20; Combobox has no lg.
- Acceptance: 7 new examples under Input and 2 under InputGroup; after 10.4, 0 of them drawn by a part that went.

### 10.2 — SearchInput and PasswordInput become Input
- Review: Input has 34 settings today. This merge adds one, `shortcut`, and nothing else.
- Review: SearchInput is already an Input with `type="search"` inside. Input gives that type the search icon by itself (no Input here is written with that type today, so none changes); the x is `onClear`, which Input has. Uses: 47 here, website 3, fxr 2, foundry 1.
- Review: SearchInput draws 24 at xs and sm, and 32 at md and lg. As an Input it gets all four sizes; today's uses ask only for xs and md, so none changes.
- `onBack` is set nowhere and goes.
- `type="password"` brings the eye. One Input here is written with that type today, an API key field, and gets the eye too. Its two settings for holding the eye yourself are set nowhere and go. Uses: 2 here, 0 outside.
- A search field that only opens the search window is the same Input, read-only, with `onClick`.
- Acceptance: both names in this repo outside their aliases: 0; Input's settings: 35; every search field measures as before.

### 10.3 — One way to go from an icon to something else ("could also be 'Icon reveal animation'? going from one state to another?")
- Cause: a part that changes shape or icon each writes its own motion. Search's opening has its timing in three places: 600 and 400 in a components sheet, and a 520 wait in its own code. The named motions are meant to be in one file, `packages/theme/kol-animation.css`, and a check holds that only for keyframes.
- First, looked up on the web ("I meant best practices", 2026-12-20): how other design systems keep a part's animated states, such as an icon that swaps or a button that opens into a field. Read: Material's motion tokens, Carbon, Radix and shadcn's open and closed states, and the CSS ways to animate between two states. The findings go in `docs/documentation/06-research/`, with what KOL takes from them, before any motion is written.
- Then, as a list: every part that moves from one state to another (search that opens, ThemeToggle's swap, Button's tick, Toggle's icon when on, the chevron that turns) with where its timing is written.
- Then, by what the research says, one named motion in `kol-animation.css` for an icon that swaps, and one for an icon that opens into its part, each with one duration. The parts use those and keep no timing of their own.
- Search that opens is then an Input with `expanding`, drawn with Input's own field. It moves, so it closes on a recording.
- Acceptance: the research doc exists and names the way KOL takes; durations written in a part's own code for these motions: 0; places that hold the opening's timing: 1; the recording of each matches today's.

### 10.4 — InputMode and DropdownStepper become InputGroup
- `InputMode` is an Input and a menu Button. The picked mode shown as a word in place of the chevron stays. Uses: 7 here, 0 outside.
- `DropdownStepper` is a Button, a Dropdown and a Button; with one option the buttons are not drawn. Uses: 6 here, fxr 4.
- Review: InputGroup's shared line and corners are written for Inputs and Buttons. A Dropdown as a part needs the same two rules.
- Review, corrected: `RailField` (9 uses) and `RailFieldMode` wrap Input and InputMode for the right rail. RailFieldMode is written nowhere by name, but the rail's size row draws it, so it is in use. Both go: their places write the Input and the InputGroup themselves, with one small function that turns typed text into a number.
- Acceptance: `InputMode`, `DropdownStepper`, `RailField` and `RailFieldMode` in this repo outside their aliases: 0; the right rail's width and height fields measure as before.

### 10.5 — FieldPair is two things — corrected in review
- Review: I said FieldPair goes into InputGroup. Only part of it does. With `fields` (5 uses here) it is two Inputs, which is InputGroup's linked look.
- With its own cells and icon columns (7 uses here, all 34 in fxr) it is the right rail's row: two field columns and two icon columns. That stays FieldPair, as it is. Nothing is renamed.
- Acceptance: `FieldPair` with `fields` in this repo: 0; the linked pairs measure as before; the right rail's fields sit on the same x positions as before.

### 10.6 — Combobox and SegmentedField stay
- Combobox is an Input with a list that filters as you type. SegmentedField is one field drawn as boxes, for any short value ("it can have many uses, not just sign in code").
- Both keep their code as it is.
- Acceptance: both draw on the page in every size they have.

### 10.7 — SearchPopover follows ("why are there so many search inputs we have?", 2026-12-16)
- `SearchPopover` is a search field with its panel, built on SearchInput. It draws its field with Input after 10.2.
- Acceptance: SearchPopover draws its field with Input and measures as before.

## W11 — The labels

His words, 2026-12-20: "we should bring in labelledControl and labelledControlSection, was there another?". In code they are `LabeledControl` and `LabeledControlSection`, his names from 2026-11-08.

### 11.1 — On the page first
- A LabeledControl section: label over and beside the control, with a hint, with a description, control first, the settings label and the panel label, in sm and md. An Input beside a small label is one of them.
- A LabeledControlSection section: open, closed, and with actions in its head, holding real LabeledControls with the Input, InputGroup, Dropdown, Textarea, Toggle and Slider in them.
- A Field is drawn beside the LabeledControl that does the same. After 11.2 that example goes.
- Acceptance: two new sections, every control in them a real part.

### 11.2 — One part puts a label on a control — ruled 2026-12-20: "Field agreed"
- Cause: two parts do it. `LabeledControl` has 202 uses here and 122 outside; `Field`, with FieldLabel, FieldDescription and FieldError, has 57 here, 32 in fxr and 8 in the website.
- LabeledControl stays, and takes from Field the error line and the tie between the label, the help and the control. Field and its parts become old names.
- Review: LabeledControl has 15 settings and three looks today. It takes `error` and nothing else; the tie needs no setting.
- FieldSet, FieldLegend, FieldGroup and FieldSeparator group several fields. They do not label a control, so they stay as they are and keep their names.
- Acceptance: `Field`, `FieldLabel`, `FieldDescription` and `FieldError` in this repo outside their aliases: 0; a press on the label reaches the control, and the help and the error are read out with it; LabeledControl's settings: 16.

### 11.3 — SettingsRow becomes a setting of LabeledControl — ruled 2026-12-20: "SettingsRow agreed"
- `SettingsRow` is a LabeledControl with the label beside a control that sits at the right end or fills the row. Uses: 30 here, monitor 9, fxr 1, chess 1.
- LabeledControl gets one setting, `align`: `end` or `fill`. SettingsRow's `stack`, `text`, `labelWidth` and `hint` are LabeledControl's own already.
- Review: `RailRow` and `RailSection` in kol-component are old names for SettingsRow and LabeledControlSection, imported in 3 files here. They go in this pass.
- kol-workshop's own `RailRow` and `RailSection` are handled in 12.3.
- Review: `Label`, the bare word, is used in LabeledControl only and stays inside it. `PanelLabel` is an old name already. `LabeledJack` is a jack with its label, a hardware part, and stays.
- Acceptance: `SettingsRow` in this repo outside its alias: 0; `RailRow` and `RailSection` imported from kol-component: 0; LabeledControl's settings: 17; a settings window measures as before.

### 11.4 — SettingsSwitch and SettingsChoice become Switch and Dropdown
- Review: found in the same file. `SettingsSwitch` is a Switch at one size (28 uses) and `SettingsChoice` is a Dropdown at full width (25 uses), counted here and in four apps.
- They are the same kind of single-purpose part as CopyButton, and become Switch and Dropdown.
- Acceptance: both names in this repo outside their aliases: 0; a settings window measures as before.

## W12 — Hardware and kol-workshop ("THAT IS AN UNFORTUNATE NAME, isnt it?!")

### 12.1 — The LED keys say LED — ruled 2026-12-20: "agreed"
- `IconButton` becomes `LedKey`, `IconButtonSelect` becomes `LedKeyGrid`, and hardware's `Toggle` becomes `LedToggle`. Their look does not change.
- Uses outside: monitor 14, fxr 1 and mirror 1 for the keys. Hardware's Toggle is counted apart from kol-component's Toggle, here and outside, before it is renamed.
- Acceptance: the three old names in this repo outside their aliases: 0; `Toggle` is exported by kol-component only.

### 12.2 — Knob lives in hardware ("why the fuck are they in kol-components? if they are hardware?") — accepted 2026-12-20
- Cause: Knob is a hardware part and sits in kol-component. Only the hardware package and the showcase draw it.
- Knob, with both its looks, moves to kol-hardware and is exported from there.
- kol-hardware is built on kol-component, so kol-component cannot point back at it. kol-component keeps `Knob` as an old name that warns, on its own copy, until the old names drop. Importers of that name: 18 files here, monitor 1 and fxr 1; the ones here move to kol-hardware in this phase.
- FlipCard stays in kol-component: the website's record app uses it. kol-hardware's `FlipCard` is an old name for it, and it has 0 uses here.
- Acceptance: `Knob` imported from kol-component in this repo: 0; a rack's knobs measure as before; `FlipCard` imported from kol-hardware in this repo: 0.

### 12.3 — kol-workshop keeps no components of its own ("why would we not want to keep components together?")
- kol-workshop is the docs engine: it reads markdown, builds the search and the tags. It is used by both showcases, the tools and layouts apps here, and kol-hq's site.
- Review: it also holds five parts that are plain components: `ShellLayout`, `ShellRail`, `RightRail`, `RailRow` and `RailSection`. The row and the section are a NavRow and its group.
- The five move to where their kind lives: the layout and the rails to kol-shell, the row and the section onto NavRow in kol-component. kol-workshop already needs kol-shell, and kol-shell does not need kol-workshop, so nothing goes in a circle. kol-workshop keeps the engine and old names that point there.
- Its other folders draw the docs engine's own pages (the reader, the article, the exhibit cards, the search page, the tag graph). They stay.
- Built 2026-12-20: the row and the section are NavRow, the layout and the rails are in kol-shell.
- Acceptance: files in kol-workshop's `shell` folder: 0; `RailRow` and `RailSection` exported by one package only; the showcase's rails measure as before.

## W13 — The page, the names and the papers

### 13.0 — The list of sections turns sections on and off ("if we can toggle on off sections from the hover list")
- Each row in the floating list gets an eye at its end. Pressed, the section leaves the page and its row goes quiet; pressed again, it comes back.
- A press on the name still goes to the section, and brings it back first if it is off. Its properties at the right go and come with it.
- The choice is kept when the page is loaded again.
- This is built first, before the new sections.
- Acceptance: with a section off, the page holds 0 of its drawings and 0 of its properties, also after a reload; every section can be turned back on from the list.

### 13.1 — One play and one pause ("I see no reason for 2 or more seperate play and pause components") — ruled 2026-12-20: "I agreed"
- The fill is there already: an icon's `variant` is outline or solid.
- Review: no icon has a size of its own drawing today. `play` and `pause` get a second drawing, large, picked by one new setting on the icon, `scale="large"`. The icon has 5 settings today. `preview` and `preview-pause` become old names for it.
- `preview` is written 5 times here: Transport, Folio's Writer, the right rail, the landing screen and the collection table.
- Then the player icons row comes off the ToolRail section.
- Acceptance: `preview` and `preview-pause` written in this repo outside their aliases: 0; the icon's settings: 6; the large play and pause measure as today's.

### 13.2 — Dropdown and Textarea come to the page — ruled 2026-12-20: "Dropdown and Textarea yes"
- Each gets its own section after Input and InputGroup: every look, state and size it has in code today, and Dropdown also open with its list.
- They are drawn before W11, so the labels can hold them.
- Acceptance: two new sections, every drawing the real part, 0 empty cells.

### 13.3 — The old names stay findable ("we should try to keep names in tags?")
- Every name that merges goes in the `aka` line of the page it merged into, as QuantityInput did on Stepper's page. Searching "copy button" lands on Button, "password input" on Input, "settings row" on LabeledControl and "icon button" on LedKey.
- It holds for every part in W9 to W12, as a line in each merge.
- Acceptance: each name in the lists of W9 to W12 typed in the showcase search, with and without spaces, finds its new page first.

### 13.4 — One rule for the example names ("there should be some sort of a rule/convention?")
- The name is only a label inside the example's own file. The showcase reads the file's default export and shows the file as written, so the name shows in the code block and nothing else uses it.
- Rule: every example's function is called `Example`, in every file. There are 404 files and one script renames them.
- The rule is written in the showcase's doc on examples, and a check fails on any other name.
- Acceptance: example functions with any other name: 0; every example still draws.

### 13.5 — Papers
- Every name that goes is kept as an alias that warns, with a row in `04-retirements.md`. Docs, showcase pages, the component inventory and changelogs change with each part.
- Acceptance: every name that went has its row; the single checks for props, tags, roster, retirements, imports and comments pass.

## W14 — The order of what is left

1. 13.0: sections on and off in the floating list.
2. The page: 9.1, 10.1, 13.2, then 11.1. I check it myself and go on to the code.
3. The code: 13.1, W9, W10 (the web research of 10.3 before its motion), W11, W12 (12.1, 12.2, 12.3). The papers of 13.5 change with each part.
4. 13.3 and 13.4: the tags and the example names.
5. One look in dark and light at everything that changed, then W15.

## W15 — The full check

### 15.1 — The full check
- The full `validate` once, on his yes. It covers W5 to W13.
- Acceptance: it passes.
