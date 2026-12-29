---
title: Apps and showcase review
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: His review of 2026-12-29, with pictures
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Reviews]]"
  - "[[02-2026-12-29-second-round|Second round]]"
  - "[[../../documentation/10-products/02-chassis/04-phone|Chassis on a phone]]"
  - "[[../../documentation/10-products/08-docs/01-overview|Docs overview]]"
---

# Apps and showcase review

**Raised:** 2026-12-29, by him. His words and pictures are under Points, unchanged. His list used 8 and 9 twice, so two are named P8b and P9b.
**Status:** P1 to P23 are built and every app is on the KOL release of 2026-12-29. P10 goes on in [[02-2026-12-29-second-round|Second round]] with everything he found while he looked, P24 on. P15 is a ticket in kol-foundry.
**Shape:** W › phase › list.

## Method

1. W1 to W4 run as one goal on the KOL side, and he looks once at the end. The later ones open one at a time.
2. Before a phase is built, its point is read here again, words and pictures.
3. One check round, at the end of the goal: one browser pass over every changed view, in Kolbox dark only, with the pictures taken in the same pass. Nothing is run per point, per phase or by an agent on its own. The repo's full validate runs once, before a publish, on his yes.
4. A point closes when the same view is pictured again beside his. Its row in the table is then ticked with the date.
5. Something new he says goes in as a point here first, in his words.
6. Work in another repo is fixed or ticketed from here, and the point stays open here until it is seen there.

## Order

| W | What | Points | Where | Waits on him |
|---|---|---|---|---|
| W1 | Broken now | P5, P20, P1a, P8, P18, P19 | fxr, KOL, Metric, Media | no |
| W2 | One phone system | P22, P23, P4, P21, P2, P3, P9, P8b | KOL, then Media, Metric, Record and fxr | P2 |
| W3 | Docs, two shapes | P1, P11 | KOL, then fxr, chess, Monitor, Record | no |
| W4 | Showcase: Products and previews | P14, P17, P16, P12, P13 | showcase, kol-terminal | no |
| W5 | Landing pages | P10 | KOL, then fxr and Pulse | picks a design |
| W6 | Tabs and screens that go | P9b, P6 | chess, fxr | P9b, P6 |
| W7 | Morfx | P7 | fxr | no |
| W8 | The type lab | P15 | kol-foundry | P15 |

## W1: Broken

### 1.1 KOL's own parts (P1a, P18, P19)

- The picture's border goes from `Figure.jsx`.
- The overlay's close button keeps its corner; the example gets a width and padding.
- `ModalHeader`'s avatar is 24; Nora becomes Nóra in the showcase.

### 1.2 fxr signed out (P5, P20)

- `kolbox.css` imports `kol-color-bases.css`.
- fxr moves to today's KOL packages, 1.1 among them. The work is done on top of what he has not pushed.

### 1.3 Metric and Media (P8, P20)

- Both move to today's KOL packages.
- The status bar setting changes in both; Metric keeps its title and site picker on a phone.

A phase is built and left; its points' lines under Closes when are read in the one check round. W5 to W8 get their phases here when they open.

## W2: Phone

### 2.1 The phone layout (P22)

- One layout in kol-shell holds the title, the tab bar, the margins, the safe areas and the one rail where menus and settings open. It is made of the parts that exist (`PhonePage`, `PhoneNav`, `PhoneRail`, `PhoneTopBar`).
- An app passes its places and its content. What stands inside a screen is the app's own.
- The Chassis wears it first. [[../../documentation/10-products/02-chassis/04-phone|Chassis on a phone]] says so, with its props.

### 2.2 The parts in it (P4, P2, P3)

- One rail chevron value, read by every rail part.
- `PhoneNav` takes the tool rail's look and keeps its names. TALK until he says yes to P2.
- Home takes a list of sections, on a phone and on a desk.

### 2.3 Media's KOL parts (P9, P8b)

- `MediaLibrary` and `ColumnBrowser` stand in the layout on a phone, after the iOS Files pictures.
- Settings open in the layout's rail on a phone and in the Chassis's window on a desk.

