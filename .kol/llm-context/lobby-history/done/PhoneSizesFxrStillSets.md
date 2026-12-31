# The phone sizes and places fxr still sets on KOL's parts

**Staged:** 2026-12-31, from a kol-fxr session
**Change:** KOL's to size. This ticket says what is there; how to fix it is KOL's call

---

## The problem, in one case

Open Morph on a phone and press Add step. The window, its search field and its rows are all KOL's, but fxr sets their heights and text in its own CSS. fxr has 28 such phone rules in two files: 20 in `src/editor/kolbox.css` (lines 317 to 451) and 8 in `src/editor/phone/phone.css`. KOL owns every UI part fxr draws, so these should not be fxr's.

Read from the code of kol-theme 0.318.0, kol-component 0.484.0 and kol-shell 0.194.0. Nothing was measured in a browser.

## How it stands

KOL has two sets of phone sizes in `kol-design-tokens.css`:

1. **The screen rule** (line 444 on). On a narrow screen, a tablet held upright or any touch screen, controls are 44 and text is 16. It stands aside while the page holds `[data-mobile-screen]` or `[data-kolbox-screen="/editor"]`.
2. **The phone switch**, `data-density="phone"` (line 298 on). It sets 44 and 16 too, with more detail: a button is 32 with a 44 press, a row in a list is 48. It also reaches every dialog and menu on the page, as soon as one part on the page carries it.

fxr's own code never sets the switch. KOL's parts bring it: `PhoneNav` (the bar), `PhonePage`, `MobileWork`, `PhoneTopBar`, `PhoneRail`. So Home, Files, Media, Write, Settings, Labs, Morph, the Randomiser and an opened file all have it somewhere on the page. The Editor does not when it is opened anyway on a phone, and neither does a touch tablet held flat.

fxr wrote most of its rules because the screen rule stands aside. Some now say the same as the switch, and some say something else. The last column shows which.

**Screens:** "phone" is KOL's mobile rule: under 768, or under 1100 held upright. "Touch" is any touch screen too, such as a tablet held flat.

## The rules in `src/editor/kolbox.css`

| # | Line | Selector, short | KOL part it reaches | Sets | Shows on | Matches an element | KOL today |
|---|---|---|---|---|---|---|---|
| 1 | 318 | `body` with no phone screen and no Editor, and the popover that holds `[data-window="settings"]` | None: fxr's own `h-control` and `h-row` | `--spacing-control` and `--spacing-row` to `--kol-kolbox-ctl` (44) | Phone and touch: Write, Type, Labs, Morph, the Randomiser, Decks | `body` yes, but nothing reads the two sizes there: `h-control` is only in the Editor's Typography, `h-row` nowhere. The settings popover: no | The same condition, 44 |
| 2 | 323 | `[data-rail-top] > div:first-child`, same condition | `RightRailTop`, its first row | `height: auto`, least height 52 (44 and 8) | Touch, a tablet held flat: Labs, Morph, Type, Fx, Decks | Yes | The row is `h-12`, 48 |
| 3 | 333 | `body` with `[data-mobile-tab-bar]`, then `[data-kolbox-screen]` that is not Home, Labs, Morph or the Randomiser | None: fxr's own screen box, to clear `PhoneNav` | `height: calc(100% - 104px)` | Phone: Write, Media, and the card for a place that wants a wider window. Media and the card are fixed to the window, so it does not move them | Yes | The bar is 62 high and 21 off the foot |
| 4 | 400 | A menu, dialog, `[data-kolbox-popover]` or `[data-window]` while `[data-mobile-screen]` is up | `Menu`, `PopoverShell`, `ModalDialog`, `WindowFrame` | `--kol-kolbox-ctl` 44, `--kol-ui-text` 16 on 20, `--kol-menu-row-size` 16, `--kol-menu-row-lh` 20 | Phone and touch: Home, Files, Media, an opened file, the wider window card | Yes | The switch sets the same values in dialogs and menus |
| 5 | 407 | In those, `.kol-menu-row--kolbox`, `.kol-tree-row--kolbox`, `.kol-btn--kolbox`, `.kol-dd--kolbox`, `.kol-input--kolbox`, `.kol-icon-btn--kolbox` | `MenuList` rows, `TreeRow`, `MenuDropdown`, and the old button, field and icon button | Least height 44, `!important` | As 4 | Three do: menu row, tree row, dropdown. `.kol-btn--kolbox`, `.kol-input--kolbox` and `.kol-icon-btn--kolbox`: no | The switch: menu row 44, dropdown field 32 with a 44 press |
| 6 | 415 | `.grid[data-window]` | `WindowFrame`, its body; `WindowLayerEffects` | One column, rows as tall as their content, the body scrolls | Under 768: windows with no phone form of their own (Generator, Motion, Color modes, Clip, Layer effects), mostly in the Editor opened anyway | Yes | `WindowFrame` draws columns unless it is given `phone`. `WindowExport` and `WindowExportFrame` give it, so Export does not need this rule now |
| 7 | 416 | `.grid[data-window] > *` | The same, each column | `overflow: visible`, `min-height: auto`, both `!important` | As 6 | Yes | Each column scrolls on its own |
| 8 | 417 | `.grid[data-window] > aside` | `WindowFrame`, its aside | No left line, a 1 px top line in `--kol-ui-line` | As 6 | Yes | A left line |
| 9 | 422 | `[data-menu-mobile]` | KOL's old phone menu | The secondary surface with 7% ink, a 1 px edge in `--kol-fg-16` | Was Home: Create, and a long press on a file | **No.** Nothing in fxr or KOL writes the attribute | None |
| 10 | 430 | `.kol-nav-row` in a dialog or `[data-window]` | `NavRow` | Height 44, `!important` | Phone: Morph's Add step (`StepPicker`) | Yes | The switch: 48. The two differ |
| 11 | 431 | The box round a search input, in a dialog or `[data-window]` | `Input type="search"` | Height and least height 44 | Phone: Add step, and any window with a search field | Yes | The switch: 44 |
| 12 | 432 | That search input | `Input` | Text 16 | As 11 | Yes | The switch: 16 |
| 13 | 438 | `[data-randomiser]`, the row that holds the loop length field | fxr's row of KOL's `Input` and `ButtonGroup` (`WorkRandomiser.jsx`) | Least height 44 | Phone: the Randomiser's own screen, Transport tab | Yes | No size for this row |
| 14 | 439 | Each part in that row | `Input`, `ButtonGroup variant="icons"` | Height 44 | As 13 | Yes | The switch: field 44, icon group 32 |
| 15 | 440 | Each button in that row | `ButtonGroup`, Stop and Rewind | At least 44 wide, 44 high | As 13 | Yes | The switch: 36 by 32 with a larger press |
| 16 | 441 | The loop length field's label | `Input` | Text 16 | As 13 | Yes | The switch: 16 on the input |
| 17 | 442 | That label's first span, `Loop /` | `Input`, its `prefix` | One line, its own width | As 13 | Yes | None found |
| 18 | 443 | The loop length input | `Input` | Text 16 | As 13 | Yes | The switch: 16 |
| 19 | 449 | `label.kol-input` in a dialog or `[data-window]` | `Input` | Least height 44 | Phone: every window with a field | Yes | The switch: 44, but 32 in a split button or beside a button |
| 20 | 450 | Every `input` but range, checkbox and radio, every `textarea` and `select` | `Input`, `Textarea`, and fields fxr draws | Text 16, `!important`, because iOS zooms the page in on a smaller field | Phone: every screen | Yes | The switch: 16, but 14 in a split button or beside a button |

