/* Folio's root: takes the client, then loads the routes (their modules read the library as they load) */
import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { installPointerFocus } from '@kolkrabbi/kol-framework/src/theme.js'
import { setClient, setLibrary } from './client.js'
import { setFeatures, setPrintConfig } from './features.js'

/* a ring on Tab only: a pointer press draws none (kol-framework, his ruling 2026-12-05) */
installPointerFocus()

const Routes = lazy(() => import('./FolioRoutes.jsx'))
/* kol-resume and its print sheet load only when the Resume place opens */
const Resume = lazy(() => import('./FolioResume.jsx'))

/**
 * Folio — the library at `/`, a document at `/<collection>/<id>`, the writer at `/new` and `/edit/…`.
 *
 * @param {Object} client   the data seam, every read and write (client.js)
 * @param {Object} library  the host's own library: its books, documents and shelves (client.js names the shape)
 * @param {string} [base]   the path the host mounts Folio at (`/folio`). Given, Folio brings its own router on that
 *                          base, so it is mounted outside the host's router. Omitted, it uses the host's router and
 *                          owns its root.
 * @param {ReactNode|ElementType} [dashboard]  the host's board: a Dashboard place in the library's rail and `/dashboard`,
 *                          Folio's frame around it (the host keeps its data)
 * @param {Object} [print]  the studio's details for the Print place: `{ studio, logoSvg, logoPngUrl, meta, templates }`,
 *                          kol-print's PrintStudio props (Folio ships no studio's details)
 * ponytail: its links are written from `/`, so inside a host router it must own the root; relative links when a host
 * needs it under its own routes. One client a page (client.js), and fixed storage keys.
 */
export default function Folio({ client, library, base, dashboard, print }) {
  setPrintConfig(print)
  setClient(client)
  setLibrary(library)
  setFeatures([
    ...(dashboard ? [{ id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: dashboard }] : []),
    /* the resume, built from the documents on the host's Resume shelf: there only when the host keeps one (FolioResume.jsx) */
    ...(library?.SHELVES?.some((s) => s.id === 'resume') ? [{ id: 'resume', icon: 'book-open', label: 'Resume', path: '/resume', children: [{ path: '/resume', label: 'Source' }, { path: '/resume/library', label: 'Library' }], element: <Suspense fallback={null}><Resume /></Suspense> }] : []),
  ])
  const routes = <Suspense fallback={null}><Routes /></Suspense>
  return base ? <BrowserRouter basename={base}>{routes}</BrowserRouter> : routes
}