### 2.4 The apps (P22, P23, P21, P9, P8b, P3)

- After a KOL release: Media, Metric, Record and Monitor wear the layout. fxr's Labs and Morph take `PhoneTopBar`, and its Home passes its sections.

## W3: Docs

### 3.1 KOL's two shapes (P1, P11)

- `DocsArticle`: On this page has no line and no head, and the page's action is in the top bar.
- `ReaderPage` with `DocsRail` takes the same title size, text column and top bar.
- The Docs overview's rule on the right rail is rewritten.

### 3.2 The apps (P11)

- After a KOL release: fxr's docs move into the Chassis. chess, Monitor and Record take the new version.

## W4: Showcase

### 4.1 The preview (P14)

- The preview gets a bar over it for the switch. Each example with a switch of its own is read, then moved or left.

### 4.2 Products (P17, P16, P12)

- A Products tab with nine pages, each with the three widths and a link that opens it alone.
- The frames come over from `apps/layouts`. Schedule leaves Components.

### 4.3 The terminal (P13)

- Its block shows four versions through 4.1's bar. Escape ends what is running, then closes.

## Closes when

| Point | True when | Done |
|---|---|---|
| P1 | No line and no head on On this page in a Chassis app; the action is in the top bar | 2026-12-29 |
| P1a | A picture in a page has a border of 0 | 2026-12-29 |
| P2 | The bar's ground, corner and lit square equal the tool rail's; every place has its name | 2026-12-29 |
| P3 | fxr's phone Home shows Start over Recents, each with its link; an app with no sections is unchanged | 2026-12-29. What he found on it since: P36, P37, P38, second round |
| P4 | Every chevron in a rail measures the one value | 2026-12-29 |
| P5 | In a fresh private window: dark ground, a filled button that changes on hover, a solid sign-in window. System is still System after a reload | 2026-12-29 |
| P6 | `src/monitor` is out of fxr and a patch saved there opens in Monitor | 2026-12-29 |
| P7 | A letter under the field melts into one shape and its holes close; the letters far from it keep their form; the construction is drawn; watched beside his recording | 2026-12-29 |
| P8 | On his phone the top row is sharp; the title and site picker show at 390 | 2026-12-29 in the code. The row under the title is P26; his phone sees it after a push |
| P8b | Media's settings open in the Chassis's settings window at 1440 | 2026-12-29 |
| P9 | `tools/phone-check.js` counts 0 on Media's screens; one lit row; a ring on Tab only | 2026-12-29, counts 0 |
| P9b | Chess has one tab for the board; `/play` still opens a game | 2026-12-29 |
| P10 | fxr and Pulse draw the design he picked, from one part, with its page in the docs | Picked 2026-12-29. Goes on in the second round, W4 |
| P11 | fxr's docs open inside the Chassis; both shapes share title, column and top bar | 2026-12-29 |
| P12 | Docs is on the showcase in both shapes | 2026-12-29 |
| P13 | The block shows four versions; Escape closes an idle terminal | 2026-12-29 |
| P14 | No example draws its own switch inside the preview, but where the switch is the part | 2026-12-29 |
| P15 | He has a written finding: keep, merge or retire | His ruling 2026-12-29: keep it, on KOL parts. Ticket `TypeLabOnKolParts` in kol-foundry |
| P16 | The Chassis and the frames open on the showcase | 2026-12-29 |
| P17 | Products lists nine, each with three widths and a page of its own | 2026-12-29 |
| P18 | The close button is in the top right corner, inside the overlay, and the text has 24 around it | 2026-12-29 |
| P19 | Two letters have at least 3 of space on each side in the disc; no "Nora" in the showcase's examples | 2026-12-29 |
| P20 | In fxr and Media the password is dots with the eye beside it | 2026-12-29 |
| P21 | fxr's phone screens draw KOL's `PhoneTopBar`; the chevron is 12, grey and on the title's line; `PhoneTop` is out of fxr | 2026-12-29 |
| P22 | The Chassis, Media, Metric and Record draw one phone layout from KOL; `tools/phone-check.js` counts 0 on a screen of each; no app sets its own phone margin or safe area | 2026-12-29, counts 0. Folio too |
| P23 | Monitor's Home at 390 has a large title, one list with name over date, and no table; the top row is sharp and no black band stands at the foot | 2026-12-29, but its Home is the wrong one: P25, second round. The band is still there on his phone: P89, second round |

