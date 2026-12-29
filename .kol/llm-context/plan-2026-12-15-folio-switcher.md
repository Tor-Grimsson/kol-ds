# Plan — Folio gets the switcher, and Home's search field is put right

**Raised:** 2026-12-15, on his walk of the Folio demo. Points verbatim: P1 *"seems we are missing the railswitcher? which should hold the different features, like resume dashboard etc. ? why isnt that utilised? is that ommited from chassis?"* P2 *"ok /p do it"*, to: the switcher on every Folio screen except Home, holding Dashboard, Resume, Studio, Prints, Records and Tools, with the demo, the Chassis page and record's example updated. P3 *"this search has different corner ratio and very big search icon. even in fxr different but still not right? look at figma small search aligns same as items below"* (pictures `_local/trash/_media/257-folio-switcher/15.png` Folio, `16.png` fxr, `17.png` Figma).
**Status:** DONE 2026-12-15. Built, checked in one round with its two sister plans, and published: kol-theme 0.288.0, kol-search 0.5.0, kol-markdown 0.2.2, kol-component 0.450.0, kol-shell 0.168.0, kol-workshop 0.59.0, kol-folio 0.10.0. Left: his look.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §12 (fxr is the origin), §10 (Folio draws the frame, the host brings its pages), §11 (gates once, last). KOL parts only. Tailwind first. No comments in code. Never delete.
**How a phase closes:** its acceptance line, read by Playwright on `apps/folio`. The gates run once, in W4, before anything is published.

Where it stands, 2026-12-15:
- kol-folio 0.9.0 draws Home's sidebar on every screen, so a page like Dashboard opens beside the whole library list. The Chassis page says "Not needed" for Folio's switcher; that was my call, not his.
- fxr's rule: the switcher stands left of every screen but Home (`kol-fxr/docs/documentation/01-frame/01-app-strip-and-addresses.md:53`, `KolboxView.jsx`). chess does the same with its screens (`apps/chess/src/screens/Frame.jsx`).
- **Corrected here:** I said the pages would leave Home's sidebar. Home has no switcher, so nothing on Home would lead to them. chess's Home lists its screens in its rail for that reason, so Folio's does too: the rows stay on Home, the switcher carries them everywhere else.

## W1 — The switcher in `packages/folio`

### 1.1 — The switcher on every screen but Home (P1) — ✅ built 2026-12-15
- `RailSwitcher`, once, in Folio's own frame: on host pages, Resume, Print, a document and the writer. Not on `/` (All books, a shelf, Starred, Continue reading), nor on `/landing`.
- Top to bottom: the mark, which opens Folio's main menu; Home; the host's pages in the order given; Folio's own places the host did not name (Print); Settings at the foot.
- A shelf in `pages` (Brand) is not on it. A shelf is a place on Home, so pressing it would leave the screen and the switcher at once.
- A page with no element of its own (Studio, Tools) opens its first child, as its row does today. The tile of the open page is lit; on a document and in the writer none is.
- No new prop: `pages` already carries the icon, the label and the address. A page without an icon gets `file`.
- **Acceptance:** 0 switchers on `/` and on `/?shelf=brand`; exactly 1 on `/dashboard`, `/resume`, `/studio/about`, `/prints`, `/records/award`, `/tools/media/browse`, `/print`, `/prints/01-overview` and `/new`; its tiles read Home, Dashboard, Resume, Studio, Prints, Records, Tools, Print, Settings; the lit tile matches the address.

### 1.2 — A page's left rail holds that page only (P1) — ✅ built 2026-12-15
- Beside the switcher the library list goes. A page with children gets a docked left rail with its name on top and its children under it, two levels: About and Clients for Studio, Source and Library for Resume.
- A page with no children (Dashboard, Print) has no left rail; the page takes the width.
- The breadcrumb stays.
- **Acceptance:** `/studio/about` shows one left rail with two rows, About lit; `/dashboard` shows none; no library row (All books, a shelf) is drawn on any page.

### 1.3 — The reader and the writer — ✅ built 2026-12-15
- Their left rails stay: the chapters, and the shelf. The Folio title, its mark and its menu leave the top of both, because the switcher has the mark, as in fxr; light and dark moves into the main menu.
- The reader's rail starts with the book, the writer's with the file.
- Added 2026-12-15, his words: *"in the writer we are missing all the menu options? werent they supposed to be in the home button?"* The writer's File, Edit, Insert, Format, View, Tools and Help go in the mark's menu, as fxr's; the file name's menu keeps File. ✅ built, not yet checked in a browser.
- Search is ⌘K and a row in the main menu, as in fxr. Home keeps its search field.
- **Acceptance:** on a document and in the writer there is one mark, the switcher's; the main menu holds Home, New document, Search, Shortcuts, light or dark, and Settings, and each works.

