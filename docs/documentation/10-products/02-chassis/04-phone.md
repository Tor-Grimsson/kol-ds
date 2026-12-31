---
title: Chassis on mobile
type: reference
status: active
created: 2026-12-26
updated: 2026-12-31
description: The Chassis on mobile and on a tablet
aliases:
  - chassis on mobile
  - chassis on a phone
  - tablet
  - app on a phone
  - mobile screens
sources:
  - packages/component/src/hooks/useMobile.js
  - packages/theme/kol-variants.css
  - packages/shell/src/PhoneNav.jsx
  - packages/component/src/organisms/PhoneRail.jsx
  - packages/shell/src/PhoneTopBar.jsx
  - packages/shell/src/PhoneCatalog.jsx
  - packages/shell/src/PhonePage.jsx
  - packages/shell/src/MobileHome.jsx
  - packages/shell/src/MobileFiles.jsx
  - packages/shell/src/MobileFileList.jsx
  - packages/shell/src/MobileBrowse.jsx
  - packages/shell/src/MobileWork.jsx
  - packages/shell/src/MobileTools.jsx
  - packages/shell/src/MobileStart.jsx
  - packages/shell/src/MobilePlaces.jsx
  - packages/shell/src/MobileTopBlur.jsx
  - packages/shell/src/HomeListPhone.jsx
  - packages/shell/src/HomeSections.jsx
  - packages/shell/src/DocsArticle.jsx
  - packages/shell/src/MobileScreen.jsx
  - packages/shell/src/PhoneScreens.jsx
  - packages/theme/kol-design-tokens.css
  - tools/phone-check.js
  - tools/phone-showcase.json
  - packages/component/src/utilities/ChassisEditor.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/breakpoints
related:
  - "[[INDEX|Chassis]]"
  - "[[05-the-middle|What the middle may hold]]"
  - "[[02-references|References]]"
  - "[[../INDEX|Products]]"
  - "[[../../INDEX|KOL documentation]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/11-shell-system|Shell system]]"
  - "[[../../04-compositions/16-app-anatomy|App anatomy]]"
  - "[[../../06-research/04-tools-on-a-phone|Tools on a phone]]"
  - "[[../../08-breakpoints/INDEX|Breakpoints]]"
  - "[[../../09-apps/01-folio/INDEX|Folio]]"
  - "[[../05-chess/INDEX|Chess]]"
  - "[[../08-docs/INDEX|Docs, the product]]"
---

# Chassis on mobile

On mobile the [[../../04-compositions/29-chassis|Chassis]] has one column and at most one rail over the work. Plan an app's mobile screens here before building them. A tablet held upright is mobile too.

## The rule

| Held | Layout | Sizes |
|---|---|---|
| A phone, or any window under 768 | Mobile | Touch |
| A tablet upright: portrait and at most 1100 wide | Mobile | Touch |
| A tablet on its side | Desktop | Touch |
| A desktop | Desktop | Desktop |

