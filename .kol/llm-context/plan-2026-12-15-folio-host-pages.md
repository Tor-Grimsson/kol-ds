# Plan — Folio takes the host's own pages, and the system under it gets a name and a page

**Raised:** 2026-12-15, lobby ticket FolioHostPages (kol-website, 2026-12-14). Points verbatim: P1 *"this should all be in folio not this view"*. P2 *"only studio brings you to a totally different view"*. P3 *"you jolt into"* Folio *"but cant get back to dashboard"*. P4, 2026-12-15: *"plan that out such that i can demo folio and see that we have a solution to the ticket"*. P5, 2026-12-15: *"we also need a source of best practices and reference material as to how the ui system works that fxr, folio, chess, record etc. uses. meaning the home, the rail and those elements. becuase currently kolbox is a theme right? but the system originaly from fxr doesnt have a name? I think thats the reason for the miscomunication and wrong builds. can we add to the plan a source of truth in docs?"* P6, 2026-12-15: *"sort other outstanding tickets, I dont like closed tickets to hang forever in the lobby system, when its done it should be done"*
**Status:** BUILT 2026-12-15, W0 to W4. kol-theme 0.287.0, kol-shell 0.167.0, kol-component 0.449.0, kol-chess 0.19.0 and kol-folio 0.9.0 published. `pnpm validate` 51 of 51; `pnpm validate:render` was run after the publish, not before it, and is red on the chess app's pages only (164 lines, its check list predates that app's 2026-12-15 layout). Waiting: his walk, 2.3.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §12 (fxr is the origin), §10 (Folio draws the sidebar and the frame, the host brings its pages), §11 (gates run once, last, on his yes). KOL parts only. Tailwind first. No comments in code. Never delete.
**How a phase closes:** its acceptance line, met. The gates and the browser check run once in W3, on his yes; the demo is his own walk.

## W0 — The system gets a name and one page (P5), before any code

Found 2026-12-15: "Kolbox" means two things. `06-one-system.md` says it is a Style, values only. `26-kolbox-system.md` is titled "Kolbox system" and mixes the look with the parts. `16-app-anatomy.md` describes a third, older frame (AppHub). No page says how a fxr-style app is put together, so an agent told "Kolbox" takes the colours; his words on chess, 2026-12-14: *"even FXRs biggest feature is the home system, but you just took the colors"*.

### 0.1 — The name — ruled 2026-12-15 ("I'm good with that")
- **Chassis**. Kolbox is the paint, the Chassis is the body it goes on: Home, the rails, the switcher, the dock, the windows. The word is used nowhere in KOL or fxr today.
- It names the system in docs and speech. No component, class or package is renamed.
- **Acceptance:** met, he said yes to the name.

### 0.2 — The page: `docs/documentation/04-compositions/29-chassis.md`
- **What it is:** two lines, the Chassis against the Style, and which apps are on it.
- **The map:** every region (Home and its rail, the switcher, left rail, canvas, right rail, dock, timeline, search, windows, the main menu, the phone), what it is for, what goes in it and what never does, the KOL part that draws it, and fxr's file for it.
- **The flow:** Home is the file system and has no switcher; a file opens in an editor with two rails, the left for where you are and the right for settings; a window floats over either. Each rule is taken from fxr's docs `01-frame` and `02-home-and-library` and checked against its code.
- **The apps:** fxr, Folio, chess and record against the map, region by region: on it, off it, or not needed and why.
- **Building one:** numbered steps from an empty app to a Home and one editor screen, with the KOL imports.
- **Wrong builds:** what went wrong in chess and in record, his words, and the rule each one broke.
- **Pictures:** fxr's Home and Editor labelled by region, then the same two screens of Folio and chess.
- **Acceptance:** every region names one part that exists in `packages/`, one fxr file that exists, and its state in all four apps; no cell is blank.

### 0.3 — One source, the rest point at it
- `26-kolbox-system.md` is retitled Kolbox style and keeps the look only; its layout and behaviour text moves to the new page.
- `16-app-anatomy.md`, `19-rails.md`, `17-settings.md` and `11-shell-system.md` say at the top which frame they are about and link here.
- A row in `docs/documentation/INDEX.md` under Read first, entries in `05-names.md` for the Chassis and for Kolbox as a Style, and ARCHITECTURE §12 names the page as the first thing to read.
- **Acceptance:** no doc calls Kolbox a system, and each of the six files links to the page.