New pictures stand beside his in `_local/trash/573-review-check/sheets/1032` to `1042`, each marked Before and After.

## Points

### P1: On this page, in the Chassis

> on this page in chassis presents a bit weird in chassis, and the general right rail, I was thinking that when docs is used in chassis it doesnt get the right rail for 'on this page' but rather its more like showcase right rail [picture 1] where its just there without a divider, mainly bc. it looks a bit weird f.e. [picture 2]

**View:** Yes. Four links do not fill a rail. In `DocsArticle` On this page loses its line and its head, and the page's action goes to the right of the top bar.
**Changes a rule:** "The right rail runs the window's height" in the [[../../documentation/10-products/08-docs/01-overview|Docs overview]].

![[_assets/2026-12-29/01-showcase-on-this-page.png|720]]
*1*

![[_assets/2026-12-29/02-monitor-docs-right-rail.png|720]]
*2*

### P1a: The border round a picture

> this is extra I just noticed, theres a weird border around the image embed [picture 3] shouldnt be there.

**Cause:** `packages/component/src/atoms/Figure.jsx` draws a border on every picture, in the reader's light line colour (`--kol-reader-rule`, `#d4d6cc`), so it is near white on a dark page.
**Fix:** the border goes.

![[_assets/2026-12-29/03-monitor-docs-picture-border.png|260]]
*3*

### P2: The phone's tab bar and the tool rail

> in chassis on mobile we have this mobile tab navigation [picture 4] which has a look, but we already have the toolsrail [picture 5] which seems to me to solve the same issue? would we not want to use that instead? this is just an idea, im glad to hear suggestions.

**View:** One look, two parts. The tab bar says where you are and needs its names; the tool rail says what you are holding. `PhoneNav` takes the tool rail's ground, corner, line and lit square, and keeps the names. **His ruling.**

![[_assets/2026-12-29/04-fxr-phone-places-bar.jpg|260]]
*4*

![[_assets/2026-12-29/05-tool-rail.png|720]]
*5*

### P3: Home on a phone

> in chassis on mobile home [picture 6] we have a list of recent, this is a kind of boring view, it has little call to action, I was wondering if there should rather be something like we did at chess, where Home was [picture 7] on desktop and [picture 8] on mobile. Im just wondering if we add a section above recent for example that has a CTA similar to chess? for example in fxr it could be 'go to randomiser' 'open labs' 'open files' (which would be recent or saved or something) each section could have a 'view all' button like chess? This would live in chassis and be opt in per repo based on what they want to show? what do you think?

**View:** Yes. Chess already draws its Home from KOL parts (`PhonePage`, `PhoneSection`, `PhoneStrip`), so the Chassis gets one Home that takes a list of sections. A repo that passes none keeps today's list. For fxr: Start (Randomiser, Labs, New file), then Recents as a strip with View all.

![[_assets/2026-12-29/06-fxr-phone-home.jpg|260]]
*6*

![[_assets/2026-12-29/07-chess-home-desk.png|720]]
*7*

![[_assets/2026-12-29/08-chess-home-phone.png|260]]
*8*

### P4: The chevron's size in the rails

> in chassis the chevron needs a smaller size for the main home siderail [picture 9] its probably at 12px, but there it needs to be much smaller, something like here in figma [picture 10] we already have it set in the editor [picture 11] but only by the 'layers' but not in groups or anywhere else in the rails.

**Cause:** no single size. `NavGroup` has 12 written in it, `NavRow` and `Collapsible` read `--kol-app-chev-sm` (12), and others write their own 10, 12, 14 or 16.
**Fix:** one rail chevron value, measured from the Figma layers head, read by every rail part.

![[_assets/2026-12-29/09-home-rail-chevron.png|260]]
*9*

