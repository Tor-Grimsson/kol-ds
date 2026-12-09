/* FOLIO'S LIBRARY at / (plan-2026-12-06-folio-in-kolbox W2): kolbox's file browser, as fxr's Home. The Rail's place picks
   the books (All books, Continue reading, a shelf), the top bar names it and holds New document; under it one row at the
   right: the sub-shelf (a shelf that has them), the sort and the view; then the books as a list (Table list, sorted by a
   click on a head) or a grid (CatalogGrid browser of ContentCard `file`, the jacket as the cover). A book opens on a
   click (folio has no selection; fxr's files open on a double click). The search field in the Rail filters in place
   (`?q=`), over every chapter's text. The old page (hero, count, tab strip, Fresh carousel, continue card) is in
   _local/retired/162-folio-in-kolbox/w1/. */
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button, ButtonGroup, ContentCard, Dropdown, Menu, Table } from '@kolkrabbi/kol-component'
import { CatalogGrid } from '@kolkrabbi/kol-shell'
import { JACKET_RATIO, Jacket } from './parts.jsx'
import { VOLUMES, SHELVES, SUBSHELVES } from './shelf.js'
import { fmtDate } from './library.js'
import { Flags, searchDocs } from './Chrome.jsx'
import { sortRows } from './LibraryFront.jsx'
import { setSettings, useSettings, SORTS, ORDERS } from './settings.js'
import FolioBrowser, { useReading } from './Browser.jsx'

const dateOf = (book) => (book.date ? (book.first && book.first.slice(0, 4) !== book.date.slice(0, 4) ? `${book.first.slice(0, 4)}–${book.date.slice(0, 4)}` : fmtDate(book.date)) : 'n.d.')

/* the list's columns (Table list): Name with its jacket, then the book's own fields, in kolbox's row type */
export const COLUMNS = [
  { header: 'Name', sortKey: 'title', render: (book) => (
    <span className="flex min-w-0 flex-1 items-center gap-3">
      <Jacket book={book} width={20} />
      <span className="min-w-0 flex-1 truncate">{book.title}</span>
    </span>
  ) },
  { header: 'Shelf', sortKey: 'shelf', width: 128, render: (book) => <span className="truncate text-oq-64">{book.subLabel ?? book.shelfLabel}</span> },
  { header: 'Call number', sortKey: 'call', width: 176, phone: false, render: (book) => <span className="truncate tabular-nums text-oq-64">{book.call}</span> },
  { header: 'Chapters', width: 72, phone: false, render: (book) => <span className="tabular-nums text-oq-64">{book.chapters.length}</span> },
  { header: 'Language', width: 72, phone: false, render: (book) => <Flags langs={book.langs} /> },
  { header: 'Date', sortKey: 'recent', width: 112, render: (book) => <span className="truncate tabular-nums text-oq-64">{dateOf(book)}</span> },
]

