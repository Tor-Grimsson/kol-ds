---
title: Second round
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: What he found, and the landing pages
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Reviews]]"
  - "[[01-2026-12-29-apps-and-showcase|Apps and showcase review]]"
  - "[[../../documentation/10-products/02-chassis/04-phone|Chassis on a phone]]"
---

# Second round

**Raised:** 2026-12-29, by him, while he went through the apps after the release. His words and pictures are unchanged, and the numbers go on from the first review.
**Status:** Built and published, 2026-12-29. Open: his look, P49 to P52.
**Protocol:** What he says is written here, and nothing is built until he says go. He does not have to repeat either.
**Checks:** One look by eye at what changed, at the end, in Kolbox dark. No counts, no scripts and no page sweeps on the way. The repo's full validate runs once, before the publish, on his yes.
**First:** One walk through every app's screens on mobile and tablet, by eye. What is wrong is written here, and he says go on the full list.
**Shape:** W › phase › list. A W gets its phases when he has gone over it.

## Decided

His answers, 2026-12-29.

| # | Question | Answer |
|---|---|---|
| 1 | The four landing pages (P10) | Window (A), Stage (B), Sentence (C) and Split (D, the current one). The letter stands beside the name in the docs |
| 2 | Where the chart's menu goes on mobile (P27) | In the row with the chart's title, at the right end |
| 3 | fxr's Home rail (P30) | Recents, Drafts, All folders, Docs, Trash and Settings. Filetypes and User go |
| 4 | File (P40) | Editor for the screen, Files for the list. Chromes becomes Screens |
| 5 | Export on mobile (P43) | Format, size, name and Export |
| 6 | A document on mobile (P44) | Opens to be read. One button in the top bar switches between Read and Edit. Drawing is included |
| 7 | A tablet (P46) | Upright, the mobile layout with its rail at the side. On its side, the desktop with touch sizes |
| 8 | Which landing page fxr and Pulse get (P10) | Stage (B) on both. All four are built, he looks at them himself, and changes come after |
| 9 | Which pieces fxr's landing opens on (P10) | Obstacle flow and five more. The agent picks them, and he sees them when it is ready |
| 10 | Dev (P40) | Hidden from the menu, and its old views are cleared out |

## Order

> it sounds to me that its chassis work, mobile work that is also inside chassis - then its showcase landing metric and faults? thats the sections? right?

> clearly the scope is much bigger in chassis?

| W | What | Points |
|---|---|---|
| W1 | Chassis, mobile and tablet in it | P25, P42, P43, P46, P35, P36, P37, P47 |
| W2 | fxr | P30, P32, P33, P34, P38, P40, P41, P44 |
| W3 | Showcase | P45, P28, P29 |
| W4 | Landing | P10, P31 |
| W5 | Metric | P26, P27 |
| W6 | Faults | P24, P39, P48 |

W1 comes first, since the apps are drawn with its parts. The rest stand alone. Every W is tried in the apps on this machine before KOL is published, and KOL is published once.

## W1: Chassis

The frame every app stands in: the tool rail, the top bar, Home, an open file and its name, Export, sign-in, and all of it on mobile and tablet.

### P25: The tool rail's fill, and Monitor's mobile Home

![[_assets/2026-12-29/56-phone-home-after.png|720]]
*56*

> [picture 56] here the toolrail cant have the same background color, and this home is wrong, dont know why you are showing desktop home version? note it dont act on it now

**Finding:** The tool rail has the page's own colour in both themes. Monitor's Home is the desk's Recents list in one column, with the desk's buttons over it.

**Fix:** Give KOL's `PhoneNav` a fill that stands off the page. Monitor's mobile Home takes `HomeSections`, Start over Recents (P3).

### P42: Morph on mobile, and the top bar

![[_assets/2026-12-29/76-fxr-phone-morph.png|260]]
*76*

![[_assets/2026-12-29/77-fxr-phone-morph-name.png|260]]
*77*

> [picture 76] this is morph and it also looks off f.e. '...' button only open doesnt close on click again. chevrons are too big? [picture 77] export button is fully round for some reason?