![[_assets/2026-12-29/10-figma-layers-chevron.png|260]]
*10*

![[_assets/2026-12-29/11-editor-layers-chevron.png|260]]
*11*

### P5: fxr signed out

> for some reason fxr shows light mode when i open incogneto window [picture 12] and the button seems to be without states in 'try the demo' - but a more glaring bug is when i press sign in [picture 13] which is either a z index issue or background issue? heres a close up [picture 14]

**Cause, one for all three:** the signed-out page loads `kol-fxr/src/editor/kolbox.css`, which leaves out `kol-color-bases.css`, the file that holds the greys and the blue. Every colour is empty, so the page has no ground, the button no fill and the window no background. The page is set to dark the whole time. Signed in, the editor's own sheet brings the file, which hides it. Read from the source, not yet tried in a browser.
**Fix:** one import line in fxr.
**Theme, his question 2026-12-29:** fxr starts dark for everyone, and light or System is only by choice in settings. System does not survive a reload: `applyTheme('system')` in kol-framework clears the saved word, and fxr's `index.html` looks for the word `system`, so the page starts dark again. Fixed with this point.
**Picture 14** has his address and password covered here.

![[_assets/2026-12-29/12-fxr-landing-light.png|720]]
*12*

![[_assets/2026-12-29/13-fxr-sign-in.png|720]]
*13*

![[_assets/2026-12-29/14-fxr-sign-in-close.png|720]]
*14*

### P6: Monitor inside fxr

> now that monitor has been upgraded I wonder if monitor should just leave fxr? seems uneccessary to maintain it in both places. what do you think?

**View:** Yes, it leaves. fxr's is a copy made 2026-11-28 (112 files in `src/monitor`), and about ten files outside it reach in. First: patches saved in fxr are fxr library files, so they need a way to open in Monitor before the screen goes. **His ruling.**

### P7: Morfx

> in fxr the new morfx needs work, we might as well deal with it from here it built this [picture 15] but the reference was [picture 16] showing much more construction and had a sort of union smoothing fx I cant remember what its called, lava balls or something its sometimes called.

**The name:** metaballs; the operation is a smooth union.
**The gap:** ours only sets each letter's font axes (weight, width), then stretches, slants and pulls it. In the reference the outline itself bends: near the field's centre a letter swells, its parts melt together and its holes close, while letters far away stay thin. Neighbours mostly keep a gap. It also draws its construction: nested boxes with percent handles, and a curve with points. That is a new engine.
**Reference:** his recording of 2026-12-21, a small copy: [[_assets/2026-12-29/morfx-reference.mp4|morfx-reference.mp4]]. The original is in `~/Screenshots`.

![[_assets/2026-12-29/morfx-reference-frame.png|520]]

![[_assets/2026-12-29/15-morfx-built.png|720]]
*15*

![[_assets/2026-12-29/16-morfx-reference.png|720]]
*16*

### P8: Metric's top edge on a phone

> Ill just list the rest even if its not all DS, Metric mobile [picture 17] Fades off the top, Im not sure but I see it also in browser [picture 18] which snaps to this [picture 19] at higher breakpoints.

**Two things.** The fade: Metric and Media let the page run under the phone's status bar (`black-translucent`), and the phone blurs what is there. fxr left that setting on 2026-11-03 for another fault. Likely, to be proved on his phone.
The snap: on a narrow screen the title, the site picker and the chart's tabs are dropped, then all return at once.
**Fix:** the status bar setting in both apps; the title and the picker stay on a phone.

![[_assets/2026-12-29/17-metric-phone-fade.png|260]]
*17*

![[_assets/2026-12-29/18-metric-browser-narrow.png|260]]
*18*

![[_assets/2026-12-29/19-metric-browser-wider.png|260]]
*19*

### P9: Media on a phone

