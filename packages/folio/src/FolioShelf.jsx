import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button, ContentCard, Input, Table } from '@kolkrabbi/kol-component'
import { BrowseBar, CatalogGrid, CatalogSearch } from '@kolkrabbi/kol-shell'
import { JACKET_RATIO, Jacket } from './parts.jsx'
import { VOLUMES, SHELVES, SUBSHELVES } from './shelf.js'
import { fmtDate } from './library.js'
import { Flags } from './Chrome.jsx'
import { sortRows } from './LibraryFront.jsx'
import { setSettings, useSettings, SORTS, ORDERS } from './settings.js'
import FolioBrowser, { useReading } from './Browser.jsx'
import { useFolioSearch } from './search.js'
import { isListedShelf } from './features.js'
import { BookRow, FolioShelfPhone } from './FolioPhone.jsx'
import { useNarrow } from './Shell.jsx'

const dateOf = (book) => (book.date ? (book.first && book.first.slice(0, 4) !== book.date.slice(0, 4) ? `${book.first.slice(0, 4)}–${book.date.slice(0, 4)}` : fmtDate(book.date)) : 'n.d.')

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

const CHAPTERS = [
  { header: 'Name', sortKey: 'title', render: (item) => <span className="truncate" title={item.title}>{item.title}</span> },
  { header: 'Book', width: 224, render: (item) => <span className="truncate text-oq-64">{item.book.title}</span> },
  { header: 'Shelf', sortKey: 'shelf', width: 128, phone: false, render: (item) => <span className="truncate text-oq-64">{item.subLabel ?? item.shelfLabel}</span> },
  { header: 'Date', sortKey: 'recent', width: 112, phone: false, render: (item) => <span className="truncate tabular-nums text-oq-64">{item.date ? fmtDate(item.date) : 'n.d.'}</span> },
]
const RESULT_COLUMNS = { books: COLUMNS.map((c) => ({ ...c, render: (item) => c.render(item.book) })), chapters: CHAPTERS }

function Results({ find }) {
  const navigate = useNavigate()
  const { libraryView, starred } = useSettings()
  const [picked, setPicked] = useState(null)
  const { results } = find
  const narrow = useNarrow()
  const chapters = results.tab === 'chapters'
  return (
    <CatalogSearch {...results} view={results.view ?? libraryView} columns={RESULT_COLUMNS} rowHref={(item) => item.href} linkComponent={Link}
      className="mobile:scroll-mt-60" onView={(view) => { setSettings({ libraryView: view }); results.onView(view) }}
      listing={narrow ? (items) => <div className="flex flex-col px-(--kol-phone-margin) pt-3">{items.map((item) => <BookRow key={item.id} book={item.book} title={item.title} sub={chapters ? `in ${item.book.title}` : `${item.shelfLabel}, ${dateOf(item.book)}`} starred={starred?.[item.book.id]} onClick={() => navigate(item.href)} />)}</div> : undefined}
      card={(item) => (
        <ContentCard file={{ id: item.id, name: item.title, icon: chapters || item.book.chapters.length < 2 ? 'file-text' : 'book-open', starred: !!starred?.[item.book.id] }}
          selected={picked === item.id} onSelect={() => setPicked(item.id)} onOpen={() => navigate(item.href)}
          onStar={chapters ? undefined : () => setSettings((s) => ({ starred: { ...s.starred, [item.id]: !s.starred?.[item.id] } }))}
          ratio={JACKET_RATIO} media={<Jacket book={item.book} width="fill" />}
          meta={chapters ? <span className="truncate">in {item.book.title}</span> : <><span>{item.call}</span>{item.book.chapters.length > 1 && <span>{item.book.chapters.length} chapters</span>}</>} />
      )} />
  )
}