**Finding:** All in KOL's `PhoneTopBar`. More only ever sets its menu open. The name's chevron is 12 and the step chevrons 20, both drawn bold. Export is round because the last release kept it so from his picture 48, and wrote the exception into the mobile law and `tools/phone-check.js`. In the rail the tabs stand at 12 and the steps at 24, not 16.

**Fix:** More opens and closes. Chevrons in the rail's size and a lighter line. Export, and Roll in Labs, take the corner of the other controls, and the exception leaves the law and the check. The rail's parts stand on the margin.

### P43: Export on mobile

![[_assets/2026-12-29/78-fxr-phone-export.png|260]]
*78*

![[_assets/2026-12-29/79-fxr-export-name.png|360]]
*79*

> and it also opens another modal [picture 78] and shouldnt the extention .png be in the input? [picture 79] and questionable settings for mobile no?

**Finding:** It is KOL's desk window, `WindowExport`, floating over the rail, which the mobile law does not allow. The extension stands outside the field, Frame fill's switch stands mid-row, and two lines meet above the buttons.

**Fix:** Under 768 it opens in the rail. The extension sits inside the field at its right end, there and on a desk. Mobile gets format, size, name and Export; Content, Frame fill and Reset stay on the desk.

### P46: Mobile, and the tablet

> yeah but can we say mobile? or device? because I dont really use the word phone when i talk about that breakpoint, Im also imagining tablet. add that?

> tablet doesnt need any special consideration, its like you said vertical mobile horizontal desktop. it doesnt need new drawings does it?

**Finding:** KOL has one line, at 768. Under it is the mobile layout; a tablet is over it and gets the desktop screens, with only its controls made larger. Nothing has been drawn for a tablet or tried on one.

**Fix:** The word is mobile, here and in the docs. A tablet needs no drawings of its own: upright it gets the mobile layout, on its side the desktop. Code names (`PhoneLayout`, `PhoneNav`) stay until he says otherwise, since every app imports them.

### P35: fxr's Editor on mobile

![[_assets/2026-12-29/65-fxr-phone-editor.png|260]]
*65*

![[_assets/2026-12-29/66-fxr-phone-editor-pages.png|260]]
*66*

> [picture 65] this is [picture 66] alsothe editor in mobile breakpoint. is this all according to our preferred mobile views?

**Finding:** No. It is kol-shell's `ScreenFile`, built after Figma's mobile app before the mobile layout, and it was not in this round's checks. Its round buttons and name pill float 20 from the edge, the pages open in a floating box, and the button at the foot lines up with nothing. The comments button opens a list that is always empty: fxr keeps no comments.

**Fix:** Redraw `ScreenFile` in KOL on `PhoneTopBar`: back, the name over its page, More. The pages open in the rail, the device view moves into More, and the comments button goes.

### P36: fxr's first visit on mobile, Create, and Log in

![[_assets/2026-12-29/67-fxr-phone-whats-new.png|260]]
*67*

![[_assets/2026-12-29/68-fxr-phone-create.png|160]]
*68*

![[_assets/2026-12-29/69-fxr-phone-log-in.png|260]]
*69*

> [picture 67] what about this? DS card or inline? and [picture 68] create is a button inside a container? and if I press the user button [picture 69] I get this view which seems quite off DS?

> right and the user button is also padded differently from the edge, you noted that?

**Edges:** On this old Home the user icon ends 34 from the right, Create ends 20 from it and the title starts 22 from the left. The margin is 16, and all three stand on it.

**Finding:** All three are KOL's own older mobile parts, drawn after Figma's mobile app at fixed positions, before the mobile layout. The card is `MobileAnnouncementCard` (kol-component), 344 wide and 42 from the left, so it is not centred on a wider window; its picture box is empty and its words are Figma's. Until Got it is pressed it also holds back the new Home (P3). Create is one 44 round `Button`, and its hover draws as a smaller circle inside it. The log-in view is `ScreenLogIn` (kol-shell): its close button is a globe, and its white button and green link are nowhere else.

**Fix:** Drop the card, so the first visit opens on Home. Create's hover fills the whole button. The user button opens `WindowSignIn`, the sign-in every other app has, and `ScreenLogIn` retires. The rest of `PhoneScreens.jsx` (Search, Activity, Mirror, File) gets the same look (P35).

### P37: The files on fxr's mobile Home

