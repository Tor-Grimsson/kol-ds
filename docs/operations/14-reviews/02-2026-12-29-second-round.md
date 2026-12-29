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
**Status:** Built and published, 2026-12-29, P49 to P81 too. Open: P50, vcap in P80 and P82 to P98, in `.kol/llm-context/plan-2026-12-29-vcap-and-interface-board.md`. P52 waits on a look at his phone.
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

**Outcome:** `AppLanding`'s page is out of the showcase. The part stays in kol-shell.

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

**Outcome:** The bar stands 21 above the foot whatever the phone's safe area is, and is round at both ends, as is its lit place.

### P52: The page's title fades at its top on the phone

![[_assets/2026-12-29/95-chess-play-title-fade.png|320]]
*95*

> heres also a slight fade on the 'Play'?

**Finding:** chess's Play on his iPhone: the fade under the status bar reaches down over the title before anything is scrolled. Home in picture 94 has it too, on the top of "Home" and of the user button.

**Outcome:** No KOL style draws the fade: the phone does, when an app's status bar is set to see-through. chess now has the setting the other apps have. Not checked on his iPhone; chess has to be added to the home screen again first.

### P53: The preview frame and its toolbar in the showcase

![[_assets/2026-12-29/96-preview-desktop.png|720]]
*96*

![[_assets/2026-12-29/97-preview-tablet.png|720]]
*97*

![[_assets/2026-12-29/98-preview-phone.png|720]]
*98*

![[_assets/2026-12-29/99-shadcn-desktop.png|720]]
*99*

![[_assets/2026-12-29/100-shadcn-tablet.png|720]]
*100*

![[_assets/2026-12-29/101-shadcn-phone.png|720]]
*101*

![[_assets/2026-12-29/102-shadcn-resize-handle.png|160]]
*102*

![[_assets/2026-12-29/103-shadcn-toolbar.png|720]]
*103*

> [picture 96] one thing about the breakpoint component, [picture 97] [picture 98] it didnt used to look like this. it was more like [picture 99] shadcn [picture 100] [picture 101] notice the left alignment, dotted background and the slider [picture 102] to resize. when did we loose that? I have also made this point before [picture 103] top part with the preview/code + title + 5 icon group for breakpoints open in new tab and refresh + the 'npx shadcn@latest add dashboard-01' snippet?

![[_assets/2026-12-29/104-shadcn-code.png|720]]
*104*

> [picture 104] the code part looks like this

**Finding:** The old showcase had it in `BlockViewer`: the frame at the left, the dotted ground, the handle to resize, the three widths, open alone, refresh, and Preview and Code. The new showcase got a frame of its own on 2026-12-17 (`apps/showcase/src/blocks/BlockPage.jsx`), centred on a plain fill, with none of that carried over. The old showcase left on 2026-12-28; the part is kept in `_local/retired/390-old-showcase/src/lib/BlockViewer.jsx`.

**Raised before:** 2026-12-25, for the toolbar. It was written as a draft, `.kol/llm-context/plan-2026-12-26-blocks-toolbar.md`, and never built. That draft has the toolbar only, not the left alignment, the dots or the handle.

**Wanted:**

- The frame stands at the left, on a dotted ground, with a handle at its right edge that resizes it.
- One row over it: Preview and Code, the title, one group of five icons (desktop, tablet, mobile, open in a new tab, refresh), and the install line to copy.
- Code takes the frame's place under the same row: the block's files as a folder tree at the left, the picked file at the right with its path, a copy button and line numbers.

**Outcome:** The preview has its own row of controls and a handle that changes its width, and Code opens as a tree of files.

### P54: Where Mobile stands in the showcase

> I dont think 'Mobile' belongs in product, its not really a product. its a shared layout helper? dunno maybe it goes to Frames? or a seperate group? Breakpoints?

**Finding:** Mobile is in the Products group of `apps/showcase/src/catalog.js`. Its page shows the Chassis on mobile and on an upright tablet, not an app.

**Decided:** It goes inside Chassis, under Frames (P55).

**Outcome:** Mobile left Products and stands with the frames.

### P55: Which frames there are, and what they are called

![[_assets/2026-12-29/105-site-layout.png|720]]
*105*

![[_assets/2026-12-29/106-shell-layout.png|720]]
*106*

![[_assets/2026-12-29/107-website-layout.png|720]]
*107*

> Im looking at App shell and app studio and I dont really see the difference, I mean I know that there is a difference, but Im not sure its big enough for seperate entries? or why we treat these as frames but chassis as a product, the way I see it its 2 layouts. chassis and app. admittedly app shell studio bla is a bad name, I'd call it soemthing like classic like we did with the default theme?

> then we have site layout which just looks like another version of the same? [picture 105]

> then we have shell layout, the fourth [picture 106] and is this just the old showcase?

> the fifth is website layout [picture 107] I dunno what this is showing us? I mean I do, but im just questioning the setup?

**Finding:**