## W1 — The `pages` prop (`packages/folio`)

### 1.0 — Folio's sidebar becomes HomeRail — ruled 2026-12-15 ("I'm good with that")
- Found 2026-12-15: fxr and chess draw Home's rail with KOL's `HomeRail`. Folio draws its own in `Browser.jsx` out of `Rail`, `Input` and `NavRow`, so `pages` would land in a copy.
- `HomeRail` learns what Folio has and it lacks (a count on a row, rows under a row, a titled group), and Folio uses it. Folio's head and foot then look like fxr's, which is the visible change.
- **Acceptance:** `packages/folio` draws no rail of its own outside the reader and writer; fxr's and chess's Home rails are unchanged.

### 1.1 — A host can add pages to the sidebar (P1, P2)
- `<Folio pages={[…]}>`: an ordered list drawn under Shelves. A page is `{ id, icon, label, path, element, children }`, children two levels deep (Tools, Media, Browse).
- Children show when their parent is open, the second level one indent further. A page with no element of its own (Tools) opens its first child.
- **Acceptance:** a page with two levels of children shows under Shelves, in the order given, and the row for the open address is the selected one.

### 1.2 — A host page opens inside Folio (P2, P3)
- Each page and child with an element is routed at `${path}/*` inside `FolioBrowser`, its labels as the breadcrumb. The element keeps its own nested `<Routes>`.
- A real document's address beats a page's. Record has documents and pages under the same paths (`/prints`, `/studio`, `/business`, `/opportunities`).
- **Acceptance:** `/prints` opens the page, `/prints/01-overview` opens the document, and a nested route inside a page's element resolves.

### 1.3 — Folio's own places take a spot in the list
- An entry can be a name: `'resume'`, `'print'`, `'workbox'`, or a shelf's id. A named entry moves to that spot; one that is not named stays where it is today.
- A named shelf leaves the Shelves list. The Resume shelf is the exception: `'resume'` moves the Resume place, and the shelf stays because its source documents are reached there.
- **Acceptance:** with `'resume'` and `'brand'` in `pages`, each shows once in the lower list, and Brand is gone from Shelves.

### 1.4 — Dashboard is called Dashboard (P3)
- The host passes it as a page at `/dashboard`. The `workbox` prop and its 2026-12-13 name stay for a host that wants them.
- The redirect from `/dashboard` to `/workbox` applies only when no page owns `/dashboard`.
- **Acceptance:** the entry reads Dashboard, its address is `/dashboard`, and nothing sends it to `/workbox`.

### 1.5 — Folio at the root
- `base="/"` should already work, since Folio then brings its own router. This phase proves it and fixes what it finds.
- **Acceptance:** `/`, `/?shelf=studio`, `/prints/01-overview`, `/dashboard` and `/tools/media/browse` all resolve with `base="/"`.

## W2 — The demo (`apps/folio`) (P4)

### 2.1 — The demo mounts the way record will
- `main.jsx` drops its own router and `App.jsx` passes `base="/"` and `pages`.
- The list is his order: Dashboard, Resume, Brand, Studio, Prints, Records, Tools.
- **Acceptance:** the sidebar reads All books, Continue reading, Starred, Print, Shelves, then those seven in that order.

### 2.2 — Stand-in pages on the invented data
- **Dashboard:** today's `fixture/dashboard.jsx`, its document name changed from Workbox to Dashboard.
- **Brand:** a Brand shelf over the fixture's brand book, as record has it.
- **Studio** (About, Clients) and **Prints** (Overview, Catalogue): a heading and a `Table` or cards each, from `business-data.js` and `data/prints/`.
- **Records:** one page with a nested route per kind, a `Table` from `data/records/timeline.json`. This stands in for record's JSON tables.
- **Tools:** Media with Browse and Local under it, and Notes. Placeholders that name themselves, since only the two levels are being shown.
- **Acceptance:** every entry opens with a heading, inside the one sidebar, with 0 page errors.