![[_assets/2026-12-29/70-fxr-phone-home.png|260]]
*70*

> [picture 70] this doesnt seem to use the space very well.. I'd just show files as normal rows, we just need this kind of view all if we have multiple sections like in chess, so its opt in not manditory, add to doc dont act

**Finding:** Recents is one strip of cards, so the lower half of the screen is empty with 16 files waiting behind View all. Start's own View all opens the old carousel (P31).

**Fix:** Recents is a list of rows down the page, with no View all. In KOL's `HomeSections` the strip and View all are asked for by a section, for a Home with several, as chess's. Start loses its View all. Monitor's mobile Home (P25) follows the same rule.

### P47: A file's name edits on a press

![[_assets/2026-12-29/85-fxr-write-name.png|360]]
*85*

> [picture 85] I also noticed that here if you press the name untitiled.html it open the menu, but it should just make the name editable.

> the name click to edit probably is in other files as well?

**Finding:** Yes. The name and the chevron both open the menu in the Editor, Write, Type, FX and Deck in fxr, and on chess's Analysis. Write is Folio's own writer, so Folio has it too.

**Fix:** In all of them, a press on the name makes it editable in place, and only the chevron opens the menu. KOL's `ButtonSplit` can already edit its name (`onRename`), but not in the look these screens use, so that look gets it first.

## W2: fxr

What is fxr's own: its menus and names, Labs, and Write on mobile.

### P30: The places in fxr's Home rail

![[_assets/2026-12-29/61-fxr-home-rail.png|260]]
*61*

> in fxr [picture 61] I wonder if we need all these? I'd also bring in Docs to the rail, not just in the Home menu, just note it in the doc we have, no action

**Finding:** Recents and Filetypes list the same files: every file not in Trash. Filetypes only adds the Type filter, which the top bar already has. User lists every file outside Drafts, which the name does not say.

**View:** No, not all. Drop Filetypes and User; keep Recents, Drafts, All folders, Trash and Settings, and add Docs. Create and Open file link some kinds to Filetypes, so those links move to Recents with its filter set.

### P32: fxr's shortcut list

![[_assets/2026-12-29/63-fxr-shortcuts.png|520]]
*63*

> [picture 63] I noticed Show/hide grid has no space while others Show / hide rail have space, and here im in editor but i get show hide modulation dots, which is labs specific right? are we just showing every shortcut? even if its not relevant to the feature your in? just note in the doc dont act

**Finding:** Not every shortcut: the list leaves out keys marked for another screen (`views` in `kol-fxr/src/editor/state/keymap.js`). Modulation dots has no mark, so it shows everywhere. Its key does work in the Editor, but the dots stand on a generator's or effect's sliders, so with nothing like that selected it does nothing you can see. Show/hide grid is written that way in the same file and in `shell/MenuBar.jsx`.

**Fix:** Write it Show / hide grid in both files. Show modulation dots in Labs and Morph, and in the Editor only while a generator or effect is selected. Go through the other unmarked keys the same way: Inserts, Play / pause, Toggle fps readout.

### P33: Minimize UI becomes Dock / undock

> I was searching for undock UI but nothing comes up, is it called something else?

> ok but its not Minimize UI, its Dock Undoc, thats what it should be called and it shouldnt be hidden, add to the doc, dont act now

**Finding:** The name is Figma's. The key (`Shift + Cmd + §`) is marked `hidden` in `kol-fxr/src/editor/state/keymap.js`, so the shortcut list never shows it.

**Fix:** Name it Dock / undock in the keymap, the wave mark's View menu, the button in the left rail's header and the docs, and take `hidden` off. Show/Hide UI beside it is written Show / hide UI (P32).

### P34: fxr's too-narrow message

![[_assets/2026-12-29/64-fxr-narrow-card.png|360]]
*64*

> [picture 64] what card is this? inline or ds?

> add to the doc, dont act

**Finding:** Inline: fxr draws it in `kol-fxr/src/editor/app/GateNarrow.jsx`, and only the three buttons are KOL's. The text is mono by hand, and Labs and Randomiser carry their icon twice, the second beside the label.

**Fix:** Build it on KOL's `Card`, as Monitor's patch box (P24), with the text in the UI font and one icon a button.

