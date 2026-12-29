import { Folio } from '@kolkrabbi/kol-folio'
import { fixtureClient } from './fixture/client'
import { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook } from './lib/books'
import { fmtDate } from './lib/catalogue'
import { PAGES } from './fixture/pages.jsx'
import studio from './fixture/studio.json'
import meta from './fixture/print.json'

const SHELF_PICTURES = ['/samples/shelves/shelf-1.webp', '/samples/shelves/shelf-2.webp', '/samples/shelves/shelf-3.webp']
const library = { BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }

export default function App({ base = import.meta.env.BASE_URL }) {
  return <Folio client={fixtureClient} library={library} base={base} pages={PAGES} account={{ name: studio.designer, initial: studio.designer[0], menu: [{ label: 'Sign out', icon: 'log-out', onPress: () => {} }] }} print={{ studio, meta }} shelfPictures={SHELF_PICTURES} />
}
