/* Folio's root: takes the client, then loads the routes (their modules read the library as they load) */
import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { installPointerFocus } from '@kolkrabbi/kol-framework/src/theme.js'
import { setClient, setLibrary } from './client.js'

/* a ring on Tab only: a pointer press draws none (kol-framework, his ruling 2026-12-05) */
installPointerFocus()

const Routes = lazy(() => import('./FolioRoutes.jsx'))

/**
 * Folio — the library at `/`, a document at `/<collection>/<id>`, the writer at `/new` and `/edit/…`.
 *
 * @param {Object} client   the data seam, every read and write (client.js)
 * @param {Object} library  the host's own library: its books, documents and shelves (client.js names the shape)
 * @param {string} [base]   the path the host mounts Folio at (`/folio`). Given, Folio brings its own router on that
 *                          base, so it is mounted outside the host's router. Omitted, it uses the host's router and
 *                          owns its root.
 * ponytail: its links are written from `/`, so inside a host router it must own the root; relative links when a host
 * needs it under its own routes. One client a page (client.js), and fixed storage keys.
 */
export default function Folio({ client, library, base }) {
  setClient(client)
  setLibrary(library)
  const routes = <Suspense fallback={null}><Routes /></Suspense>
  return base ? <BrowserRouter basename={base}>{routes}</BrowserRouter> : routes
}