### P38: The Start buttons on fxr's mobile Home

![[_assets/2026-12-29/71-fxr-phone-view-all.png|260]]
*71*

> but I do put a question mark to making the randomiser blue. why is that accented? and if I press view all by the buttons, I excepted to see more buttons but I get pushed to this view [picture 71] add to doc dont act

**Finding:** Nobody chose Randomiser as the main one. The build made the first button blue, as New game is in chess (`accent: true` in `kol-fxr/src/editor/mobile/screens/HomePhone.jsx`). View all promises more buttons and opens the old carousel (P31) instead.

**Fix:** All three buttons grey. View all under Start goes, since More in the bar at the foot already opens the rest of the apps.

### P40: Dev, and the name File

![[_assets/2026-12-29/72-fxr-phone-dev.png|260]]
*72*

![[_assets/2026-12-29/73-fxr-menu-dev.png|260]]
*73*

![[_assets/2026-12-29/74-fxr-menu-chromes.png|260]]
*74*

> I pressed 'dev' and got this view [picture 72] what is that? [picture 73]

> [picture 74] and 'File' is the editor file? its strange name no?

**Finding:** Dev is a page of sample cards for building fxr (`kol-fxr/src/pages/DevPage.jsx`). Its row only shows when fxr runs locally; visitors never get it. File is the Editor in the menu and the switcher, and in mobile's bar the same word opens the list of design files.

> dev, I dont know what this is, I think its some old screens from way back, dev can be an option, but if its not acitvly in use then just hide it? or at least clear it if its irrelevant views?

**Fix:** Call the first Editor and mobile's list Files. Chromes, the menu's word for the screens, becomes Screens. Dev leaves the menu and the search, on every screen size. Its old views go to `kol-fxr/_local/retired/`; one still in use stays at its address.

### P41: Labs on mobile, before a piece is chosen

![[_assets/2026-12-29/75-fxr-phone-labs.png|260]]
*75*

> [picture 75] this is when i press labs, it looks off no?

**Finding:** Choose a piece stands twice. Play, the loop length, undo and redo show with nothing to play, and Done with nothing chosen. The chevrons are heavier than the icons, Done ends 33 from the edge, and the lower third is empty.

**Fix:** One title, no transport and no Done until there is a piece, chevrons in the list's own weight, everything on the 16 margin.

### P44: Write on mobile, and a reader

![[_assets/2026-12-29/80-fxr-phone-write.png|260]]
*80*

> and write [picture 80] is very broken ey? like I could say whats wrong, but its just so much. its proabbaly better you look yourself. and do we have a reader? if I wanna read document not write?

**Finding:** Yes. It is the desk screen squeezed into one column (`kol-fxr/src/editor/pages/Write.jsx`).

- The page gets about a quarter of the screen, and the settings rail always stands under it.
- No name, no way back and no More: the top is the desk's font row, over a ruler.
- The account, Preview and Export stand in the middle of the screen.
- Fields are 44 and 24 high in one list, and values are small beside large labels.
- Paper and Ink are empty bars with no colour shown.
- Wrap sticks out of its row. It says 1 paragraphs and 1 lines.

No reader in fxr: Preview shows Markdown in place, and opens anything else as an exported file in a new tab. Folio has a reader, on the mobile layout since this release.

> write on mobile, just reference notes for ios?

**Reference:** Notes on iOS, his screenshots of 2026-12-29. Two more show his own note titles and stay out of the repo (`~/Downloads/25desmobile/notes`, 3358 and 3359): Recent Notes, opened from More in the same menu.

![[_assets/2026-12-29/86-notes-read.png|220]]
*86*

![[_assets/2026-12-29/87-notes-write.png|220]]
*87*

![[_assets/2026-12-29/88-notes-more.png|220]]
*88*

![[_assets/2026-12-29/89-notes-text-menu.png|220]]
*89*

![[_assets/2026-12-29/90-notes-format-row.png|220]]
*90*

![[_assets/2026-12-29/91-notes-draw.png|220]]
*91*

![[_assets/2026-12-29/92-notes-draw-tools.png|220]]
*92*