> media has also some mobile issues [picture 20] this is from browser, this from mobile [picture 21] and when i open stuff [picture 22] too many things are highlighted. we should have references from files ios, if you dont have those screenshots i can send them again.  But mainly its inconsistent with how we treat mobile in f.e. chassis. the search f.e. is not the same size as the dropdown and settings, and the settings icon is super small in a huge container. this goes into just how we handle mobile in general. Another issue in media is alignement [picture 23] and chevrons size and color, it just looks like we dont have a system. [picture 24] [picture 25] these are 2 dropdown menus, are they the same? do we have a set for how mobile uses menus? text size and that? then [picture 26] we have set this in DS to have a certain hover state which is not in use here and we keep showing focus rings even though they should strictly show when you press tab [picture 27] and here we have set a icon container in another container [picture 28] then you have settings by the search [picture 29] and in settings [picture 30] which is just a very strange settings view for mobile.

**View:** there is a system, the eight rules in [[../../documentation/10-products/02-chassis/04-phone|Chassis on a phone]], and Media is not on it. It gets the phone parts whole instead of twelve patches.
**The menus:** the rule is one, rows 44 high. The two in the pictures do not match each other, so at least one breaks it.
**To count when it is built:** one height for search, picker and settings; one left edge; one chevron size and grey; one lit row; no box in a box; a ring on Tab only; settings as a phone page.
**Also:** the bucket names hold a middot, which his own rule bars.
**References:** five iOS Files pictures, sent again 2026-12-29 and kept in the [[../../documentation/10-products/03-media/02-references|Media references]]. In them an open folder is shown by its chevron alone; no row is lit.

![[_assets/2026-12-29/20-media-browser-narrow.png|260]]
*20*

![[_assets/2026-12-29/21-media-phone.png|260]]
*21*

![[_assets/2026-12-29/22-media-phone-open-folder.png|260]]
*22*

![[_assets/2026-12-29/23-media-alignment.png|260]]
*23*

![[_assets/2026-12-29/24-media-menu-view.png|260]]
*24*

![[_assets/2026-12-29/25-media-menu-buckets.png|260]]
*25*

![[_assets/2026-12-29/26-media-button-hover.png|260]]
*26*

![[_assets/2026-12-29/27-media-focus-ring.png|260]]
*27*

![[_assets/2026-12-29/28-media-settings-icon-box.png|260]]
*28*

![[_assets/2026-12-29/29-media-more-by-search.png|260]]
*29*

![[_assets/2026-12-29/30-media-settings-phone.png|260]]
*30*

### P8b: Media's settings on a desk

> media also shows settings wrong in desktop [picture 31]

**View:** the Chassis's settings window replaces the tall rail over a blurred page. Same part, both widths, so it is built with P9.

![[_assets/2026-12-29/31-media-settings-desk.png|720]]
*31*

### P9b: Play and Board in chess

> in chess play and board are pretty much the same view, Im wondering if we need both tabs?

**View:** One tab, Board. Both already draw the same part (`ChessDeskSet`), and New game starts play on it. `/play` keeps working as an address. The phone's bar gets a free place. **His ruling.**

### P10: Landing pages

> then we have a landing page for pulse that needs tlc, and I dont really like the landing for fxr when signed out either. we should probably have protocol for landing pages like these?

**View:** Yes. The part exists (`AppLanding` in kol-shell, fxr uses it); what is missing is the design. One page is designed, he picks, `AppLanding` is redrawn to it, then fxr and Pulse take it. The protocol is a page in the docs. **His ruling on the design.**

He picked on 2026-12-29. His words, the pictures and the plan are in [[02-2026-12-29-second-round|Second round]], W4.

### P11: Docs, by itself and in the Chassis

> docs without chassis needs tlc like currently fxr opens docs in a seperate docs layout [picture 33] - while chess has docs in the chassis [picture 34] - and folio has it slightly different, at least in record [picture 35] - what im saying is that there are rooms for improvement and alignment. Docs by it self needs to be treated, docs in chassis needs to be treated.

**View:** two shapes, no third. An app's docs sit in the Chassis (`DocsArticle`), so fxr's move in. Docs by itself (`ReaderPage` with `DocsRail`) is for a site that is only docs. Record's page is Folio's book reader, not Docs; it takes the same title size, text column and top bar.

