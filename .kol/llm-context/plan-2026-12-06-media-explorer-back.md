# Plan — Media's explorer: Default back to production, Kolbox in the same box

**Raised:** 2026-12-06, his review of localhost:5219 against media.kolkrabbi.io. Points verbatim:
- P1 "[kolbox screenshot] this is not right, look at [default screenshot] this is not right either."
- P2 "this is what media is supposed to look like with default theme [media.kolkrabbi.io]"
- P3 "can you start by fixing default, then kolbox should have the same container [bordered listing box] and remove the horizontal divders"
**Status:** CLOSED 2026-12-07. W1, W2, W4 to W10 built and measured; W3 records done. Open elsewhere: the Default tool icons look uneven to him (a new plan).
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 (one component set; a theme is values only, no `variant="kolbox"` branch); Tailwind first; the reference is production (kol-website apps/media on kol-component 0.412.0), measured, not drawn by eye.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words, Default and Kolbox at 1440 and 390.

## The cause

plan-2026-12-06-media-window-fold W6 (6.3 to 6.6) folded the explorer into the Media window's one-story header for every theme: the mark in place of the title, the tools in the header, the breadcrumb under the listing, the bordered box gone, and 9.1 made Columns' preview inline. Production (0.412.0) has none of that, and it is what he wants for Default. Kolbox's two horizontal rules (`.kol-media-head`, `.kol-media-crumb-row` in `kol-components-organisms.css` 740 and 1480) and its 0px box edge (720) are the same work's kolbox values.

## W0 — One markup — TALK

### 0.1 — Does Kolbox keep the one-story header? (P3) — ✅ one layout, Kolbox by values (his "same layout and just change theme", 2026-12-06)
- §8 allows one markup per component, so Default and Kolbox cannot have different headers without a branch this law forbids.
- My pick: the explorer goes back to production's markup for both skins, and Kolbox differs by values only (ground, type, the box, no rules). Kolbox then loses the mark, the tools in its header and the crumb under the listing; the Media window (MediaPicker) keeps its own one-story header, untouched.
- The other way breaks §8 on purpose and is written into ARCHITECTURE if he rules it.

## W1 — Default is production (P2)

### 1.1 — The explorer's markup back to 0.412.0
- `MediaLibraryPages.jsx`: the header is title, bucket `Dropdown`, settings; the second row is the breadcrumb at the left, the filter and search well and the views well at the right (`ViewToggle`, divider between); the listing in its bordered rounded box; the count line under it.
- `previewPlacement` defaults back to `'dock'` (the docked preview column production draws); `apps/media/src/App.jsx` drops `mark`, so the title is the text "KOL-R2B2".
- Kept from today: the row sizes and the count line with commas, not middots (fold 6.1), and MediaViewer as the preview (6.2).
- Acceptance: at 1440, the header, the toolbar row, the box and the count line each sit within 2px of production's y and x (Playwright, both pages measured); 1 bordered listing box; 0 text nodes "·" in the count line; the title is text, 0 `svg` in `.kol-media-library-title`.

## W2 — Kolbox: Default's layout, Kolbox's values (P3, and his 2026-12-06 "kolbox is missing everything")

The cause: Kolbox's values in `kol-components-organisms.css` (636 to 770, 1478 to 1482) were written for the folded header W1 reverted. They pull the listing up 20px under the crumb row, rule the page edge to edge, take the box's edge to 0, and style tool wells by class names (`.kol-media-tools`, `.kol-media-views`) the restored markup no longer carries.

### 2.1 — The box, no rules
- Kolbox's `--kol-column-browser-edge-w` back to 1px in the `--kol-ui-line`; the rules on `.kol-media-head`, `.kol-media-foot` and `.kol-media-crumb-row` go, with the `-20px` / `-6px` margins on the listing (1482).
- Acceptance: with Kolbox on at 1440, 1 bordered listing box with a 1px edge; 0 borders wider than 0 on `.kol-media-head` and `.kol-media-foot`; the box's top is at least 12px under the crumb row's bottom; the box's x and width within 2px of Default's.

### 2.2 — The tool wells
- The two restored ViewToggles carry `kol-media-tools` and `kol-media-views` again, so Kolbox's well values reach them.
- Acceptance: with Kolbox on, both groups compute Kolbox's well fill (`--kol-ui-well`) and the pressed view cell `--kol-ui-well-pick`; Default's pixels unchanged (screenshot diff of the toolbar row 0).

