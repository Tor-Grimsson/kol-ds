# FolioHostPages — Folio takes the host's own pages, so record is one app

**Staged:** 2026-12-14, from kol-website (plan `.kol/llm-context/plans/2026-12-14-record-folio-busted.md`, W5 and W6)
**Versions seen:** kol-folio 0.8.2

## The ruling (user, 2026-12-14)

Record is Folio: one shell, everything inside it. His words, on record today: *"this should all be in folio not this view"*, *"only studio brings you to a totally different view"*, *"you jolt into"* Folio *"but cant get back to dashboard"*. Sidebar order, his ruling: Folio's own places, the shelves, then Dashboard, Resume, Brand, Studio, Prints, Records, Tools. Record's Home goes; the app opens on All books.

## Where it stands

- kol-website moved what 0.8.2 can hold: `<Folio dashboard>` (record's Dashboard), a `resume` shelf (Folio's Resume), a `brand` shelf of `type/brand-book` documents. All three open inside Folio with 0 page errors.
- What is left are record's app pages, not documents: Studio (About, Business, Clients, Finances, Opportunities), Prints (Overview, Catalogue, Production), Records (eleven kinds and Open questions, tables from JSON), and Tools (Slide deck, Media, Bucket, Notes, Editor, Monitor, each with child pages). They still live in record's old shell, which `main.jsx` mounts beside Folio and reaches with a full page load.
- `features.js` has the list Folio draws (`setFeatures`), but `Folio` overwrites it on every render with Workbox, Resume and Print only, and nothing exports it. A host cannot add a page.

## The ask

1. **A `pages` prop** (name yours): `[{ id, icon, label, path, element, children }]`, `children` nested to two levels (`Tools › Media › Browse`). Each is drawn in the sidebar as a NavRow (children open under it, like Resume's), routed at `${path}/*` inside `FolioBrowser` with its label as the crumb, and the element keeps its own nested `<Routes>`.
2. **Order:** the host's pages come after the Shelves list in the order given. Folio's built-ins (Dashboard, Resume, Print) take a place in that list too, so the host can order all of them.
3. **The Dashboard is called Dashboard:** `dashboard` is labelled Dashboard at `/dashboard`, not Workbox at `/workbox` (or takes a label).
4. **Folio at the root:** `base="/"` (or no base, with the host's router) works for every route, so record mounts Folio for every path and keeps no router of its own.

## Definition of done

- [ ] A host page with two levels of children shows in the sidebar after Shelves, opens inside the Folio shell, and its nested routes work; the fixture app proves it.
- [ ] Moving between a shelf, a document, a host page and the Dashboard causes 0 document reloads (Playwright counts `load` events) and browser back returns each hop.
- [ ] The dashboard entry reads Dashboard and lives at `/dashboard`.
- [ ] With `base="/"`, `/`, `/?shelf=…`, `/<collection>/<id>`, `/dashboard` and a host page all resolve.

## ✅ RESOLUTION — 2026-12-15

**kol-folio 0.9.0** (needs kol-component 0.449.0). `<Folio pages={[…]}>` puts the host's pages in the sidebar under Shelves, two levels of children, each routed inside Folio's frame with its labels as the path. A string moves Folio's own places or a shelf into the list. `/dashboard` is free for a page named Dashboard. `base="/"` serves every address. The sidebar is kol-component's `HomeRail`, as fxr's.

Proved in `apps/folio` (`pnpm folio`, `apps/folio/src/fixture/pages.jsx` is the example to copy), with Playwright in his sidebar order: 14 hops over a shelf, a document and the host pages, 1 `load` event in all, Back returned every hop, 1 sidebar on each, 0 page errors; `/`, `/?shelf=studio`, `/prints/01-overview`, `/dashboard`, `/tools/media/browse`, `/records/award` all open directly. A document's address wins over a page's (`/prints` is a page, `/prints/01-overview` the document).

For record:

```jsx
<Folio client={folioClient} library={library} base="/" account={account} pages={[
  { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: Dashboard },
  'resume', 'brand',
  { id: 'studio', icon: 'briefcase', label: 'Studio', children: [{ label: 'About', path: '/studio/about', element: Studio }, { label: 'Clients', path: '/clients', element: Clients }] },
  { id: 'prints', icon: 'image', label: 'Prints', path: '/prints', element: Prints },
  { id: 'records', icon: 'list-bullet', label: 'Records', path: '/records', element: Records },
  { id: 'tools', icon: 'layout', label: 'Tools', children: [{ label: 'Media', path: '/media', element: Media }] },
]} />
```

The props are in `packages/folio/README.md`; the frame is `docs/documentation/04-compositions/29-chassis.md`.

- [x] host page with two levels of children after Shelves
- [x] 0 reloads, Back returns each hop
- [x] Dashboard at `/dashboard`
- [x] `base="/"` resolves every kind of address

**Since, 2026-12-15:** take kol-folio 0.10.0 with kol-component 0.450.0. It adds the switcher on every screen but Home and the library's search; `pages` is unchanged.