- **Reading (86):** the text has the whole screen. Back at the left; undo, share and More at the right; a short row of tools and New at the foot.
- **Writing (87):** a press on the text brings the keyboard, one row of tools over it, and a filled check at the top right that ends it. The page does not change.
- **More (88):** a menu under its button: three large actions, a line, then rows with an icon each, Delete last in red.
- **Text tools (90):** Aa turns the same row into bold, italic, underline, strike, highlight, link and lists. The lit one is filled.
- **On the text (89):** the phone's own menu, Paste and Select, nothing of ours.
- **Drawing (91, 92):** the drawing has a place of its own under the text, with its pens in a row at the foot.

> we dont have to copy it to the letter, its a reference, take it like you want, but I'd think having a edit and reader mode in a button might be a good idea?

> why cant we have markup available? is it hard to include?

**Drawing:** A button in the row of text tools adds a drawing at the cursor, a block of its own in the text. Pen, highlighter, eraser, a colour and undo, with a finger, a mouse or an Apple Pencil. It is saved in the document as a picture that can be opened and drawn on again. Text and Markdown documents get it, code files do not. The type lab's Pencil (`kol-fxr/src/typelab/letterTools.js`) already smooths a drawn line, and that is the start of it.

**Fix:** On mobile a document opens to be read, with the whole screen for the text. One button in the top bar switches between Read and Edit. One row of text tools stands over the keyboard. Document and Page open in the rail from More. The colours, corners and buttons are KOL's. On a desk, Preview opens the same reader.

## W3: Showcase

The Mobile page, and the file types with their previews.

### P45: The mobile layout in the showcase

> what about mobile? since thats a shared layout now right? does that have a home?

**Finding:** It has its docs page, and nothing in the showcase shows it.

**Fix:** A page named Mobile under Products, with the layout in a mobile frame and a tablet frame: Home, a list, an open file and the rail.

### P28: A markdown file in Media's preview

![[_assets/2026-12-29/60-media-markdown-preview.png|720]]
*60*

> what rich text set is used in media file previews? [picture 60]

> right agreed, we should note it with the other things i mentioned.

**Finding:** `KindPreview` (kol-component) draws it in `kol-prose` with its own converter, `utilities/markdownToHtml.js`. The converter leaves `[[links]]` raw, runs italics across half a paragraph and splits table cells at the `|` in a link.

**Fix:** Draw it with `MarkdownBody` in the `docs` style. `MarkdownBody` is in kol-framework, which itself reads kol-component, so the app hands it in or the part moves down first.

### P29: File types and their previews in the showcase

> in product on showcase, are the file types and their previews listed?

> ok what about can you view the overlay version?

> cool, just note what i said to the doc we had?

**Finding:** The showcase has no list of file types. Media's own overview, What is in the buckets, only previews types that are in the buckets. The overlay opens from `/components/media`, Quick Look over files, with a photo, a video and a sound, and no text file.

**Fix:** One list of every type `KindPreview` knows, each with a sample, opening in `MediaViewer`'s window. It takes the markdown style from P28.

## W4: Landing

Four landing pages in KOL, and B on fxr and Pulse.

### P10: Landing pages

![[_assets/2026-12-29/82-landing-a-pulse-edge.png|480]]
*82*

![[_assets/2026-12-29/83-landing-a-full-page.png|200]]
*83*

> yes it should like obstacle flow, be interactable? just the mouse? and we could have a rotation of different pieces, not just this one right?

> I like A, I'd maybe put a border top bc. here [picture 82] f.e. is hard to see the sections edge. I'd also just use inter, not mono , its easier to maintain I think

> I see you have [picture 83] full page? but I liked it better as a single view landing. 100 vw and 100 vh? everything above the fold?

> I also like C hero, maybe some cases would use that. so I'd give the landing 3 variants current, A and C, we could call the current B. or propper names.

**His pick, 2026-12-29:** A, as one screen with nothing under it, a line on top of the strip, and Inter. C and the current one stay as variants.

![[_assets/2026-12-29/84-landing-b-top-and-foot.png|480]]
*84*

> Terminal picture? I thought it would be the terminal demo?

> and now that I look at B, what I dont like is the strip, but I do like that it has a top part and a bottom part [picture 84] with f.e. the obsticle flow in the content container? its nice because there its a classic navheader and sign in on right, then message and text , and the footer below is classic, so I'd say 4 variants. they all have merit