- App shell, App hub and App studio are one frame in three steps: `AppHub` draws `AppShell` and adds the standard pages, `AppStudio` draws `AppHub` and adds Library, Create and the studio. App hub stands under Products, the other two under Frames.
- The Chassis is a frame as well. It stands under Products.
- Site layout is code of its own (`SiteLayout`, kol-framework): a rail of a site's pages, with the open page's headings at the right. kol-branding's brand app uses it.
- Shell layout is the frame the old showcase stood in, and the new showcase stands in it too (`apps/showcase/src/Shell.jsx`).
- Website layout is kolkrabbi.io's frame: the top bar, the full-screen menu and the footer. The preview opens on a hero, so the picture fills it and little of the frame shows. Only kol-website uses it.

**Added later the same day:**

![[_assets/2026-12-29/128-app-hub.png|720]]
*128*

> then here we have app hub [picture 128] which is probs the 5th showing the same thing?

> in any case app hub app shell app studio site shell shell layout ? get me? its very confusing no?

**Decided:** Frames has four entries. Chassis, with Mobile inside. Classic, with App shell, App hub and App studio on a switch. Site, with Site layout and Shell layout on a switch. Website. Products lists only apps.

**Outcome:** Products has three groups: Products, Tools and Frames. The old addresses open their new pages.

**Still open:** the names. App shell, App hub and App studio become one name, Classic, on the page and in the code. Agreed 2026-12-29, to be built later: `.kol/llm-context/plan-2026-12-29-everything-left.md`, W3.

### P56: A preview takes the page's scroll

> also all of these grab the scroll, can we not set it such that when ur scrolling it doesnt register the nested scroll unless you have focused on it for some time? like a timer? do you understand what i mean?

**Finding:** Each preview is a page in a frame, so it takes the wheel as soon as the pointer is over it. `apps/layouts/src/index.css` also sets `overscroll-behavior: none`, which can keep the scroll inside at the preview's end; not tried.

**Wanted:** A scroll that starts on the page goes on past the preview. The preview takes the scroll only after the pointer has rested on it for a moment. How long is not decided.

**Outcome:** A scroll begun on the page crosses a preview. The preview takes the scroll once the pointer has rested on it.

### P57: Schedule's design

![[_assets/2026-12-29/108-schedule.png|720]]
*108*

> /products/schedule is a mess, not the page, but the design I think it happened when we redrew it for kolbox, I need to find how it used to look. it was much better. [picture 108] you see? its missing all alignment and internal structure

![[_assets/2026-12-29/167-schedule-before.png|720]]
*167: the week before Schedule, in the classic theme*

**Finding:** The oldest kept code is `_local/retired/244-8-calendar/` (to 2026-12-16), and its pictures, all four views in both themes, are `_local/trash/_media/235-unused-components-old-pictures/calendar-*.png`. The week's columns are nearly the same code. What differs:

- Then it was one card, darker or lighter than the page. Now its fill is the page's own, so the card is gone and only the weekend's block shows.
- The columns' side padding went from 20 to 12.
- The bar, the day names and Running this week start at three different lefts.

**His answer:**