### 2.3 — The title — ✅ built 2026-12-07
- Both skins draw the display title "KOL-R2B2" (his "why are you using [the mark] but not the normal this"); the mark and Kolbox's 13px document-role title values are gone.
- Acceptance: 0 `svg` in `.kol-media-library-title` on both skins; the title's font size equals Default's.

## W4 — The audio and video previews are production's tiles (his 2026-12-07 screenshots: the cover with its round play, then pause, "is how its always been"; the bar "both broken on dev")

The cause: media-one-build 2.1 made `MediaViewer variant="inline"` draw audio and video through `MediaPlayer` (`organisms/MediaViewer.jsx:174` and `:175`), the Quick Look window's player, squeezed into the preview column. Production drew KindPreview's tiles (`molecules/PlayTile.jsx`): `AudioTile`, the cover art square or the kind glyph without one, and `VideoTile`, the poster square or the first frame; each with the round `PlayDisc` over it.

### 4.1 — Inline audio and video back to the tiles — ✅ built 2026-12-07 (Kolbox measured: dobani.wav and casino.mp3 1 tile, 1 disc, 0 players, overflow 0, play then Pause; optic-reaction.mp4 the same)
- Lines 174 and 175 go, so inline audio and video fall through to KindPreview's `AudioTile` and `VideoTile`, as production. The Quick Look window keeps `MediaPlayer`.
- Acceptance: on Default and Kolbox, picking `01-strawberry-letter-23-berlin-demo.mp3` (cover art) and `dobani.wav` (none) and one video file draw 1 `.kol-media-tile` with 1 play disc and 0 `MediaPlayer` in the preview column; a press on the disc plays and shows pause; the preview column's scrollWidth equals its clientWidth (no cut-off time).

## W5 — The preview's star and tags parked (his 2026-12-07 "can we park this favorite star and tag in both, bc. this components is ugly and text too small")

### 5.1 — Out of the preview, both skins — ✅ built 2026-12-07 (0 stars, 0 tag fields on both skins)
- `detailsFor` (`organisms/MediaLibraryPages.jsx:1443`) stops drawing the favourite star and `TagEditor`; the editor's own block (`edit`) stays. Get Info keeps its tags. The data and the `canFavourite`/`canTag` seams stay, so nothing is lost.
- A line in AGENT-CONTEXT's Later list: the star and the tags field come back redrawn, at the facts' text size.
- Acceptance: on Default and Kolbox, a picked file's and a picked folder's preview hold 0 star buttons and 0 "Add a tag" fields; Get Info (⌘I) still shows Tags.

## W6 — The facts rows

Measured 2026-12-07 at 1440: Default's facts rows are 20 apart with no lines (production's); Kolbox's are 24 to 25 apart (16 line height, 4 padding each side, a 1px line between), `kol-components-molecules.css:3742`.

### 6.1 — Kolbox's rows tighter (his "kolbox needs tighter heigh gap?") — ✅ built 2026-12-07 (rows 20 to 21, Default 16 + 4 gap, 0 lines)
- Kolbox's facts row padding goes from 4 to 2 each side, so a row with its line is 21 apart, a pixel off Default's 20; the lines stay, as Kolbox's value.
- Acceptance: with Kolbox on, every facts row measures 20 to 21 tall; Default's rows unchanged (20 apart, 0 lines).

### 6.2 — Default's rows have no lines (his "default also has no dividers") — ✅ ruled 2026-12-07: Default stays production, no lines
- My pick: Default stays as production, no lines; the lines are Kolbox's value only. The other way, Default takes a `--kol-oq-08` line between rows too.

## W7 — Space is Quick Look, open and close (his 2026-12-07 "why does spacebar open settings? its quicklook shortcut", "spacebar should also close, but on folder it only opens")

### 7.1 — A clicked button does not take Space; Space closes a folder's look — ✅ built 2026-12-07
- `MediaLibraryPages.jsx`, the page's key handler: the button the mouse last pressed in the explorer (the gear, a view, a tool) does not take Space, Quick Look does; Tab hands buttons back to the keyboard. In the columns Space closes a folder's look (`infoFor`), skipping the press the columns opened it with.
- Acceptance: gear clicked, rail closed by Esc, Space opens Quick Look and 0 rails; Space again closes it; on an open folder Space opens its look and Space again closes it (Playwright, 1 then 0 `.kol-overlay-sheet`).