> having FXR logomark next to text saying fxr doesnt make sense to me. I'd just use the logomark and nothing else. at least there.

> I just want the 4 variants and ill preview it myself and ask you to change it when we are done, since youll make the 4 variants right? just go for B for those two in the setup, add that to the plan.

**The plan:** The logomark stands alone, without the name beside it. `AppLanding` takes `variant`, four of them:

- `window` (A): the piece fills the screen, the words in one strip along the foot with a line on top.
- `stage` (B without the strips): the name and Sign in on top, the message and text under them, one piece in the middle, a footer.
- `sentence` (C): the title is the page, with the work set in it.
- `split` (D, the current one): words beside a picture, its screens under the hero.

The first three are one screen. fxr and Pulse are set up with `stage` (B). He looks at all four himself and asks for changes after. fxr's piece answers the mouse and a finger, and each visit opens on another piece, from Obstacle flow and five the agent picks. Pulse shows the kol-pulse program itself, running on the live feed and answering its keys. All other words are Inter.

### P31: fxr's old app carousel

![[_assets/2026-12-29/62-fxr-carousel.png|720]]
*62*

> [picture 62] this is old and outdated right? I found it from menu > landing? we probably forgot about it? just note it in the same doc

**Finding:** Yes. Its pictures (`kol-fxr/public/previews/apps/`) are from 2 December: the Home in them has the old rail and the Create button. It still has a card for the retired Tuner. It opens from the menu's Landing (`#/home/start`), and it is also what mobile opens on at the first visit.

**Fix:** Retire it with the landing page work (P10). Landing in the menu opens the new landing page, and the first visit on mobile opens it too.

## W5: Metric

### P26: Metric's row on mobile, and its name

![[_assets/2026-12-29/57-metric-phone-after.png|720]]
*57*

![[_assets/2026-12-29/58-metric-one-row.png|520]]
*58*

> are you joking? this is worse tho [picture 57] and the site is METRIC not METRICS? [...] why is this now in two lines and centered?

> [picture 57] in this one I would like one row again like this [picture 58] and I wonder if the buttons should be like chips row? so you get background? dont act just note it

**Finding:** Mobile writes out "0 CURRENT VISITORS" and uses larger buttons, so the row breaks in two. The name METRICS is in the mobile title, the desk title and the browser tab.

**View:** Yes to the chips: a fill shows where each button starts and ends, which the bare words do not.

**Fix:** The dot and the number alone at the left; Filter, the date and the menu as filled chips at the right, all on one row. The name becomes Metric in all three places.

### P27: The chart's menu on mobile

![[_assets/2026-12-29/59-metric-chart-menu.png|260]]
*59*

> [picture 59] the location of this visitor/combined settings is strange, dont have the solution but just noting it . dont act just note it

**Finding:** The three dots that hold Visitors and Combined float inside the chart, over its lines, with nothing to line up with.

**Fix:** The menu leaves the chart for the row with its title, at the right end.

## W6: Faults

Seven small ones, and Monitor's patch box.

### P24: The patch box in Monitor's docs

![[_assets/2026-12-29/55-monitor-docs-patch-box.png]]

> is this a card component?

> right, I agree, also cards have a background not just outline. slight fg wash for example or a solid surface? dont do it now, just note it

**Finding:** Monitor draws this box itself, in `kol-monitor/src/docs/PatchBlock.jsx`. Its outline shows and its fill does not stand out from the page.

**Fix:** Build it on KOL's `Card`, which has the `bg-ui-field` fill and no outline. `Card` puts its picture on top, so the picture at the left needs a place in it first.

### P39: What the last look over the apps found

Found by the agents and not by him, after the second release.

- `WindowSignIn` on mobile fills the whole height and is mostly empty. It should be as tall as its form.
- Rows in Monitor's Patch table and Library rails stand 8 right of their headings, and Home's Menu starts at 8, not 16.
- `LabeledControl`'s text row cuts the foot of its letters (Export, in Monitor's Settings).
- `MediaViewer variant="window"` still floats under 768.
- Record's mobile Dashboard: Projects sits tight under Sunday, and a lighter band shows below the wall.
- fxr's landing page still lists the retired Tuner (`kol-fxr/src/landing/words.js`).
- Monitor's `pnpm check` fails 1 of 15: it expects pictures in the Library, which opens as a list.