![[_assets/2026-12-29/33-fxr-docs.png|720]]
*33*

![[_assets/2026-12-29/34-chess-docs.png|720]]
*34*

![[_assets/2026-12-29/35-record-reader.png|720]]
*35*

### P12: Docs in the showcase

> and Docs is missing from showcase, shouldnt it have a home in f.e. blocks?

**View:** Yes, in the new Products section (P17), in both shapes.

### P13: The terminal in Blocks

> Terminal in blocks uses breakpoints preview but doesnt really use it [picture 36] [picture 37] [picture 38] and for some reason its only showing one version, but we have other views right? f.e. in CLI [picture 39] this is the terminal with S M L sizes, then we have a slide in version. in Components the popover opens [picture 40] this  version (esc also should always close popovers, it doesnt here) - the home screen section is fine [picture 41]

**Cause:** the block shows only the floating window, which has a fixed width, so the breakpoints have nothing to change.
**Fix:** the block shows every version, picked over the preview: floating, slide-in, whole screen, and the S, M, L window.
**Escape:** the terminal keeps it for itself on purpose. It will first end what is running, and close when nothing is.

![[_assets/2026-12-29/36-terminal-block-desktop.png|720]]
*36*

![[_assets/2026-12-29/37-terminal-block-tablet.png|720]]
*37*

![[_assets/2026-12-29/38-terminal-block-phone.png|720]]
*38*

![[_assets/2026-12-29/39-cli-pulse-window.png|720]]
*39*

![[_assets/2026-12-29/40-terminal-component-window.png|720]]
*40*

![[_assets/2026-12-29/41-terminal-home-screen.png|720]]
*41*

### P14: The preview and its switch

> this is a general showcase point [picture 42] the preview doesnt use the preview often time correctly, the dropdown is controling what the preview shows, but its inside the preview? why not make the preview fully use the preview window and have the dropdown outside of it? this is in almost all of terminal view and in charts and others. and if you want to view other variants, thats where you'd set it, right? f.e. the new button group we did yesterday based on chess.com [picture 43] I cant find it on the showcase.
>
> Having a dropdown for different previews isnt a fix for all, but its an option?

**View:** Yes. The preview gets a bar over it for the switch, and the part fills the window. Up to 20 examples draw a switch of their own today; each is read, since in some the switch is the part being shown.
**The button group:** it is there, on ToggleGroup's page under Segmented. ButtonGroup's page gets a line that points to it.

![[_assets/2026-12-29/42-terminal-themes-dropdown.png|720]]
*42*

![[_assets/2026-12-29/43-chesscom-button-group.jpg|720]]
*43*

### P15: The foundry's type lab

> kol foundry typelabs is way outdated, and probably breaking, we need to go in there and assess how we fix it. either do it from here or ticket.

**Found:** `kol-foundry/tg-tools/kol-typelab` is on kol-component 0.378 and kol-theme 0.225; today's are 0.470 and 0.310. Not started or tested yet.
**View:** a ticket to kol-foundry, assess first. fxr has a type lab of its own, so the first question is what this one does that fxr's does not. **His ruling.**

### P16: The Chassis in the showcase, and what came from apps

