# Plan — The library's Media page gets a structure

**Raised:** 2026-12-06, his review of the Media page after media-one-build was reported done (it was not: see that plan's Status) (`n48kE2bJtrFjl7wxst30xH`, page `3221:24459`) at 7 %. Points verbatim:
- P1 "page is a mess :/ lame ... what am i even looking at, theres no structure??"
- P6 "literally one mobile view or 2 !? what the fuck???" (the page has two phone screens: `media — 14 · phone · /` and `media-hub — 04 · phone · / · Browse`, both 390×844)
- P5 "this is not what we did in the code!!!" (his picture: the one-build Media window screen)
- P4 "what happened to the split button having the correct menu type linked ? as in same component so it coudnt be messed up?" (his picture: the one-build bucket menu)
- P3 "but you dont even use ink roles? … or anything , this is just straight up wack?" (his picture: the one-build explorer's tools, the preview's PlaybackBar and the facts, all in plain white or a raw grey)
- P2 "what is this? … ? you are presenting this as represeting anything?" (his pictures: the old `media kolbox 01, explorer` with rows "audio audio audio" and crumbs "Workspace / Analytics / Overview"; the one-build explorer's grey preview with "0:42 | 3"; the bucket menu as a mono ✓ list)

**Status:** STOPPED 2026-12-06 on his call. Built, none accepted: sections Explorer 3277:9425, Media window 3277:9606, Viewer 3277:9625, Media hub 3277:9680; screens e01 ×4, e02/e03/e04 desktop ×2, e05 Kolbox desktop 3338:87070 (its live capture was scrolled 9px, header cut: recapture unscrolled). Kolbox screens' PageShell ground now `surface/secondary` as the code. e02 to e05 have no phone screens on purpose (phone picks open Quick Look; no rows, grid or filter on phone). Screens are built by `_local/tmp/175-media-page/build/` (RUNBOOK.md): the explorer body is loose frames and text inside the MediaLibrary slot, a law 2 departure to redo from masters. Open: e05 Default, e06 to e10, w01, v01 to v03, h01, h02, phones, 1.2 trash, script node 3285:39545 to remove.
**Shape:** W › phase › list.
**Laws carried:** KOL Figma laws 2, 13, 14, 18, 20, 22, 23, 24; PAGE-SETUP (`~/.claude/skills/kol-figma/PAGE-SETUP.md`) for sections, doc frames, util Header and Footer, `doc` colours.
**How a phase closes:** measurable acceptance line first, the KOL Figma audit 0 errors, then each screen's live picture and Figma render side by side in `_local/screenshots/`, looked at by the main agent before anything is reported. An agent's own report is never the evidence (media-one-build was closed on it, 2026-12-06).

## What is there today (his picture, 2026-12-06)
- Five sections pasted one after another and never laid out: `media` (14 Default screens, 3 columns, the phone screen and the viewer squeezed in), `media-kolbox` (his old 3 Kolbox screens, from loose parts), `media-kolbox (one build)` (today's 3 Kolbox screens, its label on top of the section above it), `media-fixture` (a placeholder, its label cut to "media-f…" and sitting on `media`), `media-hub` (4 screens).
- No doc frames: no screen says which view or state it is beyond its layer name; no util Header or Footer.
- The same view appears up to three times (Default, old Kolbox, one-build Kolbox) in three places, with nothing saying which is current.
- The 14 Default screens predate today's code (no `Slot` bars, no bucket split, no r2b2 mark, no crumb row under the listing).

## W1 — One structure

### 1.1 — Sections by view, Default beside Kolbox (P1)
- Cause: each build pasted a new section beside the last; the page was never laid out by what it documents.
- Sections, left to right, one per view of the app, states as captured live 2026-12-06 in `_local/tmp/175-media-page/live/` (picture and element data per state, skin and size): `Explorer` (e01 columns at the root, e02 video picked with preview, e03 rows, e04 grid, e05 filters, e06 search, e07 settings Rail, e08 shortcuts Rail, e09 what is in the bucket (K), e10 bucket menu), `Media window` (w01), `Viewer` (v01 Quick Look video, v02 Quick Look image, v03 Get info), `Media hub` (h01 Browse, h02 settings, h03 settings Tags; apps/layouts `/app/media`). Inside each, one doc frame per state (util Header naming the route and state, the screen, util Footer), Default and Kolbox side by side in the frame as the comparison, desktop then phone (1.3; PAGE-SETUP's comparison departure, named).
- Acceptance: 0 sections overlapping or spilling (audit); sections 200 apart from 0,0; every screen inside a doc frame with a util Header and Footer; each state shows one Default and one Kolbox screen per size (1.3).

### 1.2 — What is superseded goes to `_trash`
- The old Default screens of states the live app no longer has (07 trash rail, 10 /library, 11 /picker, 12 /picker/b, 13 /viewer: the old fixture's routes; R2 has no trash, read in apps/media 2026-12-06) go with them.
- His old `media-kolbox` section (loose parts, and since media-one-build's master edits showing sample content) and `media-fixture` (a placeholder) move to `_trash`, named, not deleted.
- Acceptance: 0 sections on the page outside 1.1's list; both are found in `_trash`.

### 1.3 — Every state on a phone too (P6)
- Cause: the screens were pasted from desktop walks; the phone was drawn once per section as a token, though the code has a phone layout for every view (`useMediaQuery` phone branches: MediaPicker's single listing with its 22dvh preview and no size control, the explorer's elided crumb line on top and its count, Quick Look full width, the settings Rail from the bottom).
- Each doc frame of 1.1 holds four screens: desktop Default, desktop Kolbox, phone Default, phone Kolbox; the phone at 390×844, fixed and clipped, from `apps/media` at that width in the same state.
- States the phone does not have get no phone screen, named in the frame's header: e04 grid and e05 filters (the phone header has no Filter or view buttons, read 2026-12-06).
- Acceptance: every state on the page has 4 screens (2 at 1440×900, 2 at 390×844), or 2 where the phone lacks it; each phone screen passes 2.2's checks against the live page at 390 wide.

## W2 — The Default screens match today's code

### 2.1 — Redraw the Default screens from today's masters
- Cause: the 14 Default screens were drawn before today's fold, so they show the old window and explorer.
- Each Default screen is rebuilt from the same masters as its Kolbox twin (the one-build screens), with the Default mode, from the live app at 1440×900.
- Acceptance: each Default screen's instance names equal its Kolbox twin's (0 differences per pair); every window screen holds `Slot` bars; audit 0 errors.

### 2.2 — Each screen is copied from the live page and checked against it (P2, P3, P5)
- Cause, one for all three: the screens were assembled from masters and never compared with the live page at the same state. So they kept the masters' sample content (OptionRow "audio", Breadcrumb "Workspace / Analytics / Overview", PlaybackBar "0:42" and "3:24", a mono ✓ menu), raw or default fills instead of ink roles, and default sizes; "box for box" checked positions only. media-one-build's master edits also reset his old screens' overrides.
- Method per screen: open `apps/media` at the same state in the same skin, picture it at 1440×900, and read every element's text, box, font size and weight, computed colour and the variable it comes from. Set each Figma layer to that text, bind it to that variable, size it to that box. Then the live picture and the Figma render go side by side.
- What the Media window screen must show, as the code does (P5, read 2026-12-06 in `apps/media`): crumbs at 10px meta, 12 apart; the listing well starts on the header's line and the column lines meet both bars; the preview is the video's first frame with the compact floating bar (40 tall, 8 in, 4 between its parts, times 00:00 and 00:07, volume and rate); the facts read "Kind  Video" (capitalised) and "Size  831.6 KB"; the selected row and the facts in their roles.
- Acceptance: per screen, the visible strings equal the live page's (0 differences); 0 sample strings on the page (grep "Workspace", "Analytics", "0:42", "3:24"); 0 unbound fills or strokes on text and vectors; each binding equals the code's variable for that element (a script, 0 differences); each text layer's size and weight equal the live element's; the live and Figma pictures side by side in `_local/screenshots/` for every state, 0 differences he can point at.

### 2.3 — The split's menu lives inside the split (P4)
- Read 2026-12-06 in screen `3264:9312`: the header holds a `ButtonSplit` instance with no menu; the menu is a separate `PopoverPanel` › `MenuList` › `MenuRow` placed loose on the screen at 1070,83 by hand. Nothing links the two, so either can change without the other.
- Cause: the open state was drawn as two parts side by side instead of as the split's own state.
- `ButtonSplit`'s `menuOpen=true` variant holds its menu in a slot: the library's Menu (PopoverPanel with MenuList and MenuRow, the code's `Menu` and `MenuList`), anchored under the chevron where the code's popover places it. Every open split on every page is that variant, with only the rows' content set.
- Acceptance: 0 `PopoverPanel` or `MenuList` instances at a screen's top level on the Media page; the `ButtonSplit menuOpen=true` master contains 1 Menu instance in a slot; a change to the MenuRow master shows in every open split (checked by one test edit, undone); the menu's place equals the live popover's offset from the split (0 px off).

## W3 — Close

### 3.1 — The page read beside the Template
- The page pictured at the Template page's zoom; phase log entry; AGENT-CONTEXT points to the page.
- Acceptance: audit 0 errors on `3221:24459`; the picture in `_local/screenshots/`.
