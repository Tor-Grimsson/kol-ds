/* apps/folio: @kolkrabbi/kol-folio on the fixture corpus, through one client. The library (src/lib: what the corpus is,
   its shelves, books and subjects) is this app's own, read from the fixture and handed to Folio */
import { Folio } from '@kolkrabbi/kol-folio'
import { fixtureClient } from './fixture/client'
import { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook } from './lib/books'
import { fmtDate } from './lib/catalogue'

const library = { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }

export default function App() {
  return <Folio client={fixtureClient} library={library} />
}