export default function FolioShelf() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { libraryView: view = 'grid', librarySort: sort = 'recent', libraryDir: dir = 'desc', starred } = useSettings()
  const [picked, setPicked] = useState(null)
  const reading = useReading()
  const narrow = useNarrow()
  const shelf = SHELVES.find((s) => s.id === params.get('shelf')) ?? null
  const place = ['reading', 'starred'].includes(params.get('place')) ? params.get('place') : shelf?.id ?? 'all'
  const subs = shelf ? SUBSHELVES[shelf.id] ?? null : null
  const sub = subs?.some((x) => x.id === params.get('sub')) ? params.get('sub') : 'all'
  const everywhere = useFolioSearch()
  const scopeId = params.get('scope') ?? shelf?.id
  const here = useFolioSearch({ scope: scopeId ?? '' })
  const find = scopeId && here.mine && here.open ? here : everywhere
  const scopeLabel = SHELVES.find((s) => s.id === scopeId)?.label

  const placed = useMemo(() => {
    const list = place === 'reading' ? reading.map((r) => r.book) : place === 'starred' ? VOLUMES.filter((b) => starred?.[b.id]) : shelf ? VOLUMES.filter((b) => b.shelf === shelf.id) : VOLUMES
    return sub !== 'all' ? list.filter((b) => b.sub === sub) : list
  }, [place, shelf, sub, reading, starred])
  const types = useMemo(() => [...new Map(placed.filter((b) => b.type).map((b) => [b.type, b.typeLabel ?? b.type])).entries()].sort((a, b) => a[1].localeCompare(b[1])), [placed])
  const type = types.some(([t]) => t === params.get('kind')) ? params.get('kind') : 'all'
  const books = useMemo(() => {
    const list = type !== 'all' ? placed.filter((b) => b.type === type) : placed
    return place === 'reading' ? list : sortRows(list, sort, dir)
  }, [placed, type, place, sort, dir])
  const go = (next) => {
    const at = { place: ['reading', 'starred'].includes(place) ? place : undefined, shelf: shelf?.id, sub, kind: type, ...next }
    const kept = Object.fromEntries(Object.entries(at).filter(([, v]) => v && v !== 'all'))
    setParams(narrow && !Object.keys(kept).length ? { place: 'all' } : kept)
  }
  const filters = [
    ...(place === 'all' ? [{ id: 'shelf', label: 'Shelf', value: 'all', onChange: (v) => go({ shelf: v, sub: undefined }),
      options: [{ value: 'all', label: 'All shelves' }, ...SHELVES.filter((sh) => !isListedShelf(sh.id)).map((sh) => ({ value: sh.id, label: sh.label }))] }] : []),
    ...(subs ? [{ id: 'sub', label: 'Sub-shelf', value: sub, onChange: (v) => go({ sub: v }),
      options: [{ value: 'all', label: `All ${shelf.label.toLowerCase()}` }, ...subs.map((x) => ({ value: x.id, label: x.label }))] }] : []),
    ...(types.length ? [{ id: 'type', label: 'Type', value: type, onChange: (v) => go({ kind: v }),
      options: [{ value: 'all', label: 'All types' }, ...types.map(([value, label]) => ({ value, label }))] }] : []),
  ]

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

  const onSort = (key) => setSettings(key === sort ? { libraryDir: dir === 'asc' ? 'desc' : 'asc' } : { librarySort: key, libraryDir: key === 'recent' ? 'desc' : 'asc' })
  const title = place === 'reading' ? 'Continue reading' : place === 'starred' ? 'Starred' : shelf?.label ?? 'All books'
  const actions = (
    <>
      {scopeLabel && <Input type="search" size="md" placeholder={`Search ${scopeLabel}`} aria-label={`Search ${scopeLabel}`} className="w-72" {...here.bar} />}
      {import.meta.env.DEV && <Button variant="accent" size="xs" iconLeft="plus" onClick={() => navigate('/new')}>New document</Button>}
    </>
  )
  const sorting = { value: sort, options: SORTS, onChange: onSort, dir, orders: ORDERS[sort === 'recent' ? 'date' : 'text'], onDir: (d) => setSettings({ libraryDir: d }) }
  const empty = place === 'reading' ? 'Nothing in progress. A book you open and leave lands here.' : 'This shelf is empty.'
  if (narrow) {
    return (
      <FolioShelfPhone title={everywhere.open ? 'Search results' : title} scope={scopeId ?? place} books={books} dateOf={dateOf} controls={{ filters, sort: sorting }} empty={empty} results={everywhere.open && <Results find={find} />}
        field={scopeLabel && <Input type="search" size="md" placeholder={`Search ${scopeLabel}`} aria-label={`Search ${scopeLabel}`} className="w-full" {...here.bar} />} />
    )
  }
  if (everywhere.open) return <FolioBrowser place="search" crumbs={[...(scopeId && find === here ? [scopeLabel] : []), 'Search results']} actions={actions}><Results find={find} /></FolioBrowser>

  return (
    <FolioBrowser place={place} crumbs={[title]} actions={actions}>
      <BrowseBar count={`${books.length} ${books.length === 1 ? 'book' : 'books'}`}
        filters={filters}
        sort={sorting}
        view={view} onView={(v) => setSettings({ libraryView: v })} />
      {!books.length
        ? <p className="kol-ui-body px-8 pt-8 text-oq-64">{empty}</p>
        : view === 'grid'
          ? (
            <div className="contents" onClick={(e) => { if (!e.target.closest('[data-file-card]')) setPicked(null) }}>
            <CatalogGrid browser>
              {books.map((book) => (
                <div key={book.id} data-book={book.id}>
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
