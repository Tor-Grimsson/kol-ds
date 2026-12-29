import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSearch } from '@kolkrabbi/kol-component'
import { createSearch, dateFilter } from '@kolkrabbi/kol-search'
import { DOCS, SHELVES, VOLUMES, bodyOf } from './shelf.js'
import { splitDrawings } from './drawing.js'
import { fmtDate } from './library.js'
import { setSettings, useSettings, SORTS, ORDERS } from './settings.js'
import { ORDER } from './LibraryFront.jsx'

const plain = (md) => md.replace(/[#>*_`|[\]()-]+/g, ' ').replace(/\s+/g, ' ').trim()
const docItem = (d) => ({
  id: d.key, title: d.book?.chapters.length > 1 ? d.chapter : d.title, shelf: d.book?.shelf ?? d.shelf, subLabel: d.book?.subLabel, shelfLabel: d.shelfLabel, call: d.call,
  tags: [...new Set([d.code, d.origin, ...d.langs, ...(d.tags ?? [])].filter(Boolean))],
  keywords: [d.call, d.title].filter(Boolean),
  headings: [...(d.source ?? '').matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1]),
  description: d.book?.title ?? '', body: plain(splitDrawings(bodyOf(d)).text), date: d.date, href: d.href, doc: d, book: d.book,
})

let made = null
/** Folio's search: its books, the chapters of the books that have several, and the filters and orders over both. */
export function folioSearch() {
  if (made) return made
  const docs = new Map(DOCS.filter((d) => !d.hidden).map((d) => [d.key, docItem(d)]))
  const books = VOLUMES.map((b) => {
    const parts = b.chapters.map((d) => docs.get(d.key)).filter(Boolean)
    return {
      id: b.id, title: b.title, shelf: b.shelf, subLabel: b.subLabel, shelfLabel: b.shelfLabel, call: b.call, date: b.date, href: b.href, book: b,
      tags: [...new Set(parts.flatMap((p) => p.tags))], keywords: [b.call], headings: parts.flatMap((p) => (parts.length > 1 ? [p.title, ...p.headings] : p.headings)), body: parts.map((p) => p.body).join(' '),
    }
  })
  const shelfOf = (id) => SHELVES.find((s) => s.id === id)?.label ?? id
  made = createSearch({
    types: [
      { id: 'books', label: 'Books', icon: 'book-open', items: books },
      { id: 'chapters', label: 'Chapters', icon: 'file-text', items: books.filter((b) => b.book.chapters.length > 1).flatMap((b) => b.book.chapters.map((d) => docs.get(d.key)).filter(Boolean)) },
    ],
    filters: [
      { id: 'in', label: 'In', all: 'All shelves', hint: 'Filter by shelf', field: 'shelf', values: SHELVES.map((s) => ({ value: s.id, label: s.label })) },
      { id: 'tag', label: 'Tag', all: 'All tags', hint: 'Filter by tag', field: 'tags' },
      dateFilter(),
    ],
    sorts: SORTS.map((s) => ({ id: s.value, label: s.label, by: ORDER[s.value], orders: s.value === 'recent' ? [...ORDERS.date].reverse() : ORDERS.text })),
    scopes: SHELVES.map((s) => ({ id: s.id, label: shelfOf(s.id), test: (i) => i.shelf === s.id })),
  })
  return made
}

const fromOld = (search) => {
  const p = new URLSearchParams(search)
  if (p.get('q') && p.get('shelf') && !p.get('scope')) p.set('scope', p.get('shelf'))
  for (const k of ['shelf', 'sub', 'place', 'kind']) p.delete(k)
  return p.toString()
}

export function useFolioSearch({ recent, scope } = {}) {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { searches = [] } = useSettings()
  const model = folioSearch()
  const items = useMemo(() => {
    const books = model.types[0].items
    const read = (recent ?? []).map((r) => books.find((b) => b.id === r.book.id)).filter(Boolean)
    return [...new Set([...read, ...[...books].sort((a, b) => ORDER.recent(b, a))])].slice(0, 5)
  }, [model, recent])
  return useSearch(model, {
    scope, recent: items,
    address: { read: () => (pathname === '/' ? fromOld(search) : ''), write: (text, { replace }) => navigate({ pathname: '/', search: text ? `?${text}` : '' }, { replace }) },
    keep: { read: () => searches, write: (next) => setSettings({ searches: next }) },
    row: (item, type) => ({ name: item.title, tile: { name: type?.id === 'chapters' ? 'file-text' : 'book-open' }, folder: type?.id === 'chapters' ? `in ${item.book.title}` : item.shelfLabel, edited: item.date ? fmtDate(item.date) : '', onOpen: () => navigate(item.href) }),
  })
}