### P48: The walk

Every screen of fxr, Monitor, chess, Media, Metric, Record and Folio, by eye, 2026-12-29: 390 wide, 820 upright, 1180 on its side.

**Upright tablet:**

- Every list app squeezes the desktop in: Last modified, Created, Active in file and Size print over each other, and the New buttons run off the right edge (fxr, Monitor). The mobile layout ends it (P46).
- fxr's Write leaves a page 140 wide, Morph's timeline and Labs' transport are cut, and Type's and Deck's tool rows run under the right rail. The mobile layout, or the card that asks for the tablet on its side, ends it.
- Folio's front sets its text one word a line beside the shelf picture, and chess's Home cuts Review game, Next lesson and See insight into each other. Same end.

**Mobile:**

- fxr's Library, Media, Type, Deck, FX and Morfx only say they need a wider window. Library opens Files, and Media gets its mobile view. Type, Deck, FX and Morfx keep the message; on a tablet it says to turn it on its side.
- fxr's Files has its title at the very edge and a gap over it. It takes the large title every app has.
- fxr's Settings is a drawing of its own, with dark in lower case and a style named Default. It takes KOL's settings, as Monitor and Media.
- chess's Settings is its own too: Done where the others have a close, and no Style or Colours. Same.
- Large titles start at different heights from screen to screen in one app (chess Home and Games, Monitor Library and Search). One height, from the layout.
- chess's Play has a small title in the middle, where every other place has the large one at the left.
- Monitor's Search lists results as a two column table. It takes the rows of Library.
- Metric's Recap has the row P26 is about: words without a fill, in two lines. Same end.
- Record's Dashboard stands 28 from the edge under a title at 16.
- A table in a docs page is cut at the right edge with nothing that says it scrolls. The cut column fades.

**Tablet on its side:**

- fxr's Labs cuts the last tab, Animation, in its right rail.
- chess's Home sets the labels of its three small boards over each other.

## His look

After the build, 2026-12-29. Logged only, nothing is built from it until he says go.

### P49: The landing page in the showcase

> I dont think app-landing should be in showcase, we dont have other website cards there so why show this? its a component library and those cards are more internal?

**Finding:** `AppLanding` got a page at `/components/app-landing` in this round. No other website part has one.

### P50: An interface board in Labs (PARKED: the second round comes first)

![[_assets/2026-12-29/93-interface-board.png|720]]
*93*

> at some point we made a bunch of low res kind of ascii ansi terminal UIs animated and i think it merged into fxr at some point. do you remember that?

> found it it was called kol-lofi-ani

> my idea was that fxr gets a mode or a slot in morpx thats like low res ui builder? or maybe its just a type in labs? dunno, I just saw this the other day [picture 93] and remembered it, could be a cool feature?

> I see this more as a puzzle piece with precomposed assets? like bento grid or some sort of grid and you decide what is where? then if its responsive you can changethe ratio? but maybe im wrong and labs is a fine place for it. yeah labs is probably fine?

**Finding:** The old project is `~/dev/projects/kol-lofi-ani`: 50 animated pixel screens and their widgets in `src/synth`. Its other gallery, the generative pieces, is already in fxr's Labs; the pixel screens are not.

**Idea:** A type in Labs, working name Interface.

- One piece is the whole board: pick a grid, press a slot to choose its widget, drag to swap or resize, shuffle the rest.
- A new ratio lays the board out again.
- Widgets: radar, spectrum, gauge, waveform, level stack, map, tape reel and more, each with its own knobs.
- Look: pixels as in the old screens, or fine lines as in picture 93.
- The finished board opens in the Editor as one layer.

**Open:** Labs has no press and drag for slots today. Morph's list of steps is the nearest part.

### P51: The places bar stands too high on the phone

![[_assets/2026-12-29/94-chess-home-bar-high.png|320]]
*94*

> not sure if this was fixed or not but the rail is too high?

**Finding:** chess's Home on his iPhone. The bar (`PhoneNav`) ends about 75 above the foot of the screen. Not fixed by this release: the bar's distance from the foot is the same rule in kol-shell 0.188.0 and 0.189.0, `max(21px, safe area)`.