## The rules in `src/editor/phone/phone.css`

These have no size condition. The attribute in the selector is what keeps them to a phone.

| # | Line | Selector, short | KOL part it reaches | Sets | Shows on | Matches an element | KOL today |
|---|---|---|---|---|---|---|---|
| 21 | 3 | `:root` | None: a variable read by rule 28 only | `--phone-top`: `--kol-safe-top` and `--kol-phone-top` (52) | Everywhere | Yes | `--kol-mobile-work-top` is the top row's end in `MobileWork` |
| 22 | 6 | `section.kol-panel-shell .kol-dd-field.w-16` while `[data-phone-top]` is up | `MenuDropdown` in `PickerFill`, the Hex menu | Width 80 | Was the colour picker in Labs and Morph | **No.** `PickerFill` has no `w-16` dropdown now; the only two in KOL are in `PatchTable` | None |
| 23 | 9 | `[data-phone-look]`, then `[data-phone-top]`, `[data-phone-rail]`, `[data-mobile-tab-bar]` | `PhoneTopBar`, `PhoneRail`, `PhoneNav` | Hidden | Phone: Labs while a finger holds the picture, the Randomiser on Hide UI | Yes, fxr writes `data-phone-look` | No part hides them |
| 24 | 10 | Everything inside those three | The same | Hidden, `!important` | As 23 | Yes | As 23 |
| 25 | 13 | `[data-phone-body] [data-kol-timeline]`, the first button and the Loop button | `TimelineDock` in `PhoneRail` | Not drawn | Phone: Morph, Timeline tab | Yes | The dock always draws Play and Loop; the Rail's head has them too |
| 26 | 16 | `[data-phone-body] [data-step-row] > :first-child` | `StepList variant="rail"` | 8 to the left | Phone: Morph, the steps in Settings | Yes | The row's words stand 8 inside the margin |
| 27 | 21 | `.fixed.z-50` that holds a `section.kol-panel-shell`, while `[data-phone-top]` is up | `PopoverPanel` with an `anchor`, or `variant="window"` | At the foot: 8 from each side, 8 or the safe area from the foot, right side also clear of `--kol-phone-rail-w`; full opacity; no transform; all `!important` | Phone: Labs, Morph, the Randomiser, such as the File window | Yes | The window is placed beside `[data-rail="left"]` or `[data-canvas]`. The phone screens draw neither, so it stays at opacity 0 |
| 28 | 29 | That `section.kol-panel-shell` | `PopoverShell` | Full width; at most the screen's height less `--phone-top` and 24; both `!important` | As 27 | Yes | `--kol-popover-w`, or the width it is given |

