# Plan: the 14 inbox tickets

**Raised:** 2026-12-31, `lobby/inbox/`; three more came in and were added on his "yes all of it". His words: "be critical of the asks tho if they dont make sense or if we have other solutions keep an eye out".
**Status:** ✅ Built and published 2026-12-31: kol-theme 0.319.0, kol-component 0.485.0, kol-shell 0.195.0, kol-folio 0.25.0, kol-terminal 0.12.0, kol-print 0.3.1. 13 tickets closed; the Figma ticket waits. Measures and what changed from the plan: `docs/operations/09-phase-log/2026-12-31-fourteen-inbox-tickets.md`.
**Shape:** W › phase › list.
**Laws carried:** KOL owns the UI, apps own their engines. Extend a part before making a new one. Nothing is deleted. Checks run only on his yes.
**How a phase closes:** on its "Done" line. One browser look in the showcase when every phase is built, before the release.

## Where I disagree with the asks

- **ChassisGapsFromPhrm, part 3 (bottom Rail and switcher inside `ChassisEditor`): not built.** kol-phrm's Library and Develop each draw their own `ChassisEditor` and share one filmstrip around both. Inside the frame, it would be rebuilt at every screen change. Its wrapper is the correct place.
- **PhoneSizesFxrStillSets: 28 rules is out of date.** Rules 1 and 9 are already gone from fxr, and about half the rest repeat what KOL's phone switch sets. KOL builds the few real gaps, not 28 answers.
- **PhoneHomeOffItsRules: the check is wrong about the ghost icons, not the parts.** The drawn icon stands at the margin; only its invisible press box passes it. The negative margins stay.
- **FolioShellForPages: documenting "listen in the capture phase" is a workaround.** Search gets an event a page can cancel, as the shortcuts list already has.
- **DropZone: three of its four "written by hand" places show nothing today (fxr has since named one more, which tints).** It is still worth building for kol-phrm's three uses. `VariableLoader` stays as it is, because it would need a label nobody has written.
- **PreviewWindowFromOutput: Output is the wrong part.** A floating `Output` is one big button, so it cannot hold a head with buttons. KOL's window is `ModalDialog movable blocking={false}`, with an `Output` inside it.
- **HomeStartsAsRecentsList: "a Home with `cards` alone" is not enough of a rule.** A Home that passes a `title` keeps its title row; only one without starts as Recents.
- **FivePropsFxrSetsByHand: no five new props.** `TabsRow` has `fill` already, Pages 8 and Layers 0 belong in KOL's own `LeftRail`, and the nib becomes a third info box instead of three loose exports.
- **TerminalTextAsCodeBlock misses a place.** `TerminalWindow.jsx:10` has its own line ratio, 18 / 13, for programs drawn on canvas.

## W1: Small fixes

### 1.1: ✅ A click keeps the submenu open (MenuSubmenuClickCloses)
- `MenuList.jsx:91`: a mouse click opens and never closes. Touch still toggles, and keys do not change.
- Done: hover then click leaves it open; a second tap closes it.

### 1.2: ✅ Reader classes load once (FolioReaderClassesTwice)
- Take the import out of `packages/folio/kol-folio.css:2`. The theme already loads the file.
- Utilities on the same element start to win, so the reader, resume and Write are compared before and after.
- Done: one copy loads, and computed type on those three screens is the same.

### 1.3: ✅ Terminal text at 14 and 1.6 (TerminalTextAsCodeBlock)
- Change the text, the two 13px caps on banner and art, and the 18px aside, which takes the canvas's line.
- The canvas keeps its 18 / 13 ratio: at 1.6, box drawing would show gaps between rows.
- Done: text computes to 14 / 22.4, and a size `s` window still fits 80 columns.

### 1.4: ✅ Folio's shell for a host's page (FolioShellForPages)
- Export `useShell`, and document the shape of `menus.current`.
- Command K and `openSearch` send `kol:show-search`, which a page can cancel.
- Done: a host page imports `useShell`, and cancelling either event keeps Folio's window closed.

## W2: Editor parts

### 2.1: ✅ A gradient track (ControlSliderTrack)
- `ControlSlider` takes `track`, for `simple` with one knob. The CSS variable cannot do it: it is used as a colour inside a gradient.
- Done: the gradient runs end to end in Chrome, Safari and Firefox; without `track` nothing changes.