export default function FolioShelf() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { libraryView: view = 'grid', librarySort: sort = 'recent', libraryDir: dir = 'desc', starred } = useSettings()
  const [picked, setPicked] = useState(null)
  const reading = useReading()
  const shelf = SHELVES.find((s) => s.id === params.get('shelf')) ?? null
  const place = ['reading', 'starred'].includes(params.get('place')) ? params.get('place') : shelf?.id ?? 'all'
  const subs = shelf ? SUBSHELVES[shelf.id] ?? null : null
  const sub = subs?.some((x) => x.id === params.get('sub')) ? params.get('sub') : 'all'
  const q = params.get('q') ?? ''

  const hits = useMemo(() => (q.trim() ? searchDocs(q) : null), [q])
  const books = useMemo(() => {
    let list = place === 'reading' ? reading.map((r) => r.book) : place === 'starred' ? VOLUMES.filter((b) => starred?.[b.id]) : shelf ? VOLUMES.filter((b) => b.shelf === shelf.id) : VOLUMES
    if (sub !== 'all') list = list.filter((b) => b.sub === sub)
    if (hits) { const ids = new Set(hits.map((h) => h.item.doc.book?.id)); list = list.filter((b) => ids.has(b.id)) }
    return place === 'reading' && !hits ? list : sortRows(list, sort, dir)
  }, [place, shelf, sub, hits, sort, dir, reading, starred])

  /* the pick: Escape drops it, the arrows walk it along the list (1.2); a click on the empty grid drops it too */
  useEffect(() => {
    if (picked == null) return
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, [contenteditable], [role=dialog]')) return
      if (e.key === 'Escape') return setPicked(null)
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!step) return
      const next = books[books.findIndex((b) => b.id === picked) + step]
      if (next) { e.preventDefault(); setPicked(next.id); document.querySelector(`[data-file-card="${CSS.escape(next.id)}"]`)?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [picked, books])

  /* a head's click: the same column turns round, another starts its own way (newest first for the date, A first else) */
  const onSort = (key) => setSettings(key === sort ? { libraryDir: dir === 'asc' ? 'desc' : 'asc' } : { librarySort: key, libraryDir: key === 'recent' ? 'desc' : 'asc' })
  const title = place === 'reading' ? 'Continue reading' : place === 'starred' ? 'Starred' : shelf?.label ?? 'All books'
  const crumbs = q ? [title, `“${q}”`] : [title]

  return (
    <FolioBrowser place={place} crumbs={crumbs}
      actions={import.meta.env.DEV && <Button tone="primary" size="sm" iconLeft="plus" onClick={() => navigate('/new')}>New document</Button>}>
      <div className="mt-5 flex h-6 shrink-0 items-center justify-end gap-2 px-[34px] max-md:h-auto max-md:flex-wrap max-md:px-4" data-browser-list-row>
        <span className="kol-ui-help mr-auto text-oq-64">{books.length} {books.length === 1 ? 'book' : 'books'}</span>
        {subs && <Dropdown size="sm" ariaLabel="Sub-shelf" value={sub} onChange={(v) => setParams(v === 'all' ? { shelf: shelf.id } : { shelf: shelf.id, sub: v })}
          options={[{ value: 'all', label: `All ${shelf.label.toLowerCase()}` }, ...subs.map((x) => ({ value: x.id, label: x.label }))]} />}
        {/* Figma's sort menu (4.1, read from its file browser 2026-12-09): Sort by, a line, Order; a check on the picked row of each */}
        <Dropdown size="sm" ariaLabel="Sort" value={sort} options={SORTS}
          menu={({ anchor, open, onClose }) => (
            <Menu anchor={anchor} open={open} onClose={onClose} aria-label="Sort" minWidth={anchor.current?.offsetWidth} onSelect={(r) => r.run()}
              groups={[
                { title: 'Sort by', rows: SORTS.map((o) => ({ label: o.label, check: o.value === sort, run: () => { if (o.value !== sort) onSort(o.value) } })) },
                { title: 'Order', rows: ORDERS[sort === 'recent' ? 'date' : 'text'].map(([d, label]) => ({ label, check: d === dir, run: () => setSettings({ libraryDir: d }) })) },
              ]} />
          )} />
        <ButtonGroup layout="joined" variant="icons" options={[
          { icon: 'grid', ariaLabel: 'Grid view', pressed: view === 'grid', onPress: () => setSettings({ libraryView: 'grid' }) },
          { icon: 'list-bullet', ariaLabel: 'List view', pressed: view === 'list', onPress: () => setSettings({ libraryView: 'list' }) },
        ]} />
      </div>
      {!books.length
        ? <p className="kol-ui-body px-8 pt-8 text-oq-64">{q ? `Nothing here matches “${q}”.` : place === 'reading' ? 'Nothing in progress. A book you open and leave lands here.' : 'This shelf is empty.'}</p>
        : view === 'grid'
          ? (
            <div className="contents" onClick={(e) => { if (!e.target.closest('[data-file-card]')) setPicked(null) }}>
            <CatalogGrid browser>
              {books.map((book) => (
                <div key={book.id} data-book={book.id}>
                  {/* a click selects, a double click or Enter opens (his 2026-12-09); the cover is the book's own shape */}
                  <ContentCard file={{ id: book.id, name: book.title, icon: book.chapters.length > 1 ? 'book-open' : 'file-text', starred: !!starred?.[book.id] }}
                    selected={picked === book.id} onSelect={() => setPicked(book.id)} onOpen={() => navigate(book.href)}
                    onStar={() => setSettings((s) => ({ starred: { ...s.starred, [book.id]: !s.starred?.[book.id] } }))}
                    ratio={JACKET_RATIO} media={<Jacket book={book} width="fill" />}
                    meta={<><span>{book.call}</span>{book.chapters.length > 1 && <span>{book.chapters.length} chapters</span>}</>} />
                </div>
              ))}
            </CatalogGrid>
            </div>
          )
          : <Table variant="list" linkComponent={Link} rows={books} rowHref={(book) => book.href} columns={COLUMNS} sort={sort} dir={dir} onSort={onSort} className="px-[34px]" />}
    </FolioBrowser>
  )
}