## What matches nothing

- Rule 9, `[data-menu-mobile]`.
- Rule 22, the 64 wide dropdown in the colour picker.
- Half of rule 1, `[data-window="settings"]`. `kol-design-tokens.css` has the same selector, and nothing in KOL writes that name.
- Half of rule 5: `.kol-btn--kolbox`, `.kol-input--kolbox` and `.kol-icon-btn--kolbox`. `kol-design-tokens.css` names these three too.

## The fix

KOL's call. fxr builds nothing here and keeps its rules until KOL answers.

## Rejected alternative

fxr keeping the rules, or writing better ones. They reach into KOL's parts from outside, and each one can go stale without a word, as rules 9 and 22 did.

## Definition of done

- [ ] Each of the 28 rules has an answer: KOL draws it, it is not needed, or it stays fxr's
- [ ] What KOL draws is in a published version, named in the resolution
- [ ] fxr can take out the rules KOL answers for, with no phone size of its own on a KOL part

## Answers

Read against the code on 2026-12-31; nothing was measured in a browser. Numbers are the tables' above. The changes are unreleased. fxr takes its rules out on the bump that brings them, all but 3 and 21.

1. Not needed: already gone from fxr, and its `[data-window="settings"]` half matched nothing. The same dead selector is out of `kol-design-tokens.css`.
2. KOL draws it: `RightRailTop`'s first row (`packages/shell/src/RightRail.jsx`) is 8 over the control height, 52 where that is 44, never under 48.
3. Stays fxr's: the height of its own screen box over the places bar.
4. Not needed: the switch in `kol-design-tokens.css` sets the same values on `[role="dialog"]`, `.kol-panel-shell` and `.kol-menu-panel` while a part with `data-density="phone"` is on the page, and every KOL phone screen has one.
5. KOL draws it: a menu row is 44 and a dropdown 32 with a press of 44 by the switch; a tree row in a window is 44 by a new rule beside it (`.kol-tree-row`). The three button, field and icon button classes are dead, and are out of KOL's rules too.
6. KOL draws it: `WindowFrame` without `phone`, and `WindowLayerEffects`, are one column on mobile, and the body scrolls.
7. KOL draws it: in that column each part is as tall as its content.
8. KOL draws it: `WindowFrame`'s aside has its line at the top there.
9. Not needed: already gone from fxr; nothing writes `data-menu-mobile`.
10. Not needed: KOL's value is 48 (`.kol-nav-row` under the switch).
11. Not needed: the switch gives a search field 44.
12. Not needed: 16, by the switch and by rule 20's.
13. Not needed: the row is as tall as its field, 44.
14. Not needed: the field is 44, the icon group 32.
15. Not needed: KOL's value is 36 by 32 a button, with a press 44 high.
16. Not needed: the value is 16 by the switch; the label holds no other text but the prefix.
17. KOL draws it: `.kol-input-lead` (`kol-components-atoms.css`) is on one line at its own width, at every size of `Input`.
18. Not needed: 16, by the switch and by rule 20's.
19. Not needed: the switch gives a field 44, and 32 in a split button or beside a button, which is KOL's value.
20. KOL draws it: on mobile every text field is 16, the Editor and a `MobileScreen` included (`kol-components-atoms.css`, after the touch block). A canvas on `data-density="desk"` keeps its own.
21. Stays fxr's: rule 28 no longer needs it, but `WorkRandomiser.jsx` places its menu by `--phone-top`. It can go once that line reads KOL's two tokens.
22. Not needed: dead, `PickerFill` has no 64 wide dropdown.
23. KOL draws it: `data-phone-bars-hidden` on any element round the bars, `<html>` too, hides `PhoneTopBar`, `PhoneRail` and `PhoneNav` (`kol-components-shell.css`). fxr writes it in place of `data-phone-look`, in `Stage.jsx` and `WorkRandomiser.jsx`.
24. KOL draws it: the same attribute; what is inside is hidden with its bar.
25. KOL draws it: `TimelineDock layers transport={false}`. fxr passes it in Morph's phone timeline.
26. KOL draws it: `StepList variant="rail"` in a `PhoneRail` stands under its heading. fxr's margin has to go on the same bump, or the steps move 8 twice.
27. KOL draws it: `PopoverPanel` with an `anchor`, or `variant="window"`, stands at the foot of a page that carries `data-density="phone"` on mobile (`Popover.jsx`).
28. KOL draws it: that window is the width of the screen less 16, and ends under the top row.

## ✅ RESOLUTION: 2026-12-31

The 28 answers are in the ticket under Answers. KOL now draws 2, 5, 6, 7, 8, 17, 20, 23, 24, 25, 26, 27 and 28; 1, 4, 9 to 16, 18, 19 and 22 were not needed; 3 and 21 stay fxr's. BREAKING: every field is 16 on 20 on mobile, the fields between arrows too.

Shipped in kol-component 0.485.0, kol-theme 0.319.0, kol-shell 0.195.0.