## W8 — The Media window on Default (his 2026-12-07: "in kolbox its great . but in default its broken")

Measured 2026-12-07 at 1440, Default, the window open by P: three type families in one window (rows `ui-sans-serif` 11, the breadcrumb Inter 10, the bucket split, the count line, Cancel and Use JetBrains Mono); the breadcrumb's inks inverted ("Media" the full ink, the current "R2 · kol-media" the 50% one); Use a plain dark cell, not the filled primary; the window square (radius 0); its rules a bright full-strength line; the pressed view cell a white block.

The cause: the window (MediaPicker, media-window-fold and media-kolbox) was built and checked against Kolbox only. Its parts read Kolbox's variables (`--kol-ui-*` type, `--kol-ui-line`, the Breadcrumb inks, the window radius), and Default sets none of them, so every part falls to whatever its bare fallback is.

### 8.1 — Default's values for the window — ✅ built 2026-12-07 (Default: 1 family, JetBrains Mono 12, across rows, crumbs, split, count, Cancel, Use; current crumb full ink, links 50%; lines and column lines oq-08; pressed cell the explorer's fg-ab-24; Kolbox window screenshot byte-identical before and after. Use stays Default's own primary tone, a dark cell: that is Default's primary, not a fallback)
- Default gets the window's values from Default's own explorer, nothing new: every text in the window the explorer's `kol-mono-12` and its inks; the breadcrumb as the explorer's (the page the full ink, the links `--kol-oq-48`); the rules and the column lines `--kol-oq-08`, as the explorer's box; the window's corners the Default overlay's radius; Use the Default primary button, Cancel the ghost; the views and tools the explorer's ViewToggle wells and pressed cell.
- Values only, in kol-theme, under no theme selector (Default is the unset case); Kolbox's values untouched.
- Acceptance: with Default on, the window holds 1 font family (JetBrains Mono) across rows, breadcrumb, split, count line and buttons; the breadcrumb's current crumb is brighter than its links; Use computes the primary button's fill; the window's border-radius is above 0; every rule and column line computes `--kol-oq-08`; the pressed view cell equals the explorer's pressed cell. With Kolbox on, a screenshot diff of the window against today's is 0.

## W9 — Default's Media window is the explorer in a window (his 2026-12-07: "this is still not correct", monitor.kolkrabbi.io's window: "this is how it looked before I liked this look")

The cause: W8 dressed the new window (`MediaPicker`, one header, the crumb under the listing) in Default's values, but the look he means is a different layout: production's window is `MediaLibrary variant="modal"` (`organisms/MediaLibrary.jsx:1066`, still in the tree), the explorer itself in a window: the display title, the bucket Dropdown, lock and settings; the crumb row with the filter and search well and the views well; the bordered box; the count line with the size slider; "Select a file" with Cancel and Use. Kolbox's window ("in kolbox its great") is `MediaPicker`. Two layouts for one job.

### 9.0 — Which window on which skin — ruled 2026-12-07: one component, `MediaPicker layout="compact"|"explorer"`; the app sets it from its skin
- §8 allows one markup per component, so one component cannot draw both windows by theme.
- My pick: both windows stay as they are, and the app opens the one that matches its skin (`MediaLibrary variant="modal"` on Default, `MediaPicker` on Kolbox), the same way it picks its own skin. The component never asks which theme it is in.
- W8's Default values stay; they are what `MediaPicker` draws on Default for any app that opens it there.

### 9.1 — The app opens production's window on Default — ✅ built 2026-12-07 (`MediaPicker layout="explorer"` draws MediaLibrary's picker card, `PickerBrowse`, now exported; Default matches monitor's window by screenshot; Kolbox window byte-identical)
- `apps/media/src/App.jsx`: P and the Media button open `MediaLibrary variant="modal"` when the skin is Default, `MediaPicker` when Kolbox.
- Acceptance: on Default, P opens a window with the display title, 1 bucket Dropdown, 1 crumb row with the filter well and the views well, 1 bordered listing box, the count line and Cancel and Use, each within 2px of monitor.kolkrabbi.io's at 1440 (both measured); on Kolbox, the window screenshot is byte-identical to today's.

## W10 — The explorer's tool wells are the window's ButtonGroup (his 2026-12-07 on Kolbox: "I want the same setup here", "the first should take the same component as is", the views "needs a bit of tuning … its not quite fitting", "the icons are a bit large in the container")