### P52: The page's title fades at its top on the phone

![[_assets/2026-12-29/95-chess-play-title-fade.png|320]]
*95*

> heres also a slight fade on the 'Play'?

**Finding:** chess's Play on his iPhone: the fade under the status bar reaches down over the title before anything is scrolled. Home in picture 94 has it too, on the top of "Home" and of the user button.

## Published

2026-12-29: kol-theme 0.313.0, kol-component 0.473.0, kol-framework 0.96.0, kol-shell 0.189.0, kol-dashboards 0.31.0, kol-folio 0.22.0, kol-terminal 0.10.0. fxr, Monitor, chess, Media, Metric and Record are on them.

- `MobileAnnouncementCard` still stands in the Figma library, logged for when Figma work starts (`figma/masters-owed.json`).
- Not tried: a real iPhone, iPad or Pencil, and fxr signed in.

## Closes when

| Point | True when | Done |
|---|---|---|
| P10 | `AppLanding` draws all four kinds; fxr and Pulse draw `stage` on one screen, with nothing to scroll and the logomark alone; the piece answers mouse and finger | Yes |
| P24 | Monitor's patch box in its docs is KOL's `Card`, with a fill you can see against the page in light and dark | Yes |
| P25 | On mobile the tool rail's fill differs from the page's in light and dark; Monitor's Home is the mobile Home, Start over Recents, as fxr's | Yes |
| P26 | At 390 Metric's count, Filter, date and menu stand on one row, each button with a fill; the app is named Metric on mobile, the desk and the browser tab | Yes |
| P27 | The chart's menu on mobile has a place he has agreed to, clear of the plot | Yes |
| P28 | A markdown file in Media's preview is drawn by `MarkdownBody` in the `docs` style: links, italics and tables read right, and no `kol-prose` | Yes |
| P29 | The showcase lists every file type with its preview, and each one opens in the overlay | Yes |
| P30 | fxr's Home rail has only the places he keeps, and Docs is one of its rows | Yes |
| P31 | fxr's menu has no Landing that opens the old carousel; the menu and the first visit on mobile open what replaces it | Yes |
| P32 | fxr's shortcut list shows only keys that do something on the screen and selection it is opened from, and every Show / hide is written one way | Yes |
| P33 | Minimize UI is called Dock / undock everywhere in fxr, and searching the shortcuts for dock or undock finds it in the Editor | Yes |
| P34 | fxr's too-narrow message is KOL's `Card` in the UI font, each button with one icon | Yes |
| P35 | A design opened on mobile in fxr stands on the mobile layout: `PhoneTopBar`, 16 margins, its pages in the rail, no comments button | Yes |
| P36 | On mobile fxr opens on Home with Start and Recents at the first visit too; Create is one plain button; the user button opens the shared sign-in | Yes |
| P37 | fxr's mobile Home lists the files as rows that fill the screen under Start; a strip with View all is a section an app asks for, not the default | Yes |
| P38 | No button under Start on fxr's mobile Home is blue without a reason he agrees to, and no link there opens the old carousel | Yes |
| P39 | Each fault listed under P39 is gone at 390 | Yes |
| P40 | The editor and the list of files have two names, each the same in the bar, the menu and the switcher; Dev is in no menu, and its old views are out | Yes |
| P41 | Labs on mobile with nothing chosen shows its title once and only controls that do something | Yes |
| P42 | More closes on a second press; the top bar's chevrons and filled button match the other controls | Yes |
| P43 | Export on mobile opens in the rail, with the extension inside the name field and only the settings mobile needs | Yes |
| P44 | Write on mobile is drawn for mobile, one button switches between Read and Edit, and a drawing can be added, saved and drawn on again | Yes |
| P45 | The showcase has a Mobile page under Products | Yes |
| P46 | The docs say mobile; a tablet gets the mobile layout upright and the desktop on its side | Yes |
| P47 | In fxr's Editor, Write, Type, FX and Deck, in Folio's writer and on chess's Analysis, a press on the name edits it and only the chevron opens the menu | Yes |
| P48 | Each line under P48 is gone, looked at in the same three sizes | Yes |