### 2.2: ✅ Dashed while drawing (DashedLineAndBoxWhileDrawing)
- One prop, `dashed`, on `PathNodeOverlay drawing` (2 px, 6 4) and `SelectionOverlay variant="area"` (1 px, 12% tint).
- Dashed means "this will be made"; the solid box still means "this will be picked".
- Done: both draw fxr's values, and both are unchanged without the prop.

### 2.3: ✅ Foot and closed sections in the rails (ChassisGapsFromPhrm, 1 and 2)
- `footer` on `LeftRail` and `EditorRightRail`; `defaultOpen` on a `LeftRail` section.
- The docked Rail draws the foot's line and room. `DocsRail` already passes a foot, so its own spacing comes out if it doubles.
- Done: the foot's top is at the same place with the body scrolled to its start and to its end; a section with `defaultOpen: false` has `aria-expanded="false"` at first.

### 2.4: ✅ DropZone (DropZone)
- New molecule with the ticket's four props, and the event as `onDrop`'s second argument.
- One fix to kol-phrm's version: it also swallows drops that are not files.
- Done: files show the frame with no blink over children; a drag from inside the app shows nothing and passes through.

### 2.5: ✅ What fxr sets by hand (FivePropsFxrSetsByHand)
- `CanvasFrame`: `guides={false}` hides the edge and the label together. The line of fill at a canvas's edge is fixed only if its cause is read in the code; otherwise it stays open and is said so.
- `FieldPair`: `columns="own"` uses the row's own columns, not the rail's. That one prop answers both of fxr's cases.
- `TabsRow`: `fill` holds six tabs in the 288 rail; the side space inside `fill` shrinks if a word is cut. The track keeps its ground.
- `LabeledControlSection`: `line={false}`. `PopoverEffect`'s foot can run edge to edge.
- `TypeInfoNib`, a third box beside KOL's two: three numbers, then a slot for the menu and buttons.
- Done: each of fxr's eight overrides in the ticket has a prop or a KOL rule named beside it, and six tabs in a 288 rail have a `scrollWidth` equal to their `clientWidth`.

### 2.6: ✅ The Preview window (PreviewWindowFromOutput)
- `ModalDialog` takes what is missing for it: a button at the head's left, a start place at the canvas's top left, and dark whatever the theme.
- Done: a showcase example's window has four head buttons over an `Output`, moves by the distance its head is dragged, and a press beside it reaches the page under it.

### 2.7: ✅ Home starts as Recents (HomeStartsAsRecentsList)
- `ChassisHome`: the list comes first, and the list row stands where no `title` is passed. What an app passes, and a view a person picked, still win.
- Both docs show a whole Home to copy, and the showcase runs one.
- This changes the first view in apps that set none. Known: docs-hq and the showcase; Monitor and sp3d are read before the release.
- Done: the example, copied as it is, draws the list, the row and the pills, and every app that moves is named in the ticket.

## W3: Phone

### 3.1: ✅ The phone Home counts 0 (PhoneHomeOffItsRules)
- `MobileFileRow`: the second line goes from 15 to 13, and both lines to weight 450.
- Rule 1 and `phone-check.js` measure a ghost icon's drawn icon, not its press box.
- The check allows 14 in buttons, tabs and fields. Its old radius count goes, since `measure-mobile.mjs` covers round controls.
- Done: a `ChassisHome` with files and a New button counts 0.

### 3.2: ✅ The gaps fxr fills on phones (PhoneSizesFxrStillSets)
- Cause: KOL's touch sizes stand aside on phone screens and in the Editor, so fxr set its own.
- KOL takes: one column in `WindowFrame`, small windows at the foot, 16 px fields everywhere so iOS does not zoom, `Input`'s prefix on one line, and the right rail's top row growing with touch.
- KOL also takes: hiding the phone bars while a finger holds the picture, a `TimelineDock` without its own Play and Loop, and the step rows' inset.
- fxr drops its repeats and dead rules. Where values differ KOL's win: a list row is 48, not 44.
- fxr keeps rule 3, the height of its own screen box.
- Done: each of the 28 rules has one of three answers written in the ticket (KOL draws it, with the rule or prop named; not needed; stays fxr's).

## W4: Ship

### 4.1: ✅ One release
- Showcase pages and docs for what changed, then one publish: theme, component, shell, folio and terminal.
- Each ticket closes with its version. fxr, phrm, sp3d, v1dr, hq and website get what they can now take out.
- Done: the versions are on npm, and 13 tickets are closed, one of them with part 3 declined.

## Waiting

- FigmaLibraryRebuildLostParts: Figma work, starts on his word. Many of its 21 parts are whole app frames, so it needs a cut before it is a plan.