### 1.4 — Home, the key and the phone — ✅ built 2026-12-15
- Home is unchanged, Pages group included.
- `\` hides and shows the switcher, as in fxr and chess, and is listed in Shortcuts.
- Under 768 the switcher is not drawn and the screens keep the stacked sidebar they have today. A bottom bar is not part of this plan.
- **Acceptance:** Home's rows are the same before and after; `\` takes the count from 1 to 0 and back, and types a character in the writer; at 390 wide, 0 switchers, and every page is reachable from every page.

## W2 — Home's search field (P3)

### 2.1 — The field matches Figma and lines up with the rows — ✅ built 2026-12-15
- One field, `.kol-search-field`, drawn by `HomeRail` and `SearchPopover`, so Folio, fxr and chess are fixed together.

| | Figma | Folio now | fxr now | After |
|---|---|---|---|---|
| Height | 32 | 24 | 32 | 32 |
| Glyph as drawn | 12 | 18 | 18 | 13, the size of the rows' own |
| Middle of the glyph, from the rail's edge | 24, as the rows | 28 | 28 | 24, as the rows |
| Where the text starts | 42, the rows 44 | 50, the rows 44 | 50, the rows 44 | 44, as the rows |

- **Height:** medium became 24 on 2026-12-13 and the control shell's own height (`kol-components-atoms.css:17`) beats a field that asks for another (`--kol-input-h`). The shell reads the field's ask first; this field asks for 32.
- **Corner:** it stays 8. On a 24 field an 8 corner looks like a pill, on 32 it is Figma's.
- **Glyph:** 24 was set by hand on this field (`kol-components-organisms.css:1135`). It takes the rows' 18 box, 7 in, 11 before the text, as `NavRow`.
- The same height fault makes the shortcuts window's field 24 where it asks for 32, so this closes 1.1 of `plan-2026-12-15-showcase-noticed.md` too.
- fxr is on an older kol-theme and gets this with its next update; a ticket to kol-fxr names the version.
- **Acceptance:** in Home's rail, Folio and chess, the field is 32 high with an 8 corner; its glyph's middle and its text's left edge are within 0.5 of the first row's; the shortcuts window's field is 32; every other medium field still measures 24.

## W3 — The demo and the papers

### 3.1 — The demo — ✅ built 2026-12-15
- `apps/folio` needs no change to `pages.jsx` unless a tile lacks an icon.
- **Acceptance:** the 14-hop walk of 2026-12-15, now through the switcher: 1 page load, Back returns every hop, 0 page errors.

### 3.2 — The Chassis page — ✅ built 2026-12-15
- `29-chassis.md`: Folio's switcher reads "On it", record's "Comes with Folio"; new pictures of a Folio page and its reader. The switcher's row says a host app's pages go on it.
- Its § Switcher states still says "on every screen, Home included" and lists tiles fxr dropped. It is put right from fxr's page above.
- **Acceptance:** no line on the page puts a switcher on Home.

### 3.3 — Record's example — README and changelogs ✅ 2026-12-15; the notes to kol-website and kol-fxr go out with the publish
- `pages` does not change, so record can start on 0.9.0 and get the switcher with the bump. The closed ticket `lobby-history/done/FolioHostPages.md` and the note kol-website holds name the new version and say what the switcher shows.
- The kol-folio README and changelog say the same.
- **Acceptance:** both name the published version.

## W4 — Check, publish, his walk

### 4.1 — The gates, before the publish
- In the writer with both rails hidden, the mark's menu opens all seven menus and a row in each works; a document opened beside another draws one switcher, not two.
- `pnpm validate`, then `pnpm validate:render`. The second is red today on the chess app's own pages (164 lines, 2026-12-15).
- **Acceptance:** `validate` is clean; `validate:render` has no red line outside chess and no more than 164.

### 4.2 — Publish
- kol-folio 0.10.0 and kol-theme 0.288.0, and kol-component only if its source changed. Each is read back from npm.
- **Acceptance:** npm serves each version.

### 4.3 — His walk
- `pnpm folio`, `http://localhost:5217/`: open Dashboard from Home, then go round by the switcher.