> yes I remember this float view, its closer for sure, but before that it was like this [Atlas's roadmap: Timeline, Month, Week] which im not saying is correct, but the current version and float both are missing some dividers. f.e. day [the old Day view] and everythign really should look at any calendar google or ical

**Wanted:** The structure of Apple's and Google's calendars, in KOL's look.

- Lines between the days in Week, and between days and weeks in Month.
- An hour grid with lines in Day and Week, an all-day row over it, and a line at the time it is now.
- Today marked on its number, and weekends a step off the ground.
- One rounded card, as in picture 167 and Atlas.

The reference pictures are in `_local/tmp/584-schedule-references/`, kept out of the repo because they show his own calendar and Atlas.

**Outcome:** Week and Day are an hour grid with an all-day row and a line at the time now. Month has a line between days and weeks. It is one rounded card.

### P58: Terminal's windows

![[_assets/2026-12-29/109-terminal-sizes.png|720]]
*109*

![[_assets/2026-12-29/110-terminal-whole-screen.png|720]]
*110*

![[_assets/2026-12-29/111-terminal-slide-in.png|720]]
*111*

![[_assets/2026-12-29/112-cli-slide-in.png|720]]
*112*

![[_assets/2026-12-29/113-terminal-floating.png|720]]
*113*

![[_assets/2026-12-29/114-kitty.png|720]]
*114*

> Terminal [picture 109] this is a bit weird, why dont we use the frame? why is it padded?

> [picture 110] can this 'help: commands theme: themes tetris: play Option+L: close Option+F: whole screen' not align to bottom? and the wordmark center?, it would look nicer.

> [picture 111] and the slide in has border, wouldnt it just need border left? since other things would be the edge? like here in cli.kolkrabbi.io which is apps/cli in website [picture 112] this is slide in.

> and floating [picture 113] has some dropshadow? and if its floating, couldnt we round the edges slightly? just looking at kitty, which is a shell [picture 114] has rounded edges? just a thought?

**Finding:**

- S, M and L: the showcase's own page puts padding round the window (`apps/showcase/src/blocks/layouts/terminal.jsx`), and the window has widths of its own.
- Slide-in: the showcase makes it from the floating window with classes, so it keeps that window's border on four sides.
- Floating: it has a shadow, the modal's (`--kol-modal-shadow`), and square corners.

**Wanted:** S, M and L fill the frame. The key hints stand at the foot and the wordmark in the middle. Slide-in has a line at its left only. Floating gets slightly round corners.

**Outcome:** The floating window has a corner of 12 and no padding round it. `slide-in` is a rail at the right edge, the screen's height.

### P59: Metric and Media show the classic theme

![[_assets/2026-12-29/115-metric-showcase.png|720]]
*115*

![[_assets/2026-12-29/116-metric-site.png|720]]
*116*

![[_assets/2026-12-29/118-media-showcase.png|720]]
*118*

> Metric has old look [picture 115] but it looks like this on website [picture 116] and we already talked about kolbox being the thing we are mainly showing on showcase, so not sure why we show classic?

> Media [picture 118] also shows classic version...

**Finding:** Media's app sets the theme itself from its own setting, and that setting starts on classic (`apps/media/src/lib/settings.js`, `skin: 'default'`). Metric's cause is not traced.

**Wanted:** Both open in Kolbox in the showcase.

**Outcome:** Both open in Kolbox.

### P60: File types goes into Media

![[_assets/2026-12-29/117-file-types.png|720]]
*117*

> File types also isnt a product, its part of media [picture 117] My idea was just to show this in Media, maybe below the main preview? or link to a components page?

> alot of the file types also just show how they look in quicklook, but not how they would look in the file explorer?

**Wanted:** File types leaves Products. Each type shows both looks: Quick Look and the file browser.

**Open:** Under Media's preview, or a component page that Media links to.

**Outcome:** File types is part of Media's page, with each file as a row and as its open preview.

### P61: The split button's hover

![[_assets/2026-12-29/119-media-split-button.png|320]]
*119*

![[_assets/2026-12-29/120-fxr-split-field.png|320]]
*120*

![[_assets/2026-12-29/121-fxr-split-field-hover.png|320]]
*121*

> and this [picture 119] component should have a differnt hover? f.e. fxr [picture 120] [picture 121] didnt we set some component like this? I dunno maybe it doesnt make sense for this kind of split button?

**Finding:** In fxr's split field the hover draws a line round the whole field. On the split button only the hovered half changes its fill.

**Decided:** It stays as it is. Its halves are two presses, the field's are two inputs.

**Outcome:** Left as it is.

### P62: fxr's layers, picked, and the group icon

![[_assets/2026-12-29/122-fxr-layers.png|320]]
*122*

![[_assets/2026-12-29/123-fxr-layers-picked.png|320]]
*123*

![[_assets/2026-12-29/124-layers-wanted.png|320]]
*124*

![[_assets/2026-12-29/125-group-icon-wanted.png|320]]
*125*

> btw way this is fxr layers [picture 122] [picture 123] but we want [picture 124] also we need a less demanding 'group' icon I like this better [picture 125]

**Finding:** In fxr the picked row is grey and its children blue. In the wanted picture the picked row is the stronger blue, its children the weaker, and the block is round at all four corners. A group's icon is `layers` (`kol-fxr/src/editor/ui/layerRows.js`).

**Wanted:** The look in [picture 124], and the dashed square in [picture 125] for a group.

**Outcome:** The picked layer and the layers in it are one block, round at the corners. A group's icon is a square in dashes.

### P63: Docs alone gets its own look back, with fxr on it

![[_assets/2026-12-29/126-docs-alone-preview.png|720]]
*126*

![[_assets/2026-12-29/127-docs-alone-open.png|720]]
*127*

> [picture 126] is this how we decided on docs alone? and why did we put fxr on docs in chassis, I guess I understand how you interpret that, but I didnt really want it because fxr was a use case of docs outside of chassis, now we have no use of docs in use outside of chassis. and to me [picture 127] this is miles away from how docs looked before, different color different everything, it almost just looks like chassis, which I didnt want? whats the point of having docs in chassis and standalone that both look the same, can we get back the docs as it was and put fxr back on that? I just wanted to align the 2 not ship the same version, if that makes sense?

**Finding:** fxr's move into the Chassis was the agent's view on P11 in the first review, not his words. How it looked is picture 33 of that review ([[01-2026-12-29-apps-and-showcase|first review]]): a top bar over the full width with the mark, sections and search, a rail with a filter, and a front page of cards. fxr's page is kept in `kol-fxr/_local/retired/140-docs-page-alone/`.

**Wanted:** Docs alone as it was, aligned with the Chassis docs but not the same, and fxr back on it.

**His answer:**

> docs yes I mean this, I just wanted to tune that look. maybe align it to showcase? maybe use inter.. I did at least not want the current standalone.

**Idea:** Start from picture 33 of the first review, set it in Inter, and take the showcase's own docs pages for its spacing and rails.

**Changes:** P11's ruling in the first review.

**Outcome:** Docs alone has fxr's old look, in Inter, as `DocsSite` in kol-shell. fxr's docs stand on it with every page they had.

### P64: The rail's resize handle

![[_assets/2026-12-29/129-rail-handle.png|320]]
*129*

> also while we are here [picture 129] this gsap edges thing is too me becoming slighly annoying. it is so extreme, I just want a slight handle showing at maximum in the center? isnt there some standard we can follow?

**Finding:** The grip is 72 high, follows the pointer along the edge, and turns near white on hover (`.kol-rail-grab`, `packages/theme/kol-animation.css`). The common pattern, shadcn's too, is a small grip fixed at the middle of the edge.

**Wanted:** A slight handle, in the middle, that does not follow the pointer.

**Outcome:** One grip on every rail: 4 by 24, fixed at the middle. It does not follow the pointer.

### P65: Folio's Dashboard and its Calendar

![[_assets/2026-12-29/130-folio-dashboard.png|720]]
*130*

![[_assets/2026-12-29/131-folio-calendar.png|720]]
*131*

![[_assets/2026-12-29/132-folio-wall-buttons.png|720]]
*132*

![[_assets/2026-12-29/133-folio-projects.png|720]]
*133*

> Folio [picture 130] dashbaord, here is this view. then you press calendar and get [picture 131] which is totally different then schedule? and uses the view very strangely? not very responsive. no rails in use, not that it needs to but just sayign its 'lacking'.

> this nav is also only showing on hover [picture 132] and unique ot this one view, others have this [picture 133] so buggy as hell.

**Finding:** The wall has buttons of its own at the foot, and the bar with tabs comes only on Projects and Calendar, so one page has two navigations. On the wall, the Done line and the last deploy also run into the week row under them.

**Wanted:** One navigation, always shown, the same on all three. Calendar and the Schedule product look the same.

**Outcome:** Dashboard has one navigation, and its Calendar draws the same `Schedule` as the showcase.

### P66: The brand book, and the two readers

![[_assets/2026-12-29/134-folio-brand-book.png|720]]
*134*

![[_assets/2026-12-29/135-brand-book-rail.png|320]]
*135*

![[_assets/2026-12-29/136-fxr-docs-rail.png|320]]
*136*

![[_assets/2026-12-29/137-docs-alone-rail.png|320]]
*137*

> the brand book is nice [picture 134] but again its not aligned, f.e. [picture 135] this is a different style then f.e. in docs [picture 136] or docs standalone [picture 137] - and if brand is just a book in reader mode, then 2 questions, 1. arent there two reader modes? ebook and article? how do you choose? and 2. why is brand treated like a feature in folio? Im not saying it shoudnt but Im just wondering if it has some different treatement?

**Finding:** There are two readers and nobody chooses: a text of two or more chapters opens as an ebook, one chapter as an article (`FolioDocument.jsx`). Brand is a book in the ebook reader. What it has of its own is drawn blocks, such as the colour ramps.

**Wanted:** The book's rail lines up with the docs rails.

**Open:** Whether the reader can be chosen, and whether Brand stays under Pages or becomes a shelf.

**Outcome:** One reader, with Ebook and Article as a switch in its top bar, kept for each book.

### P67: Where Folio's pages open from

![[_assets/2026-12-29/138-folio-menu.png|320]]
*138*

> in fxr you get to differnt 'chromes' from the menu [picture 138] but folio just has it below the files and saved files and folder.

**Finding:** Folio lists its pages in Home's rail, under the shelves. The menu has only Library, New document and Landing.

**His answer:**

> folio menu, no I think I wrote that before I realised half or more of these are just collections, or a sort of unique collection front? I guess I dont understand the point really, its just like a folder? like 'shelves' [picture 172] whats the difference between these and f.e. Studio as its presented in showcase, which is not like this [the real Folio's Studio shelf] but like this [picture 173] is it just showcase holding onto old versions?

![[_assets/2026-12-29/172-folio-shelves.png|320]]
*172*

![[_assets/2026-12-29/173-showcase-studio.png|720]]
*173*

**Finding:** Yes, the showcase holds an old version. In the real Folio (`kol-website/apps/record/src/pages.jsx`) Studio, Records and Prints are now books on shelves, the Tools tree is retired, and the only pages left are Dashboard, Resume and Brand. The showcase's sample still has all of them as pages (`apps/folio/src/fixture/pages.jsx`).

**Decided:** The pages stay in the rail, not the menu.

**Idea:** The showcase's Folio drops Studio, Prints, Records and Tools as pages and shows them as shelves, as the real one does. That also settles most of P68.

**Outcome:** The showcase's Folio has the real one's pages: Dashboard, Resume and Brand. Studio, Prints and Records are shelves.

### P68: Folio's pages do not line up with each other

![[_assets/2026-12-29/139-folio-studio.png|720]]
*139*

![[_assets/2026-12-29/140-folio-records.png|720]]
*140*

![[_assets/2026-12-29/141-folio-docs.png|720]]
*141*

![[_assets/2026-12-29/142-folio-docs-right.png|320]]
*142*

![[_assets/2026-12-29/143-docs-aligned.png|320]]
*143*

![[_assets/2026-12-29/144-collection-not-aligned.png|320]]
*144*

![[_assets/2026-12-29/145-folio-resume.png|720]]
*145*

> then this is studio [picture 139] and prints is the same? so this represents what? a collection? I guess record does as well? seems like a table [picture 140] but without being a table? tools is the same ? then you get docs [picture 141] which is docs in chassis, which is fine, though maybe the right rail should be less wide? [picture 142] just thinking out loud? but notice the alignement here [picture 143] which is correct, but in 'collection' [picture 144] its not the same? Resume has also the same misaligned layout, so it seems to be competing layouts [picture 145]

**Finding:** Studio, Prints, Records and Tools are sample pages of the showcase's Folio app (`apps/folio/src/fixture/pages.jsx`), standing in for pages an app adds. Their lists are KOL's `Table` in its list look. That page has a padding of its own, so its title starts further in than the path above it. Docs starts at the path's left.

**Wanted:** Every page starts at the path's left, as Docs does. A narrower right column in Docs is a thought, not decided.

**Outcome:** Every page starts at the path's left. On this page in Docs is 192 wide; it was 240.

### P69: Resume's Library shows pictures

![[_assets/2026-12-29/146-resume-library.png|720]]
*146*

![[_assets/2026-12-29/147-folio-shelf.png|720]]
*147*

> resume / library then has [picture 146] but a much better way to visualise is using images? because we are showign layout right? like this f.e. might be better [picture 147] ? and very available?

**Wanted:** Each resume layout as a card with a picture of its page, in the shelf's grid.

**Outcome:** Resume's Library is a row of cards, each with a picture of its page.

### P70: Resume's Applications

![[_assets/2026-12-29/148-resume-applications.png|720]]
*148*

![[_assets/2026-12-29/149-resume-application-open.png|720]]
*149*

> then applications [picture 148] doesnt say which of the library types it uses? and if I open one at random [picture 149] here we have just abandoned chassis? and started using top rails? strange no? also docs and resume use the same icon for some reason?

**Finding:** An open application has its controls in a bar over the page, not in a rail. Docs and Resume are both set to `book-open`.

**Wanted:** The list says which layout each application uses. An open one has its controls in a Chassis rail. Resume gets an icon of its own.

**Outcome:** Applications has a Layout column, and an open application has its controls in the right rail with no bar over the page. Resume's icon is a briefcase.

### P71: Print

![[_assets/2026-12-29/150-print-empty.png|720]]
*150*

![[_assets/2026-12-29/151-print-filled.png|720]]
*151*

![[_assets/2026-12-29/152-print-layouts.png|320]]
*152*

![[_assets/2026-12-29/153-print-view.png|720]]
*153*

> then we have this 'Print' [picture 150] but I have no idea what this is supposed to show? or do? ahh [picture 151] I wronte some 'ljkdfssjkl;' in the input andthis appeared so I guess its some sort of invoice or just a plain letter? [picture 152] but theres only one layout?

> [picture 153] but the view is wierd no? theres no zoom or grab or edit on the layout, theres an empty top rail. the left rail is much wider then chassis sets.

**Finding:** It sets a text on A4 in the studio's document style and saves it as PDF, DOCX or MD. The Print button on a document opens it with that text filled in; from the menu it opens empty. More layouts come from the app, and the sample passes none. The left column is 380 wide, not a Chassis rail (`packages/print/src/PrintStudio.jsx`).

**Wanted:** It opens with a sample text, stands in the Chassis with its rail's width, and the page can be zoomed and moved.

**Decided:** Three layouts: Document, Letter and Invoice, with kol-branding's boards as the reference. The writer gets a button that sends its text to a layout. Logo, font, margins and colour are options in the rail, and text and logo can be changed on the page itself.

**Outcome:** Print stands in the Chassis and opens with a sample text: Document, Letter and Invoice, with logo, side, font, margins and a colour, and text and logo edited on the page. The writer sends a text there.

### P72: Folio's Home stays light

![[_assets/2026-12-29/154-folio-home-dark.png|720]]
*154*

![[_assets/2026-12-29/155-folio-home-light.png|720]]
*155*

> then in home [picture 154] this is light which is fine, but if I change themes it remains light [picture 155]

**Finding:** The hero is set to light in the code (`data-theme="light"` in `FolioLibrary.jsx` and `LibraryFront.jsx`).

**His answer:**

> what it really was made for was a seperate home view, but we already have a home view and it starts below. its a nice hero home for a page that is presenting folio, but its not neccessarily something that belongs in folio

**Decided:** The hero leaves Home and is kept as an opt-in, off by default. Landing leaves the menu.

**Outcome:** The hero is off unless the app asks for it.

### P73: How much of Folio is KOL

![[_assets/2026-12-29/156-reference-desk.png|720]]
*156*

![[_assets/2026-12-29/157-all-documents.png|720]]
*157*

![[_assets/2026-12-29/158-fxr-home-rows.png|720]]
*158*

![[_assets/2026-12-29/159-chess-games.png|720]]
*159*

> [picture 156] is this DS component? Id wanna know how much is DS in folio, because it looks like a lot of inline? like this [picture 157] seems to reinvent this standard chassis rows [picture 158]

> chess uses the same [picture 159]

**Finding:** The Reference desk cards are drawn by hand in `FolioLibrary.jsx`. All documents is KOL's `Table` in its list look, not a copy, with its own columns and links. A full count of what is drawn by hand has not been made.

**Wanted:** That count, part by part, then the hand-drawn parts moved to KOL's.

**Outcome:** Counted: 27 parts drawn by hand, 7 moved to KOL, 20 stay with a reason. The list is [[../../documentation/04-compositions/35-drawn-by-hand|Drawn by hand]].

### P74: chess: the time class in Statistics

![[_assets/2026-12-29/160-chess-time-class.png|720]]
*160*

![[_assets/2026-12-29/161-chess-filter-row.png|320]]
*161*

> and while at chess [picture 160] what is going on here? this seems to be a bit buggy, one big 1400px wide dropdown? with overlay? looks wierd.. why is this not just a dropdown? or part of this [picture 161]

**Finding:** It is built that way: a button over the full width that opens an Overlay on desktop (`kol-chess/src/stats/StatsScope.jsx`). It is the mobile layout's control, carried over.

**Wanted:** On desktop, a plain dropdown in the row with Filter and All time.

**Outcome:** On desktop the time class is a menu in the filter row. Mobile is as it was.

### P75: The chevron in the docs tree

![[_assets/2026-12-29/162-chess-docs-chevrons.png|320]]
*162*

![[_assets/2026-12-29/163-fxr-layers-chevron.png|320]]
*163*

> [picture 162] and this chevron looks like super bright? why dont we set it the same as the layers [picture 163] in fxr editor?

**Wanted:** The tree's chevron takes the tone of the Layers chevron in fxr's Editor.

**Outcome:** The chevron has the tone of the one in fxr's Layers.

### P76: The tablet's rail, and the places bar

![[_assets/2026-12-29/164-tablet-rail.png|720]]
*164*

![[_assets/2026-12-29/165-places-bar.png|720]]
*165*

> [picture 164] why in tablet come this in from the side, but partly from top? I dont see why we need a special rule for tablet? AND Im not sure i was correct about the tools rail for the nav [picture 165] I like the old nav, I would just use this color schema rather, the other had too light background?

**Finding:** `PhoneRail` has a rule for frames 768 and wider: it stands at the right, 360 wide, under the top bar. The places bar took the tool rail's look by P2 in the first review.

**Wanted:** No tablet rule: the rail comes from the foot, as on mobile. The places bar goes back to its old rounded shape and keeps today's colours, confirmed by him.

**Changes:** P2's ruling in the first review.

**Outcome:** No rule is left for a tablet: a rail comes from the foot, the screen's width. fxr's Randomiser follows.

### P77: Home's sections as outlines

![[_assets/2026-12-29/166-chassis-sections.png|720]]
*166*

> [picture 166] also do we want these container sections as outlines? just wondering?

**Finding:** They are KOL's `CardSection`, used by the shared mobile and Chassis Home, so a change reaches every app with that Home.

**Decided:** No container where sections stack in one column, the outline where they stand side by side. chess stays as it is.

**Outcome:** Home's sections have nothing round them on a desk.

### P78: Charts leaves the header

![[_assets/2026-12-29/168-charts.png|720]]
*168*

> [picture 168] charts has same issue as terminal did, doesnt use the space very well. and chart just sounds like component group, why is it in the nav header? I say remove it from nav header? Id maybe rather mention it in product, below the breakpoint component?

**Finding:** Charts in the header holds one page, Chart, and the same page is already in Components under a Charts group (`apps/showcase/src/catalog.js`). The chart stands in a padded card inside a padded preview.

**Wanted:** Charts leaves the header and stays in Components. The preview uses its width. A product that draws charts, such as Metric, mentions them under its preview (P79).

**Outcome:** Charts left the header and is a group of components.

### P79: A product page says what it is made of

> and in general why are we not listing anything in the product pages? the code does yes, but for example what rich text something uses, or if its a markdown parser etc. dunno exactly what the rule would be but seems like we'd want to link to component pages or specific groups or sets? just thinking out loud.

**Finding:** A product page has the preview, Installation and Code. A few, such as Terminal, link to one component page ("Props and examples"). None lists its parts.

**Idea:** A section under the preview, Made with: the few parts that make the product what it is, each a link to its component page or group. Folio: the reader, the writer, the markdown parser, Table. Metric: Charts. Buttons and other small parts are left out.

**Open:** The rule for what gets listed.

**Outcome:** Each product and frame has Made with under its preview: the few parts that make it what it is, each a link.

### P80: CLI moves into Products, and a place for vcap

![[_assets/2026-12-29/169-cli.png|720]]
*169*

> this is also super lonely [picture 169] I might suggest putting cli in Product as a section? and then we also have vcap? where would that go? its a plugin for chrome it has a subdomain, it just hasnt been treated. vcap.kolkrabbi.io

**Finding:**

- CLI in the header holds two pages, Pulse and Database. Products has a Database too, the app, so in one list the two need different names.
- vcap (`~/dev/projects/kol-chrome-vcap`) records a browser tab. It is run by typing `vcap.start()` in the browser's console, and has a landing page in `web/`. It uses no KOL package.

**Wanted:** CLI leaves the header and becomes a section in Products.

**Idea:** Name the section Tools, with Pulse, Database and vcap, so vcap is not alone in a section of its own. vcap goes in once its landing page and options page are in KOL.

**Open:** The section's name, and the terminal Database's name.

**Outcome:** CLI is a group in Products, named Tools. vcap is not in this round; it has a plan of its own.

### P81: Theme and Type have no left rail

![[_assets/2026-12-29/170-theme.png|720]]
*170*

![[_assets/2026-12-29/171-type.png|720]]
*171*

> theme and type also just are fully missing a left rail. maybe I would put them in docs? or as their own group ? or at least treat better bc. this is just an endless list without an index [picture 170] and this [picture 171] also .

**Finding:** Each is one long page, so its rail has nothing to list and stands empty (`groups: {}` in `apps/showcase/src/catalog.js`). The only index is On This Page at the right. Icons is set up the same way.

**Idea:** Both go into Docs, as groups beside Guides, each split into pages from the sections it has now.

- Theme: Surfaces, Accent, Controls, Status, Set your own.
- Type: Fonts, Page roles, App roles.

With P78 and P80 the header is then Home, Docs, Components, Blocks, Products and Icons.

**Open:** Docs or a group of their own, and what Icons gets in its rail.

**Outcome:** Theme and Type are groups in Docs, each split into pages with a left rail.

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

### P82: Metric is cut off at the foot on the phone

![[_assets/2026-12-29/174-metric-home-clipped.png|320]]
*174*

![[_assets/2026-12-29/175-metric-settings-rail.png|320]]
*175*

> look at this, [picture 174] [picture 175] its metric, it clips the bottom.

**Finding:** On his iPhone the page and the Settings rail both end about 60 above the foot of the screen, and the title fades at its top. Media (picture 176) fades too. The two together are what a see-through status bar gives (P51, P52). Metric's page online already has the opaque setting, and an app on the home screen can keep the setting it was added with. Not proven: it takes his phone, with Metric removed from the home screen and added again.

### P83: How the Settings rail comes in on Metric

> and shouldnt the overlay settings rail or whatever we call it slide from bottom? the how it apears is a bit strange coming in from top?

**Finding:** Not looked into yet.

### P84: The head of Metric on mobile

![[_assets/2026-12-29/176-media-home.png|320]]
*176*

> besides that I find Metric very wide and intrusive, relative to media [picture 176] look at kol-r2b2 text. and why did dropdown get its own row in metric? I really didnt want to change much, I do like the dropdown and settings next to each other like in media, what happens when you put things in its own row like this is it just pushes the main content down.

**Finding:** Media's name is in the condensed display type, with the dropdown and Settings beside it on one row. Metric's is in wide Inter, with the dropdown on a row of its own under it. Picture 176 is the Media that is online. The Media in this round has its dropdown under the name as well, so it goes the way he does not want.

### P85: Metric's round buttons, and the three dots

![[_assets/2026-12-29/177-fxr-design-tab.png|320]]
*177*

> also why are the buttons fully round on filter and last 28 days? dont we have a style for this? like here [picture 177] and why is the '...' vertical here, but horizontal in media? I like consistency if that wasnt clear.

**Finding:** Metric's Filter, dates and menu are fully round. fxr's button has KOL's small corner. The dots stand upright in Metric and lie flat in Media.

### P86: A search in Metric

> I would rather use the big space you gave to dropdown to search, if you wanted to search a specific metric?

**Finding:** Metric has no search on mobile.

### P87: The mobile views in the showcase

> and in showcase, a more helpful views for mobile are these, the things we talk about like when media metric chassis etc load. the once you chose have merit sure, but these are the views we keep going back to. log that with the same remaining work, dont act

"These" are pictures 174 to 176: the first screen an app shows on a phone.

**Wanted:** The showcase's mobile previews show the first screen of Media, Metric, the Chassis and the other apps. The ones there now can stay.

### P88: Apple's Preview, as it opens on the phone

Picture: `_local/screenshots/1089-ios-preview-app-start.png`. It shows his own folders, so it is kept out of the docs.

> this also as a loading might be cool reference for something, add to remaining list dont act

**What it shows:** The name large at the top left with one line under it and an object at the right, two wide buttons, and the files in a rounded rail from the foot with its own bar and places.

### P89: The top and the foot of the screen differ from app to app

fxr: `_local/screenshots/1090-fxr-phone-home.png`.

![[_assets/2026-12-29/178-monitor-home-band.png|320]]
*178*

![[_assets/2026-12-29/179-monitor-menu-rail.png|320]]
*179*

> I keep seeing the slight inconsistencies, like why is this fxr clipping top? where others fade? this might be a view to reference preview screen.

> Monitor still has clipping bottom and still uses desktop view? whats happening with this? [picture 178] I think ive highlighted this now 3 times, what are we not communicating? why are we missing this? same here [picture 179] why are things so inconsistent? I thought the whole point of moving things to a 'mobile' layout would eliminate this kind of bullshit? obviously fxr and monitor are both on chassis, how can this happen?? lets fuckign figure this bullshit out ok?

**Finding, the top and the foot:**

- The Chassis does not own them. Each app has its own copy of the phone's settings (status bar, colour, screen fit) in its `index.html`, and they differ.
- fxr's bar at the top is a solid colour of its own, `#121215`, over a page of another grey. That is the hard edge.
- Monitor, Metric and Media fade at the top and end short at the foot. fxr's notes from 2026-11-03 name this pair as an iOS fault with a see-through status bar.
- Monitor and Metric online have the solid setting, and his phone still shows the fault. Either the phone keeps the setting from when the app was added, or that cause is wrong. Not known until one of them is removed and added again.

**Finding, why it was missed:** P23 was closed on 2026-12-29 as "no black band stands at the foot" from a browser window 390 wide. A browser on the Mac cannot show this fault. P52 was checked the same way.

### P90: Monitor's Home and Menu are not fxr's

**Finding:** Both are on the Chassis, but their Homes are three separate drawings. fxr draws a copy of its own (`kol-fxr/src/editor/mobile/screens/HomePhone.jsx`), KOL has `HomePhone` in kol-shell, and Monitor draws `CatalogHome`. Monitor's Menu puts the desktop's left rail, whole, in a rail from the foot: two searches, the app's own menu and Sign in.

**Idea:** One mobile Home and one Menu in KOL, used by every app, and the copies retired.

### P91: The user's picture is tiny on fxr's Home

> also user avatar is tiny?

**Finding:** It is `Avatar` at `xs`, the smallest size. KOL's own `HomePhone` has the same.

### P92: The menu's border, and two menus open

fxr: `_local/screenshots/1091-fxr-phone-row-menu.png`.

> and all of a sudden menu list has border here? [picture 1091] and shouldnt either menu open be mutually exclusive, or at least last one pressed gets higher z index?

**Finding:** The line is a light inner edge in Kolbox's menu shadow (`--kol-menu-shadow`), not a border. Two menus open at once is not looked into yet.

**Wanted:** Opening one menu closes the other.

### P93: Import on Monitor's Home

> and why do we need import if we have database on monitor? import was when there was no database?

**Finding:** Import loads a patch from a JSON file. It is also in Settings and in the Patch module.

**Idea:** It leaves Home and stays in Settings.

### P94: Monitor lags on the phone

> Monitor is also crazy lagging on mobile, not sure why.

**Finding:** Not measured yet.

### P95: Patches on mobile show a few controls, not the modules

> I also think for mobile monitor patches should maybe just show a limited set of controls? something like the labs does? we dont need to see the modules, just the output and something? just an idea.

**Idea:** The output large, with a rail of the patch's main controls from the foot, as Labs has. The modules are not drawn, which may help P94 too.

### P96: The rack's bar at the foot

![[_assets/2026-12-29/180-monitor-rack-foot.png|320]]
*180*

> [picture 180] and here we have the toolbar rail, but isnt this just bad translation ? shouldnt it be the mobile nav look?

**Finding:** The rack's tools stand in a square bar over the full width. The places stand in the floating `PhoneNav`.

**Wanted:** The rack's tools have the look of the places bar.

### P97: His answer to P89 to P96, and the causes

![[_assets/2026-12-29/181-monitor-home-re-added.png|320]]
*181*

![[_assets/2026-12-29/182-showcase-menu.png|320]]
*182*

> A SOLUTION is to figure out why its correct in abc and incorrect in xyz, figure out why the fuck you are writing the code different.

> chassis and mobile layout should supply the layout structure SO IT DOESNT HAVE TO FUKCING HAVE ITS OWN GODDAMN CUNTASSHOLE COPY!!!!

> Monitor is better after i removed and set it back, but it still doesnt fade the top [picture 181]

> why is it sometimes and not other times?! how many menus styles do we have?! Im just seeing this on showcase [picture 182] no fucking border

> I cant move around the rack with out choppy view. its laggy, cant put it in plainer terms. its not the output its the UI.

**Decided:** Import only in Settings. One menu open at a time. The rack's bar looks like the mobile nav. The word is mobile, never phone.

**Causes, read in the code. These replace the findings in P89, P90, P92 and P94 where they differ:**

- **The band at the foot:** proven. It is the see-through status bar, and Monitor lost the band when it was added again with the solid one.
- **The hard edge at the top:** every app's `index.html` and manifest say `#121215`, typed by hand, and no page has that colour. fxr also has a script that paints the bar in the page's colour (`src/editor/phone/phone.js`), but the picture shows it does not take on his iPhone. KOL has no fade of its own under the bar.
- **Why each app has its own:** KOL already writes the loader and the theme script into every app's page (`kol-framework/src/vite.js`), but nobody moved the status bar, the colours and the screen fit there.
- **Home:** fxr does not have a copy, that was wrong. It draws KOL's `HomePhone`, and Monitor draws KOL's `CatalogHome`. KOL itself has two mobile Homes, made at different times for different apps.
- **The menu's edge:** one style, the same rule on both pictures. The edge is a half pixel light line, which shows as a clear line on his iPhone and hardly at all on the Mac. `splitMenu` and `ColorInputRow` do draw a real border of their own.
- **Two menus:** `HomePhone` keeps Create and a file's menu apart, so both can be open.
- **The lag:** each move of a finger redraws the rack's frame and the dots, writes the position to storage, and measures the ends of every cable again. The position never needs any of it.

### P98: Media is the reference for the top

![[_assets/2026-12-29/183-media-top-reference.png|320]]
*183*

> media is the one app on home screen i can see that has one solid color from top to bottom and blur/fades the top [picture 183] so I would take that as the reference

**Wanted:** Every app on mobile: one colour from the top to the foot, and the content blurs and fades out under the status bar.

P89 to P98 were logged the same way: "log these points with the others, dont act".

P82 to P88 are logged only, on his word: "dont act just log it and we talk about it with the vcap and that remaining stuff". They stand in `.kol/llm-context/plan-2026-12-29-vcap-and-interface-board.md`.
