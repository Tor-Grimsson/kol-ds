/* FOLIO'S WRITER PAGE (plan-2026-12-09-fxr-forks-home 2.2): kol-folio's Writer (Writer.jsx, the one writer kol-fxr mounts
   too) as folio hosts it: folio's router, its library and shelves, its Frame and masthead over the editor, the bucket
   snapshots (Save to Media, Save to Private), and the dev-only gate. /new and /edit/<collection>/<id>. The page before
   the writer left it is in _local/retired/193-folio-write-before-host/. */
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Writer from './Writer.jsx'
import { setWriterHost } from './host.js'
import { SHELVES, DOCS, findDoc, urlOf } from './shelf.js'
import { Frame } from './Chrome.jsx'
import FolioBrowser, { Head } from './Browser.jsx'

setWriterHost({
  router: { useLocation, useNavigate, useParams },
  library: { shelves: () => SHELVES, docs: () => DOCS, findDoc, urlOf },
  place: { label: 'Shelf', initial: 'self' },
  Frame,
  Head,
  buckets: true,
})

export default function WriterRoute() {
  /* folio's: writing goes through the client his dev server answers, so a built copy is read-only */
  if (!import.meta.env.DEV) return <ReadOnly />
  return <Writer />
}

function ReadOnly() {
  return (
    <FolioBrowser place="new" crumbs={['Library', 'New document']}>
      <p className="kol-ui-body px-8 pt-8 text-oq-64">Writing lives on the dev machine — this copy of the library is read-only.</p>
    </FolioBrowser>
  )
}