| Where | Write |
|---|---|
| JavaScript | `useMobile()`, or `MOBILE_QUERY` for a query string (kol-component) |
| Classes | `mobile:` and `desk:`; `mobile:md:` is a tablet upright (kol-theme's `kol-variants.css`, already in `kol-theme.css` and `kol-core.css`) |

Never `(max-width: 767px)`, `max-md:` or `md:` to choose between the two layouts. `(pointer: coarse)` still sets the touch sizes.

What a tablet upright changes, and no app does itself:

| Part | On a tablet upright |
|---|---|
| `PhoneRail`, `PhoneWindowRail`, a window's rail | Nothing: from the foot, the screen's width, the same handle, drag and rests (his word 2026-12-29: "I dont see why we need a special rule for tablet") |
| `PhonePage`, `PhoneLayout` | One column of at most 680, centred. `wide` fills the screen, for a dashboard or a wall of cards |
| `PhoneStack` | Its presses side by side |
| `PhoneNav` | As wide as its places, centred |

## The layout

`PhoneLayout` (kol-shell) is the frame every KOL app wears on mobile: the title, the margins, the safe areas, the places bar, and the one rail that menus and settings open in. It is strict about the frame and says nothing about what stands inside, which is the app's: a board, a chart, a list of files.

| Prop | What it does |
|---|---|
| `places`, `currentPath`, `onNavigate`, `more` | The places bar, as `PhoneNav` takes them |
| `nav` | Off on a screen that owns the foot |
| `title`, `end`, `action`, `bleed`, `wide` | A list page, drawn as `PhonePage` |
| `bar`, `under`, `foot` | A working screen, drawn as `PhoneScreen` |
| `rail` | What is open in the rail: `{ title, content, onClose, end, flush }` |
| `children` | The screen. With no `title` and no `bar` they bring their own `PhonePage` or `PhoneScreen` |

An app mounts it once round its router, passes its places, and sets no phone margin or safe area of its own.

## The screens

Pick one of these before building a screen. Each is a frame: the app says what stands in it and in what order, and can put its own part in any place. They are on the showcase's MobileHome page.

| Screen | For | What it takes |
|---|---|---|
| `MobileHome` | An app's first page | `title`, `user`, `onAvatar`, `sections` (`presses`, `files`, `cards` or `content`) |
| `MobileFiles` | All of an app's files | `tabs`, each with `files`, `onOpen`, `menu` and `controls`, or its own `content` |
| `MobileBrowse` | One place's content: a bucket, a site | `title`, `pick`, `onSettings`, `search`, then `row` or `list`, then `children` |
| `MobileWork` | One thing being made: a picture, a patch, a rack | The top row's props, `children` for the picture, and `rail` or `tools` |
| `MobileStart` | A start with its files in a rail | `name`, `line`, `icon`, `presses`, `files`. In no app yet |

`HomePhone` and `ChassisHome` keep their names and draw `MobileHome`. `MobileFileList` is the rows both Home and Files have; `MobileTools` is the joined tools in a rail's head.

In `MobileWork` the picture starts below the top row (`--kol-mobile-work-top`) and goes behind it when it is moved. With `zoom` KOL moves it. Without, the app moves its own and passes `moved`.

## The map

fxr's files are under `kol-fxr/src/editor/`, Folio's under `packages/folio/src/`. KOL parts are in kol-shell unless named otherwise. "Not solved yet" means neither app answers it.

| Region | On mobile | What goes on it | What never does | KOL part | fxr's file | Folio's file |
|---|---|---|---|---|---|---|
| Places | A bar at the foot in place of the switcher. Up to four places; with more, three and More. A place with several pages opens them as a menu 8 above the bar. One item lit, its icon and name one colour, on a round accent fill | The app's places, icon over name, Settings among them | The switcher, a second nav made in the app, a screen's own presses | `PhoneNav` | `app/PhoneNav.jsx`, `nav/spaces.js` | `Shell.jsx`: `PhoneLayout` with the host's `places` |
| A list screen | A large title at the left, what stands beside it at the right, one column under the places bar | Files, games, results, settings of the screen | The desk's top bar, a desk rail | `PhonePage`, `PhoneRow` | `mobile/screens/HomePhone.jsx` | `FolioPhone.jsx`: a shelf, a place |
| Home | `MobileHome` draws it, for `ChassisHome` and `HomePhone` too: a large title, the app's sections, then one list, each file its glyph with its name over its date. The filters, sort and order stand behind one press, the rail behind another, and each opens a rail from the foot | What the desk's Home takes, the same props. A section's cards are rows down the page; `strip` on a section puts them in a sideways row, for a Home with several sections, and View all is drawn only when a section gives `more` | A table, the grid or list switch, a View all that leads nowhere new | `ChassisHome`; `HomePhone` where an app draws its own Recents | `mobile/screens/HomePhone.jsx` | `FolioPhone.jsx`: covers in strips, shelves as a list |
| Settings | The settings window as a page in the rail, the same tabs and rows | The app's settings | A window over the work | `HubSettingsRail frame="window"`, the same in every app | `app/SettingsHost.jsx` | `Chrome.jsx` |
| An editing screen's top | What is open, a step either way, More, on the margin under the status band, over the picture. More opens and closes its menu; every control is round | The name of the thing, its second line, the steps | A band that hides the work | `MobileWork`, which draws `PhoneTopBar`; `ScreenFile` for a file opened to look at: Back, the name over its page, the pages in the rail | `mobile/screens/ScreenFile.jsx`, `phone/PhoneParts.jsx` | Not solved yet |
| Work and its rail | The work is the screen, one rail under it. Rests: min (the handle and the tabs or head row), half (45% or under a named part), full (up to the top bar) | Tabs and their content, the settings of the work | A second rail, a rail beside the work, a foot bar | `PhoneRail` | `pages/Labs.jsx`, `phone/PhoneRail.jsx` | Not solved yet |
| A screen's own actions | More in the top bar or a button at the title's right | The few presses the screen is used with | A dock floating over the work, a row of buttons made in the app | `PhoneTopBar` (`more`), `PhonePage` (`end`) | `pages/Labs.jsx` | More in the reader's title bar; the writer's file name menu |
| A window that opens | A page or a two-level list standing in the rail at full. It covers the places bar | A form, a list to pick from, a screen's chapters | A desk popover, dialog or floating box | `PhoneRailPage`, `PhoneCatalog` in `PhoneRail`'s `catalog` | `pages/Labs.jsx`, `phone/PhoneParts.jsx` | `FolioPhone.jsx`: Contents; `KitOptions.jsx`: a sheet's options |
| A written page | The page in one column, its chapters in the rail | The text | Chapters or contents beside the text | `DocsArticle` with `phone`; `ChassisEditor` (kol-component) folds | `pages/Write.jsx`: the desk screen at touch size | `FolioPhone.jsx`: a title bar with the way back, Contents in the rail |
| Sign in | The window's fields and buttons in the rail, as tall as the form | The app's sign-in | A floating window | `WindowSignIn` | Not on KOL's yet | Not solved yet |
| Search | A full page: the field with a close button beside it, the tabs, rows 44 high, every result as a button at the foot. The results' table takes the phone's text | What ⌘K finds, the app's keys | A floating window, a row of key hints | `CommandOverlay` (kol-component), `CatalogSearch` | Not on KOL's yet | `Chrome.jsx`, `FolioShelf.jsx` |
| Canvas | A rack, a board, a picture keeps its own sizes: `data-density="desk"` on it, and every phone rule leaves it and what stands on it alone | The work | Touch sizes on a module's front | `RackCase`, `ModuleFrame` and `ModuleUnit` (kol-hardware) carry it on their own | Not used | Not used |
| Export | Format, size, name and Export, in the rail | The four | A window over the work, the desk's Content, Frame fill and Reset | `WindowExport` (kol-component) | `shell/export/WindowExport.jsx` | Not used |
| Menus | Rows 44 high | A screen's rarer commands | A hover to open, a keys-only command | `Menu` (kol-component), `PhoneTopBar`'s `more` | `ui/MenuMain.jsx` | The writer's file name menu |
| A screen the phone does not carry | A desk-only card in the screen's place | The screen's name, why, the ways on | The desk screen squeezed, a card with no way out | `PhoneDeskOnly` | `app/GatePhone.jsx` | Not solved yet |
| Sizes and safe areas | One margin, one type scale, nothing under the status band or on the home indicator but the places bar | `data-density="phone"` and the phone tokens | Desk heights, a control against the screen's edge, `env()` read in an app | kol-theme | `kolbox.css` | KOL's |

## Rules

Eight rules. [`tools/phone-check.js`](../../../../tools/phone-check.js) counts rules 1 to 3 and 5 to 7 on live screens at 390 by 844. The check's own name for each is given at the end.

1. One side margin of 16. Only the board and declared bleeds (`data-bleed`, the places bar, menus) run to the edge. Proof: text stays between 16 and 374, a control may sit 1 px out. A ghost icon button is measured by its drawn icon (its svg), not its box: the box is an unseen press and may pass the margin. Counted by `margin`, and `clipped` for anything off the side or cut by its box.
2. One type scale of 17, 16, 14, 13 and 10 and two weights, 450 and 600. 14 is the word in a button and a tab; a field is 16, between arrows too. The exceptions are named below. Proof: 17, 16, 13 and 10 anywhere, 14 only inside a button or a tab, and at most 2 weights per screen. Counted by `type` and `weight`.
3. Nothing sits under the status band or on the home indicator; both come from `--kol-safe-top` and `--kol-safe-bottom`. The places bar is the one exception: it ends 21 above the foot, over the indicator's band. Proof: with 47 and 34 set, no text above y 47 and no other fixed text below y 810. Counted by `safe`.
4. Controls are round (`--kol-phone-ctl-radius`, full; his review P83, 2026-12-29). The sizes are the table in [[../../01-foundations/09-sizes|Sizes]]. A textarea and a card keep 8. Proof: `node tools/measure-mobile.mjs <url>` reports 0 off. `phone-check.js` does not count it.
5. The places bar lights one item, and its icon and name are one colour. Proof: at most 1 lit, 0 items with two colours. Counted by `lit`.
6. One rail per screen. Windows open in it, and nothing from the desk floats. Proof: at most 1 `PhoneRail` on screen and 0 desk dialogs or popovers outside it; the search page (`data-phone-full`) is neither. Counted by `rail` and `desk`.
7. No desk rail and no desk top bar on mobile. Proof: 0 matches for the desk rail and top bar. Counted by `desk`.
8. A screen the phone does not carry shows `PhoneDeskOnly`. Proof: chess's Database draws the card with 3 ways on. The check has no rule of its own for this; it opens the screen and holds the card to the rules it counts.

Type exceptions, by name:

| Exception | Size | How the check knows it |
|---|---|---|
| A page's one large title | 34, weight 700 (`MobileLargeTitle`) | `data-mobile-large-title` |
| A clock's digits | its own | `data-clock` |
| An avatar's initials | its own | `.kol-avatar` |
| The board's coordinates | its own | inside `data-bleed` |
| The written text of a page of Docs | the article's own | `data-type-free` |
| Statistics' charts and tiles | the dashboard's own | `data-type-free` |
| A dashboard's wall | its own | inside `data-density="desk"` |
| A rack and the fronts in it | the desk's | inside `data-density="desk"` |
| A book's cover, a resume sheet | its own, a drawing | inside `data-density="desk"` |

In the pictures:

![[_assets/fxr-phone-recents.png|260]]
*Rule 1, fxr's Recents: a large title and rows on one margin, the list running under the places bar.*

![[_assets/fxr-phone-labs-flow.png|260]]
*Rules 4 and 6, fxr's Labs: controls with a small corner, in one column under the work.*

![[_assets/reference-phone-game.png|260]]
*His reference for a game: the board edge to edge, the player rows and the top on one margin. The build keeps the stack and takes the foot bar's presses into the top bar and the rail.*

![[_assets/reference-phone-play.png|260]] ![[_assets/reference-phone-choose-time.png|260]]
*His references for Play and Choose time: rows edge to edge less the margin, three tiles across with the picked one outlined.*

## Tokens

All in `packages/theme/kol-design-tokens.css`. A part reads them; an app does not restate them.

| Token | Value | What reads it |
|---|---|---|
| `--kol-safe-top` | `env(safe-area-inset-top, 0px)` | `PhonePage`, `PhoneTopBar`, `ChessPhoneSet`, `MobileScreen` |
| `--kol-safe-bottom` | `env(safe-area-inset-bottom, 0px)` | `PhonePage`, `PhoneRail` |
| `--kol-phone-rail-w` | 0px, since no rail stands at a tablet's side (2026-12-29) | nothing in kol-shell; it stays defined for an app that still reads it |
| `--kol-phone-margin` | 16; on a tablet upright a `PhonePage` widens it so its column is at most 680 | `PhonePage`, `PhoneRailPage`, `PhoneTopBar`, `PhoneRail` (tabs), `PhoneCatalog`, `ChessPhoneSet`, `.kol-section--rail` |
| `--kol-phone-row` | 52 | `PhoneRow`, `PhoneCatalog`, an Explore row |
| `--kol-phone-top` | 52 | `PhonePage`'s head, `PhoneTopBar`, `ChessPhoneSet` |
| `--kol-phone-title`, `-lh` | 17 on 21 | `PhoneRailPage`, `PhoneCatalog`, `DocsArticle`'s lede |
| `--kol-phone-text-1`, `-lh` | 16 on 20 | rows, names, tabs, toggles, the shared body classes |
| `--kol-phone-text-2`, `-lh` | 13 on 16 | second lines, help and meta classes, `PhoneTopBar`'s second line |
| `--kol-phone-label`, `-lh` | 10 on 12 | the names in `PhoneNav` |
| `--kol-phone-weight` | 450 | every phone line, button, field, tab, badge |
| `--kol-phone-weight-strong` | 600 | titles and the picked row |
| `--kol-rail-chevron` | 12 (6 on a desk) | every chevron in a rail or a list, through `.kol-rail-chevron` |
| `--kol-rail-chevron-stroke` | 2.25 (3.75 on a desk) | the same chevrons, so the line keeps its weight at either size |
| `--kol-phone-ctl-radius` | `--kol-radius-full` | `.kol-btn` under `data-density="phone"` |

The `[data-density="phone"]` rules put the scale on the shared text classes, buttons, fields, dropdowns, tabs, toggles, badges and menu rows. Every button and one-line field is round.

`data-density="desk"` on any part inside turns all of them off there, the touch sizes every mobile screen gets included. A menu opened from that part is over the phone, so it keeps the 44 rows.

## What an app leaves to KOL

An app has no phone size of its own on a KOL part. These are the ones apps used to write.

| An app wants | KOL does it | The app writes |
|---|---|---|
| Text fields iOS does not zoom into | On mobile the text of every field is 16 on 20, on every screen, the Editor and a `MobileScreen` too, in a 32 high field between arrows as well. A field on `data-density="desk"` keeps its own | Nothing |
| A window with columns, on mobile | `WindowFrame` without a `phone` form, and `WindowLayerEffects`, stand in one column and scroll as one | Nothing; `phone` for a shorter form in a rail |
| A small window over a phone screen | `PopoverPanel` with an `anchor`, or `variant="window"`, stands at the foot, 8 from the sides, on any page that carries `data-density="phone"` | Nothing |
| Nothing over the picture for a while | `data-phone-bars-hidden` on any element round them hides `PhoneTopBar`, `PhoneRail` and `PhoneNav`. `PhoneLayout` and `MobileWork` pass it on; an app may set it on `<html>` | The attribute, while a finger holds the picture or the controls are off |
| A timeline in a rail whose head has Play and Loop | `TimelineDock layers transport={false}` | The prop |
| Morph's steps under their heading | `StepList variant="rail"` in a `PhoneRail` puts each step's number on the heading's line | Nothing |
| The right rail's top row on a tablet on its side | `RightRailTop`'s first row is 52 where the controls are 44 | Nothing |

## Running checks

1. Start the app's dev server. For the showcase that is `pnpm dev`.
2. Hand the check the address and a JSON file of screens; it has no default for either. The showcase's phone pages are in `tools/phone-showcase.json`:

   ```sh
   node _local/retired/418-phone-check-runner tools/phone-check.js http://localhost:5321 tools/phone-showcase.json
   ```

   `tools/phone-compare.js` takes the same two arguments and works at 428 by 926: it measures the parts a screen lists against the numbers read off its reference picture, 4 points of give.
3. It opens each screen at 390 by 844 with the safe tokens set to 47 and 34, and returns a `total` and one entry per screen: 0 with its sizes and weights, or the count by rule with the first hits.
4. A phone picture is shown only at total 0.

| To | Do |
|---|---|
| Add a screen | an entry in the JSON file: `{ "name", "at" }`, `at` the path after the address; `"wait"` the ms it needs to load, 600 without it |
| Add an opened state | the same with `"open": [steps]`. A step is `css:<selector>`, `label:<aria-label>`, `tab:<name>`, `item:<menu row>` or `text:<button name>` |
| Check another app | its address and its own JSON file |
| Compare with a picture | `"parts"` on the entry: `{ "sel", "left", "top", "width", "height", "pitch", "count" }`, the numbers the picture gives |
| Let a part run edge to edge | `data-bleed` on it |
| Leave a canvas out of the phone's sizes | `data-density="desk"` on it. The check leaves it out of `margin`, `type`, `weight` and `clipped` |
| Put text outside the scale | `data-type-free` on it, and name it in the table above |

Chess's list, 37 states, went with the app to its own repo (`kol-chess/tools/phone-check.js`). Seven allowances are built in: a drawn canvas (`data-bleed`, `data-density="desk"`) may cut its own words, words in a strip that scrolls sideways may pass the margin, a bar's presses run to the edge, a line that ends in an ellipsis is measured by its box, a scrolling list may run under the home indicator, a control's box may sit one pixel out, and a ghost icon button is measured by its icon. The first pass scored 693 on the eight screens; the second scored 0 on all 26.

The showcase draws its phone examples inside a page of its own, so its total counts that page's text too: 33 on 2026-12-28. The 0 rule is for an app's screens.

## Fxr faults

fxr is where the mobile screens start, not the standard. A fault is fixed in the token or the part, so both apps change together.

| Fault | Shown by | Fixed in |
|---|---|---|
| The lit place drew a blue name under a white icon | fxr's places bar | `PhoneNav`: one colour, one item lit |
| The top bar's items stood 8 from the edge | fxr's editing screens | `PhoneTopBar`: the phone margin |

![[_assets/fxr-phone-more-menu.png|260]]
*fxr before the fix: Home and More both lit, each a blue name under a white icon.*

## Sizes

| What | Value |
|---|---|
| Mobile is | `(max-width: 767px)`, or portrait and at most 1100 wide |
| All else | The desk screens; a touch device there gets the 44 control height only |
| fxr's Editor needs | A desktop, or a tablet on its side; upright it draws a card that says so |
| Controls | A button 32, tabs 40, a field and a big button 44, all pressed at 44; a main row 52 |
| Places bar | As wide as its places, centred; 62 high, 21 off the sides and 21 off the foot whatever the safe bottom is, 91 to clear it (`--kol-phone-nav-clear`) |
| The bar's look | round at both ends, the overlay shadow, no line, on `--kol-oq-08`, which stands off the page in dark and light |
| A place in the bar | 52 high, 84.5 wide at most, a line icon and the open one solid, round at both ends; the lit one on `--kol-accent-primary` |
| A chevron in a rail, a list or the top bar | 12, line 2.25 |
| A list screen | the large title starts 16 under the status band on every screen, whatever stands beside it; head at least 52; the body ends 104 plus the safe bottom under the last row |
| Top bar | `PhoneTopBar` 52 plus the safe top, its controls 32 and round on the field's colour at 78 percent with a blur of 12 (`.kol-mobile-glass`), 8 apart; the name takes the same fill, 40 high, once the picture is moved. `MobileNavBar` 44 |
| Tabs in a `PhoneRail` | 13 on 16, so four names fit at 390 (`fill`) |
| A slider in a `PhoneRail` | One row shows while it is dragged, its label too. Half speed at 40 off the track, a tenth at 120, by finger or mouse |
| Rail | 8 round it at the sides and the foot, corners of 32, 16 inside, the handle 4 by 36 in a press 20 high. It rises when it opens and goes down when it closes |
| Status band | What scrolls up blurs and fades into the page's colour (`MobileTopBlur`), nothing before the page is moved. `--kol-mobile-ground` names another ground |
| Rail at min | handle 20, then the head row 48 or the tabs 52, then `bottomClear` (91) and the safe bottom |
| Rail body | ends at the safe bottom, at least 16 |
| File row | 64 (`MobileFileRow`) |
| Switch | 51 by 31 on a 44 band |
| Safe areas | `MobileScreen`'s top is `--kol-safe-top`, at least 8 |

## Pictures

![[_assets/chassis-phone-home.png|300]]
*KOL's `HomePhone`, Recents, as it was before 2026-12-29.*

![[_assets/chassis-phone-file-view.png|300]]
*fxr, a design on mobile, as it was before 2026-12-29: `ScreenFile` now stands under a `PhoneTopBar`.*

![[_assets/chassis-phone-nav-bar.png]]
*KOL's `MobileNavBar`.*

## Building one

1. Plan the mobile screens in the same plan as the desk screens. Open fxr's file for each region first, then Folio's.
2. List the places for the places bar. Past four, put the three most used first; More lists the rest. Pages of one kind go under one place as its `menu`.
3. Mark each screen: a phone screen of its own, the desk screen at touch size because it fits 390, or the desk-only card.
4. Mount `PhoneLayout` once round the app's router with its `places`, and hide the switcher on mobile (`useMobile()`).
5. Mark the screens that own the foot (an editor, a board) and drop the places bar on them.

   ```jsx
   import { PhoneNav } from '@kolkrabbi/kol-shell'

   <PhoneNav items={places} currentPath={path} onNavigate={go} />
   ```

6. Draw each editing screen: `PhoneTopBar`, the work, one `PhoneRail`. Hand the rail the top bar's ref as `top`, and as `half` the part it rests under.
7. Draw each list screen with `PhonePage` and `PhoneRow`, each data screen with `PhoneTabs`, `PhoneChips` and `PhoneCard`, and each screen that owns the phone with `PhoneScreen`. The parts are on the showcase's PhoneScreen page.
8. Open every window in the rail (`PhoneRailPage`, `PhoneCatalog`), give a screen the phone does not carry `PhoneDeskOnly`, and give every gesture a button that does the same.
9. List the screens and their opened states in a JSON file for `tools/phone-check.js` and get total 0.
10. Walk it at 390 by 844 and at 820 by 1180: every place from the bar and back, a way out of every screen.
11. Write the app page's Phone paragraph in [[../../09-apps/INDEX|Apps]].

A part this page names and KOL lacks is a ticket here, never a copy in the app.

## Wrong builds

| Build | Do this |
|---|---|
| Two rails side by side | One `PhoneRail` under the work, its contents as tabs |
| A second bar at the foot for a screen's presses | `PhoneNav`'s `tools` in place of the places, at most five; else the steps and More in `PhoneTopBar`, the tabs in the rail |
| A desk popover or dialog on mobile | A page in the rail (`PhoneRailPage`) or a menu |
| The desktop layout squeezed | A phone screen of its own, or the desk-only card |
| A nav made in the app | `PhoneNav` |
| A screen with no way out | A back button, the places bar, or the card's ways on and Home |

## Apps

| App | On mobile |
|---|---|
| fxr | On it |
| Folio | On it: Library, shelves, documents, Resume, Print and Settings, with the host's places at the foot. The writer and the landing are the desk's |
| Media | On it: `PhoneLayout`, the head by `MobileBrowse`, the browser in one column, settings and What is in the buckets in the rail |
| Metric | On it: `PhoneLayout`, the head by `MobileBrowse`, then the cards |
| chess | On it: Home, Games, Board and More in the places bar, list screens, the board screen with its rail, Database behind a desk-only card. See the worked case below |
| Monitor | On it: Home, Library, Search and Docs in `PhoneLayout`. Create, Rack, Stage and Field have a foot bar of their own in place of the places bar |
| record | Comes with Folio |

## Chess

The app and its `Chess*` parts are in the chess repo.

| Region | Chess's screen | Parts |
|---|---|---|
| Places | Home, Games, Board and More. `/play` opens a game and lights Board. More is a full list from the foot: Database, Statistics, Docs, Settings | `PhoneNav more="list"` |
| Screens with their own foot bar | Board, Explore, and a game being played (`/play`) | `PhoneScreen` with `foot`; `useOwnFoot` in `kol-chess/src/screens/Frame.jsx` |
| Home | Your games as cards with their boards, Ratings as tiles, Next, and the Play button held above the places bar | `PhonePage action`, `PhoneSection`, `PhoneStrip`, `ChessGameCard`, `ChessRatingTile` |
| Games | Search, the tabs, the result pills, the result bar, the count with the order and the card or list switch, then the games as cards or a table | `PhonePage`, `PhoneTabs`, `PhoneChips`, `BrowseBar`, `ChessGameCard full`, `PhoneTable` with `gameColumns` |
| Board | title bar (close, the game's name, More), the moves strip, a player row either side of the board edge to edge, a foot of six icons: Explore, Paste game, Flip board, Engine, Back, Forward | `PhoneScreen`, `ChessMoveStrip`, `ChessPhoneSet`, `ChessPlayerBar` |
| Its windows | Engine (tabs Moves, Engine, Review), Find a game, Paste game | `PhoneWindowRail`, `PhoneTabs`, `PhoneTable`, `GamePaste inline` |
| Explore | its own screen: the board, the moves played here with their bars, a foot of Reset, Flip board, Back, Forward | `PhoneScreen`, `ChessPhoneBoard`, `ChessExploreRow` |
| A new game, `/play` before it starts | the piece, the time field, Start game, then Opponent, More and How the bot works | `PhoneScreen nav`, `PhoneHero`, `PhoneStack`, `PhonePress` |
| Choose time, Opponent, More | windows from the foot. In Choose time a press on a tile picks and closes; More time controls sets minutes and seconds | `PhoneWindowRail`, `ChessTimeGrid` |
| A game being played, `/play` | the Board's layout with a foot of five: Options (New game, Takeback, Flip board, Board settings, Resign), Bot, Analysis, Back, Forward. No window is open until a press opens one | `PhoneScreen`, `ChessMoveStrip`, `ChessPhoneSet` |
| Statistics | the time class as one row button, then tabs Overview, Results, Activity, Openings, Opponents; the ranges as pills with the years behind the round button; each section a card, the lists as dense tables | `PhonePress field`, `PhoneListRow variant="tile"`, `PhoneTabs`, `PhoneChips`, `PhoneCard`, `PhoneFigures`, `PhoneRow`, `PhoneTable`, `PhoneValueRow`, `PhoneStepper` |
| Database | reads only: one row picks the table or a ready query, its rows in a dense table whose first column holds its place | `PhoneValueRow`, `PhoneTable`, `PhoneWindowRail` |
| Settings and Board settings | the shared settings window as a page in the rail | `HubSettingsRail frame="window"` |
| Docs | the written page in one column; the round button opens every page of Docs, the open one lit, over the page's chapters; Insights' filter is a pill per time class | `DocsArticle phone`, `PhoneChips` |
| A menu opened anywhere on mobile | rows 44 high in phone type, set once in the theme | `:root:has([data-density="phone"]) .kol-menu-panel` |

An app's phone screen wires data to these parts and holds no layout. `node tools/phone-inline.mjs <src folder> <files.json>` counts what breaks that: a utility forced with `!`, a selector that reaches into a part, a class that draws. It must be 0.

Setup position is not on mobile. The big parts are on [[05-the-middle|What the middle may hold]]; each screen's own paragraph is under `kol-chess/docs/documentation/05-app/INDEX.md`.

## Sources

| What | Where |
|---|---|
| fxr's screens and bar | `kol-fxr/docs/documentation/17-phone/01-screens-and-tabs.md` |
| fxr's other screens at 390 | `kol-fxr/docs/documentation/17-phone/02-the-rest-of-the-app-on-a-phone.md` |
| fxr's parts and touch sizes | `kol-fxr/docs/documentation/17-phone/03-the-phone-kit.md` |
| The AppClassic touch policy | [[../../04-compositions/11-shell-system\|Shell system]] |
| The Hub's phone bar | [[../../04-compositions/16-app-anatomy\|App anatomy]] |
| Outside reading | [[../../06-research/04-tools-on-a-phone\|Tools on a phone]] |
| Widths | [[../../08-breakpoints/INDEX\|Breakpoints]] |
| Folio | [[../../09-apps/01-folio/01-library\|Library]], [[../../09-apps/01-folio/03-reader\|Reader]] |

fxr's bar doc names `AppFloatNav`, which KOL has retired; the part is `PhoneNav`.
