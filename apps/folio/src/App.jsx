/* apps/folio: @kolkrabbi/kol-folio on the fixture corpus, through one client. The library (src/lib: what the corpus is,
   its shelves, books and subjects) is this app's own, read from the fixture and handed to Folio */
import { Folio } from '@kolkrabbi/kol-folio'
import { fixtureClient } from './fixture/client'
import { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook } from './lib/books'
import { fmtDate } from './lib/catalogue'
import FixtureDashboard from './fixture/dashboard.jsx'
import studio from '@kolkrabbi/kol-print/fixtures/studio.json'
import meta from '@kolkrabbi/kol-print/fixtures/print.json'

const library = { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }

export default function App() {
  /* the stand-in dashboard and kol-print's fixture studio (plan-2026-12-09-folio-tickets-and-leftovers 1.1, 1.3) */
  return <Folio client={fixtureClient} library={library} dashboard={FixtureDashboard} print={{ studio, meta }} />
}