> should chassis be on blocks in showcase? [picture 44] we have 3 sidebars database and terminal. and where did we put in showcase some things from the apps/* that we consolidated? I remember it was at some point in the plan, but i dont see it on showcase

**Answer:** they did not go to the showcase. They went to `apps/layouts`, which runs only on his machine (`pnpm layouts`): the frames, and the markdown, search, growth and catalog pages.
**View:** the Chassis goes in Products (P17), and the frames come over with it.

![[_assets/2026-12-29/44-showcase-blocks.png|720]]
*44*

### P17: A home for the products

> schedule on components/schedule showcase is very strange, should it not be part of folio anyway? I dont see folio on the showcase. thats the main thing im missing, a place for the products, folio, chassis, old layout with the siderail we called it appshub or something? that f.e. brand still uses? media, metric, docs, database, terminal. these things are kind of packaged products almost, shouldnt we have a space for these on the showcase where we can show the breakpoints in the breakpoint preview, and allow to open in seperate view, workbox schedule then would be part of folio (chassis) and by itself, like docs is by itself and part of chassis.
>
> I have more things about showcase, but it doesnt have to be adressed now.

**View:** Yes, a new tab, Products: Chassis, Folio, App hub (that is its name, `AppHub`), Docs, Media, Metric, Database, Terminal, Schedule. Each has the breakpoint preview and a link that opens it alone. Blocks keeps the three sidebars. Schedule leaves Components.

### P18: The fullscreen overlay

> [picture 45] this is also broken

**Cause:** two. The close button falls out of its corner, as `.kol-btn-icon` sets `position: relative` later in `kol-components-atoms.css` than `.kol-overlay-close` sets `absolute`. The example gives its box no width or padding, so it is as wide as its one line of text.
**Fix:** the close button's rule wins; the example gets a width and padding.

![[_assets/2026-12-29/45-fullscreen-overlay.png|520]]
*45*

### P19: The avatar in a window's head

> and this avatar is a bit small for the two letters [picture 46] its also Nóra not Nora

**Cause:** `ModalHeader` draws the avatar at 20, the smallest size.
**Fix:** 24 there. Nora becomes Nóra in the eight showcase files that have it.

![[_assets/2026-12-29/46-modal-header-avatar.png|520]]
*46*

### P20: The sign-in window on the landing page

> and we have this login [picture 47] but are we using something else on the landing pages sign in?

> re picture 14, yes I sent that also on purpose because dear lord, dont we have it accounted for in the login wiht the eye icon?

**Answer:** it is the same part, `WindowSignIn`, in an older version. fxr and Media are on kol-shell 0.181.0, where a password field had no type and showed what was typed. 0.182.0 fixed it, with the eye. The missing colours are P5.
**Fix:** fxr and Media move to today's packages.

![[_assets/2026-12-29/47-login-example.png|520]]
*47*

### P21: The title at the top of fxr's phone screen

> there are things in fxr I havent pushed, so maybe im redundant, but I also wanted to share this again [picture 48] this top part [picture 49] is strange, its like a broken version of this [picture 50] from chassis?

**Cause:** fxr draws its own copy, `PhoneTop` in `src/editor/phone/PhoneParts.jsx`, used by Labs and Morph. Its chevron is large, white and centred on both lines. KOL's `PhoneTopBar` came from it and was fixed in kol-shell 0.182.0: the chevron is 12, grey and beside the title. His folder has the old copy too, so what he has not pushed does not cover it.
**Fix:** Labs and Morph use KOL's `PhoneTopBar`, and fxr's copy is retired.

![[_assets/2026-12-29/48-fxr-phone-labs.png|260]]
*48*

![[_assets/2026-12-29/49-fxr-phone-title.png|260]]
*49*

![[_assets/2026-12-29/50-chassis-title.png|260]]
*50*

### P22: One phone layout

> what about mobile, do we have a shared layout for mobile? because if we did then we'd only need to maintain it from here right? with a set of rules and components that chassis uses, metric, media and others? Im not saying in needs to be strict but it could save us some alignement? or am i just complicating things by saying that?

**Found:** the rules and the parts exist, the layout does not. chess is built on the parts, fxr mixes them with copies of its own, Monitor uses a couple, and Media, Metric and Record use none.
**View:** one layout in KOL, strict about the frame and loose about what is inside. It is built first in W2, since P9 and P8's missing title are mostly solved by it.

### P23: Monitor on a phone

> [picture 51] just noticed monitor for some reason has no mobile view? its on chassis, but ignores mobile parts? not to interupt the plan just sharing this as relevant

**Cause:** Monitor passes its places to `PhoneNav`, and that is all it has for a phone. `CatalogHome`, the Chassis's own Home, has no phone form: under 768 it draws the desk's table in a narrow column. Any app that uses it gets the same.
**Fix:** `CatalogHome` draws the phone's list by itself under 768, so Monitor gets it with the package. Then Monitor wears the layout (P22).

![[_assets/2026-12-29/51-monitor-phone.png|260]]
*51*