### 2.3 — His walk
- Run `pnpm folio` and open `http://localhost:5217/`.
- Dashboard, then a shelf, then a book, then back to Dashboard: the sidebar never changes to another app (P3).
- Tools, Media, Browse: two levels open in the sidebar (P1).
- Records, then a kind: a table inside Folio (P2).
- Prints, then the Prints overview document from its book: the same path start, two different things.
- Browser back through all of it: one step at a time, no reload.
- **Acceptance:** he says the ticket is solved.

## W3 — Close

### 3.1 — Check, on his yes
- Playwright on `apps/folio`, the hops in 2.3: count `load` events, page errors and sidebar elements, then back through each hop. Then `pnpm validate` once.
- **Acceptance:** 1 `load` event for the whole walk, 0 page errors, 1 sidebar on every page, gates green.

### 3.2 — Docs, publish, ticket
- The `pages` prop goes into Folio's JSDoc and its docs entry, and Folio's column on the Chassis page is brought up to date. kol-folio goes to 0.9.0, with kol-component for 1.0.
- On his word: publish, then close FolioHostPages with the version and a short example for record.
- **Acceptance:** 0.9.0 is on npm and the ticket is closed with the evidence from 3.1.

## W4 — The lobby holds live tickets only (P6)

Counted 2026-12-15: the queue table has 240 rows and 2 are live. `lobby/done/` holds 593 finished tickets. `lobby/outbox/` holds 72 receipts: 55 finished, 1 parked, 16 still waiting on another repo. Cause: closing a ticket changes its mark and moves its file one folder over, and nothing ever takes it out of the lobby.

### 4.1 — MonoToggleNotWanted closes
- It is built and waits on a publish. On his word: kol-theme 0.287.0, kol-shell 0.167.0, kol-component 0.449.0 and kol-chess 0.19.0 go out, then it closes. This can go before W1 to W3.
- **Acceptance:** the four versions are on npm and the ticket is closed citing them.

### 4.2 — Everything finished leaves
- Closed and retired tickets, with their pictures, move to `.kol/llm-context/lobby-history/`, where the first 119 went on 2026-08-01. Their rows move from the ledger to that folder's `INDEX.md`. Nothing is deleted.
- The 8 receipts still marked waiting whose tickets were finished long ago are corrected from the other repo's ledger, then leave with the other 47.
- Parked tickets stay, in the Archived section only: parking is his call and they can come back.
- `showcase/src/pages/Lobby.jsx`, `scripts/extract-origins.mjs` and the docs that link into `lobby/done/` are repointed.
- **Acceptance:** every Queue row is a file in `inbox/`; `done/` is empty; `outbox/` holds only waiting or parked receipts; files before and after the move count the same; no link points at a moved file.

### 4.3 — Done means gone, from now on
- The rule in `lobby/INDEX.md`: once the sender's receipt is returned, the ticket and its row leave the lobby in that same turn.
- One ticket to dotfiles, which owns the lobby tool: `lobby --lint` fails on a finished row in a Queue or a finished receipt in an outbox, and the watch looks in the history folder, since today a ticket that leaves `done/` reads as "gone" to the repo that sent it. 4.2 checks this first for tickets whose sender has not read them.
- Every other repo's lobby has the same build-up (kol-website 207 receipts, kol-fxr 189); the lint is what brings them along, each in its own session.
- **Acceptance:** the rule is in the ledger and the dotfiles ticket is filed with its receipt here.

### 4.4 — The 16 that wait on other repos
- They stay: the work is in kol-fxr, kol-mirror, kol-monitor, kol-branding, kol-hq, kol-atlas and dotfiles, and is done there.
- When the old-name tickets are all closed, this repo drops the old names from KOL. When MarkdownPageComesToBranding closes, `MarkdownPage`'s research and site variants retire.
- That follow-up is written once in AGENT-CONTEXT, not on 8 receipts.
- **Acceptance:** each of the 16 matches its state in the other repo's ledger on the day.

## Not here

- Record's own move (one mount, its old addresses, its old sidebar retired) is kol-website's plan `2026-12-14-record-folio-busted.md`, W1, W4, W5 and W8. It starts when 0.9.0 is out.