The cause: two components draw one thing. The window's views are `ButtonGroup layout="joined" variant="icons"` (three 6% cells, 1px seams, radius 5); the explorer's two wells are `ViewToggle variant="icon"` (one 6% well, 24px cells). The explorer's pressed view cell is a 24px dark square at radius 5 laid edge to edge in a well of the same radius, so its corners meet the well's instead of sitting inside it. Measured on Kolbox at 1440: icons 16 in 24 cells everywhere; the window's cells 25, 23, 23 wide.

### 10.0 — TALK
- Icon size: 14 in the 24 cell (5 a side), on every `ButtonGroup variant="icons"` under Kolbox, the window's included. My pick; Default keeps 16.
- The views' pressed cell: the group's sunken form (`kol-btn-group--icons-sunken`, already in KOL), inset 2 inside the well, radius 3 (the well's 5 less the inset), the page ground; the others the 6% well. My pick, against image 35's edge-to-edge cell.

### 10.1 — Filter, Search, Media take the window's group as is — ✅ built 2026-12-07 (Kolbox: 3 cells 24×24, 1px seams, radius 5, fill 6% as the window's)
- `MediaLibraryPages.jsx` tools: `ButtonGroup layout="joined" variant="icons"`, Filter's `pressed` kept, the 1px seams for the old dividers.
- Acceptance (Kolbox, 1440): 3 cells 24×24, seams 1px, radius 5, the cell fill equal to the window's group's (both measured).

### 10.2 — The views take the sunken group, tuned — ✅ built 2026-12-07 (Kolbox: pressed cell 2px inside on all sides, radius 3, well radius 5; the sunken cells are 20 square, not 24)
- `MediaLibraryPages.jsx` views: `ButtonGroup layout="joined" variant="icons"` sunken; Kolbox values: inset 2, pressed radius 3.
- Acceptance (Kolbox): the pressed cell's box sits 2px inside the well on all four sides; its radius 3; the well's radius 5.

### 10.3 — The cells even, the icons 14 — ✅ built 2026-12-07 (window cells 24, 24, 24; every glyph 14)
- The window's cells all one width (24); the icon 14 in every Kolbox icon group.
- Acceptance (Kolbox): every cell in both explorer groups and the window's 24 wide; every glyph 14.

### 10.5 — The page's bucket field is the window's bucket split — ✅ built 2026-12-07 (Kolbox: page split equals the window's in height, fill, radius, seam, type and chevron; Default: 192×26, clear 1px border, radius 4, label at 13, chevron at 167, 1 pixel differs from production's field; menu the same 4 rows; `BucketSplit` moved to molecules) (his "this should also use this component in the main view")
- `LibraryHeader`: `Dropdown` back to `BucketSplit` (the window's ButtonSplit, both halves open the bucket menu, with the page's "all" row first). This undoes W1's swap, which put production's Dropdown back for Default.
- Default draws the same split with Default's values: one box the size of today's field (192×32), its border, no seam between the halves, so it still reads as production's field. My pick, because one component means Default gets the split too.
- Acceptance (Kolbox): the page's split equals the window's in height, radius, fill, seam and glyph (each measured). Acceptance (Default): the box equals today's field's width, height, border and radius, and the menu lists the same rows.

### 10.4 — Default unchanged — ✅ built 2026-12-07 (page and window screenshots 0 pixels different outside the bucket field; Filter pressed fg-ab-24 radius 4)
- Default's values for the group reproduce today's Default wells (fill, pressed fg-ab-24, radius 4, icon 16).
- Acceptance: a screenshot of Default's explorer tool row (the two wells) before and after differs by 0 pixels; Default's window unchanged likewise. The bucket field is 10.5's.

## W3 — Records

### 3.1 — Plans and docs follow — ✅ done 2026-12-07 (media-window-fold 6.3 to 6.6 and media-kolbox 9.1 marked; inventory, theme and component CHANGELOGs; `kol-media-crumb-row` in docs: 0)
- media-window-fold 6.3 to 6.6 and media-kolbox 9.1 marked superseded for the explorer by this plan; the MediaLibrary catalog doc and the theme CHANGELOG say what changed.
- Acceptance: every doc that names the explorer's one-story header, mark or rules is updated (grep for `kol-media-crumb-row` and `6.5` in `docs/` returns only the history lines).
