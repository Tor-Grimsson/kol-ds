import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { installPointerFocus } from '@kolkrabbi/kol-framework/src/theme.js'
import { setClient, setLibrary } from './client.js'
import { setAccount, setHero, setMediaConfig, setPhonePlaces, setPlaces, setPrintConfig, setShelfPictures } from './features.js'

installPointerFocus()

const Routes = lazy(() => import('./FolioRoutes.jsx'))
const Resume = lazy(() => import('./FolioResume.jsx'))
const Media = lazy(() => import('./FolioMedia.jsx'))

/**
 * Folio: The Folio app's routes. the library at `/`, a document at `/<collection>/<id>`, the writer at `/new` and `/edit/…`.
 *
 * @param {Object} client   the data seam, every read and write (client.js)
 * @param {Object} library  the host's own library: its books, documents and shelves (client.js names the shape)
 * @param {string} [base]   the path the host mounts Folio at (`/folio`). Given, Folio brings its own router on that
 *                          base, so it is mounted outside the host's router. Omitted, it uses the host's router and
 *                          owns its root.
 * @param {ReactNode|ElementType} [workbox]  the host's to-do and planning board: a Workbox place in the library's rail and
 *                          `/workbox`, Folio's frame around it (the host keeps its data). `dashboard` is its old name,
 *                          an alias on the ledger, and `/dashboard` lands on `/workbox` (plan-2026-12-13-component-families 5.3)
 * @param {Object} [media]   the host's media client, or `{ client, ...props }` with kol-component's MediaFeature props: a Media
 *                          place in the library's rail and `/media`. While it is on screen its settings are in Folio's
 *                          Settings window and its views in the main menu. None, no Media
 * @param {Array}  [pages]   the host's own pages, a list under Shelves on Home and the tiles of the switcher on every other screen, in the order given. A page is
 *                          `{ id, icon, label, path, element, children }`: `element` is drawn inside Folio's frame at
 *                          `${path}/*` and may hold its own nested `<Routes>`; `children` are pages under it, two levels
 *                          deep; a page with no `element` opens its first child; `frame: false` on one that draws its own
 *                          rails and top bar (kol-shell's DocsArticle): it stands beside the switcher with nothing of Folio's
 *                          round it, and under 768 it draws its own phone page. A string moves one of Folio's own
 *                          places into the list (`'resume'`, `'print'`, `'workbox'`, `'media'`) or a shelf, by its id; `{ id, children }` with no
 *                          `path` moves one of Folio's places in with the host's pages after its own rows. A document's
 *                          address wins over a page's
 * @param {Object} [account] `{ name, initial, picture }`, the chip at the rail's foot; none, no foot
 * @param {Object} [print]  the studio's details for the Print place: `{ studio, logoSvg, logoPngUrl, meta, templates }`,
 *                          kol-print's PrintStudio props (Folio ships no studio's details)
 * @param {Array}  [places]  the bar at a phone's foot, under 768: `[{ icon, label, path }]`, kol-shell's PhoneLayout `places`; a shelf's
 *                          path is `/?shelf=<id>`. None, the library and the places of the switcher
 * @param {Array}  [shelfPictures]  addresses of pictures of a bookshelf; one of them stands in the hero, a new one each visit. None, no picture
 * @param {boolean} [hero=false]  the hero, a page that presents Folio: a headline, a picture and the featured books at `/landing`. Off, `/landing` opens Home
 * ponytail: its links are written from `/`, so inside a host router it must own the root; relative links when a host
 * needs it under its own routes. One client a page (client.js), and fixed storage keys.
 */
export default function Folio({ client, library, base, workbox, dashboard, media, pages, account, print, places, shelfPictures, hero = false }) {
  workbox ??= dashboard
  setPrintConfig(print)
  setMediaConfig(media && (media.client ? media : { client: media }))
  setAccount(account)
  setPhonePlaces(places)
  setShelfPictures(shelfPictures)
  setHero(hero)
  setClient(client)
  setLibrary(library)
  setPlaces([
    ...(workbox ? [{ id: 'workbox', icon: 'layout-dashboard', label: 'Workbox', path: '/workbox', element: workbox }] : []),
    ...(media ? [{ id: 'media', icon: 'image', label: 'Media', path: '/media', element: <Suspense fallback={null}><Media /></Suspense> }] : []),
    ...(library?.SHELVES?.some((s) => s.id === 'resume') ? [{ id: 'resume', icon: 'briefcase', label: 'Resume', path: '/resume', children: [{ path: '/resume', label: 'Source' }, { path: '/resume/library', label: 'Library' }, { path: '/resume/applications', label: 'Applications' }], element: <Suspense fallback={null}><Resume /></Suspense> }] : []),
  ], pages, library?.SHELVES)
  const routes = <Suspense fallback={null}><Routes /></Suspense>
  return base ? <BrowserRouter basename={base}>{routes}</BrowserRouter> : routes
}
