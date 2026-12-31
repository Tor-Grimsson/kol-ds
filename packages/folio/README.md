# @kolkrabbi/kol-folio

Folio: a library of texts, its reader and its writer, over a client and a library you pass in. The package fetches nothing, names no bucket and knows no corpus.

```jsx
import { Folio } from '@kolkrabbi/kol-folio'

<Folio client={client} library={library} base="/folio" />
```

`base` is the path Folio is mounted at. With it, Folio brings its own router, so it sits outside the host's. Without it, Folio uses the host's router and owns its root.

`pages` puts the host's own pages inside Folio: a list in the sidebar under Shelves, in the order given, so an app that is a library needs no frame of its own. On every screen but Home the same pages are the switcher at the far left, between Home and Print, and the page's own children are its left rail; a shelf in `pages` stays on Home. `icon` is the switcher's tile (`file` when unset). On mobile there is no sidebar: `places`, `[{ icon, label, path }]`, is the bar at the foot (a shelf is `/?shelf=<id>`); without it, the library and the switcher's places.

```jsx
<Folio client={client} library={library} base="/" account={{ name: 'Ada Voyager', initial: 'A' }} pages={[
  { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: Dashboard },
  'resume',
  'brand',
  { id: 'records', icon: 'list-bullet', label: 'Records', path: '/records', element: Records, children: [
    { label: 'Awards', path: '/records/award' },
  ] },
  { id: 'tools', icon: 'layout', label: 'Tools', children: [
    { label: 'Media', path: '/tools/media', element: Media },
  ] },
]} />
```

- A page's `element` is a component or a node, drawn at `${path}/*`. It may hold its own nested `<Routes>`, with paths relative to the page's.
- `frame: false` is for a page that draws its own rails and top bar, as kol-shell's `DocsArticle` does: it stands beside the switcher with nothing of Folio's round it. On mobile it draws its own phone page.
- `children` are rows under it, two levels deep. A page with no `element` opens its first child; a child with no `element` is a route inside its parent's.
- A string is one of Folio's own places (`'resume'`, `'print'`, `'workbox'`, `'media'`) or a shelf's id; it moves into the list. An id the library does not have is left out. Folio's Resume and a `resume` shelf share an id: the string means the place, and the shelf stays under Shelves.
- One of Folio's own places with `children` is `{ id, children }`, no `path`: it moves into the list as the string does, and the host's pages follow its own rows. `{ id: 'resume', children: [{ label: 'Applications', path: '/resume/applications', element: Applications }] }` puts Applications under Resume.
- A page reaches Folio's shell with `useShell()`: `{ menus, openKeys, openSettings, openSearch }`. `menus.current` is `[{ label, groups }]`, the menus it adds to the main menu. Cancel `kol:show-search` or `kol:show-shortcuts` on the window to open the page's own search or shortcuts list in place of Folio's; `docs/documentation/09-apps/01-folio/09-host-pages.md` has both.
- A document's address wins over a page's, so `/prints` can be a page while `/prints/01-overview` is a document.

`media` is the host's media client, or `{ client, ...props }` with kol-component's `MediaFeature` props. It adds a Media place at `/media`, the files in the host's buckets; without it there is none. While the place is on screen its settings are a section of Folio's Settings and its views a menu in the main menu. Folio imports no media client.

```jsx
<Folio client={client} library={library} base="/" media={mediaClient} pages={['media']} />
```

The frame is the Chassis: `docs/documentation/04-compositions/29-chassis.md` in kol-ds-ui.

`library` is the host's own reading of its corpus: `{ BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }` (`apps/folio/src/lib` in kol-ds-ui is one).

`account` is `{ name, initial, picture, menu }`: the chip at the rail's foot. `menu` is the host's rows, `[{ label, icon?, onPress }]`, drawn in the chip's menu after Folio's own (Sign out is one); Folio does no signing in.

`shelfPictures` is a list of addresses of pictures of a bookshelf; the hero shows one of them. Without it there is no picture.

`hero` turns on the hero, a page at `/landing` that presents Folio: a headline, a picture and the featured books. Off by default; `/landing` then opens Home.

`@kolkrabbi/kol-folio/dashboard` is Folio's dashboard as one component taking data: `name`, `status`, `lanes`, `onToggle`, `project`, `week`, `onWeek`, `today`, `events`, `running`, `footer`, `tabs` (a tab with `element` draws the host's body under the bar), `tab`, `onTab`, `action`, and `wall`, which draws the board as kol-dashboards' `DashboardWall` under the same bar (one screen for a big monitor; its props pass through). It fetches nothing and needs `@kolkrabbi/kol-dashboards` installed; the props are documented in `src/FolioDashboard.jsx`.

The client's contract is in `src/client.js`: `list`, `read`, `save`, `create`, `convert`, `meta`, `upload`, `assetUrl`, and the optional `check`. Resume's PDF button uses three more, all optional: `pdf({ path, name })` answers the sheet at `path` as a PDF `Blob`, or `{ faults }` (without it, the browser's print window opens on the same sheet); `links(urls)` answers `{ offline, links: [{ url, dead, why }] }` for the check; `sent({ key, name, blob })` keeps the PDF an application was sent with.

In the host's stylesheet, after kol-theme:

```css
@import "@kolkrabbi/kol-folio/kol-folio.css";
```

The sheet carries its own `@source`, so Tailwind reads this package's `src` with no line of yours. The other KOL packages still need theirs.

Consumer contract as every KOL package: Vite and Tailwind v4. The writer shows only in a dev build (`import.meta.env.DEV`). Live: `apps/folio` in kol-ds-ui.

## Resume builder

A blank resume builder: a resume in three treatments, the cover, letter, portfolio and back pages, the A4 and continuous kit, and its PDF export. The person comes through `ResumeProvider`; nobody's details ship. Folio's own `/resume` uses it on the library's `resume` shelf; a host can use it alone:

```jsx
import { ResumeProvider, ResumeLibrary, ResumeSource, ResumeTreatment } from '@kolkrabbi/kol-folio/resume'

<ResumeProvider person={{ BIO, SKILLS, LANGUAGES }} records={{ WORK, EDUCATION }} contact={BRAND_INFO}
  letters={import.meta.glob('./letters/*.md', { query: '?raw', import: 'default', eager: true })}
  portfolio={import.meta.glob('./portfolio/*.md', { query: '?raw', import: 'default', eager: true })}
  assetUrl={(key) => `/bucket/${key}`} portrait="portraits/me.jpg" fileStem="ada-lovelace">
  <Routes>
    <Route path="/resume/library" element={<ResumeLibrary />} />
    <Route path="/resume/source" element={<ResumeSource />} />
    <Route path="/resume/t/:slug" element={<ResumeTreatment />} />
  </Routes>
</ResumeProvider>
```

```js
// vite.config.js: GET /api/export builds, prints in headless Chrome and joins the PDF (needs Chrome and poppler)
import { kitExportPlugin } from '@kolkrabbi/kol-folio/resume/vite'
plugins: [react(), tailwindcss(), kitExportPlugin({ name: 'ada-lovelace' })]
```

```css
@import "@kolkrabbi/kol-folio/resume.css"; /* the print rules, after kol-theme */
```

The URL-to-PDF renderer alone is the `kol-resume-pdf` bin. It moved here from `@kolkrabbi/kol-resume` 0.3.0 (kol-branding), which is retired.

