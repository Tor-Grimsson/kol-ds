import { Folio } from '@kolkrabbi/kol-folio'
import { fixtureClient } from './fixture/client'
import { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook } from './lib/books'
import { fmtDate } from './lib/catalogue'
import { PAGES } from './fixture/pages.jsx'
import studio from '@kolkrabbi/kol-print/fixtures/studio.json'
import meta from '@kolkrabbi/kol-print/fixtures/print.json'

const library = { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }

export default function App() {
  return <Folio client={fixtureClient} library={library} base={import.meta.env.BASE_URL} pages={PAGES} account={{ name: studio.designer, initial: studio.designer[0], menu: [{ label: 'Sign out', icon: 'log-out', onPress: () => {} }] }} print={{ studio, meta }} />
}
