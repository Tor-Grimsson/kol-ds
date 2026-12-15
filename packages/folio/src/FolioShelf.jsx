import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button, ButtonGroup, ContentCard, Dropdown, Input, Menu, Table } from '@kolkrabbi/kol-component'
import { CatalogGrid, CatalogSearch } from '@kolkrabbi/kol-shell'
import { JACKET_RATIO, Jacket } from './parts.jsx'
import { VOLUMES, SHELVES, SUBSHELVES } from './shelf.js'
import { fmtDate } from './library.js'
import { Flags } from './Chrome.jsx'
import { sortRows } from './LibraryFront.jsx'
import { setSettings, useSettings, SORTS, ORDERS } from './settings.js'
import FolioBrowser, { useReading } from './Browser.jsx'
import { useFolioSearch } from './search.js'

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
  const chapters = results.tab === 'chapters'
  return (
    <CatalogSearch {...results} view={results.view ?? libraryView} columns={RESULT_COLUMNS} rowHref={(item) => item.href} linkComponent={Link}
      onView={(view) => { setSettings({ libraryView: view }); results.onView(view) }}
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
  const shelf = SHELVES.find((s) => s.id === params.get('shelf')) ?? null
  const place = ['reading', 'starred'].includes(params.get('place')) ? params.get('place') : shelf?.id ?? 'all'
  const subs = shelf ? SUBSHELVES[shelf.id] ?? null : null
  const sub = subs?.some((x) => x.id === params.get('sub')) ? params.get('sub') : 'all'
  const everywhere = useFolioSearch()
  const scopeId = params.get('scope') ?? shelf?.id
  const here = useFolioSearch({ scope: scopeId ?? '' })
  const find = scopeId && here.mine && here.open ? here : everywhere
  const scopeLabel = SHELVES.find((s) => s.id === scopeId)?.label

  const books = useMemo(() => {
    let list = place === 'reading' ? reading.map((r) => r.book) : place === 'starred' ? VOLUMES.filter((b) => starred?.[b.id]) : shelf ? VOLUMES.filter((b) => b.shelf === shelf.id) : VOLUMES
    if (sub !== 'all') list = list.filter((b) => b.sub === sub)
    return place === 'reading' ? list : sortRows(list, sort, dir)
  }, [place, shelf, sub, sort, dir, reading, starred])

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
      {scopeLabel && <Input size="md" preset="rail" iconLeft="search" placeholder={`Search ${scopeLabel}`} aria-label={`Search ${scopeLabel}`} className="kol-search-field w-72 max-md:w-40" {...here.bar} />}
      {import.meta.env.DEV && <Button tone="accent" size="sm" iconLeft="plus" onClick={() => navigate('/new')} className="max-md:hidden">New document</Button>}
    </>
  )
  if (everywhere.open) return <FolioBrowser place="search" crumbs={[...(scopeId && find === here ? [scopeLabel] : []), 'Search results']} actions={actions}><Results find={find} /></FolioBrowser>

  return (
    <FolioBrowser place={place} crumbs={[title]} actions={actions}>
      <div className="mt-5 flex h-6 shrink-0 items-center justify-end gap-2 px-[34px] max-md:h-auto max-md:flex-wrap max-md:px-4" data-browser-list-row>
        <span className="kol-ui-help mr-auto text-oq-64">{books.length} {books.length === 1 ? 'book' : 'books'}</span>
        {subs && <Dropdown size="sm" ariaLabel="Sub-shelf" value={sub} onChange={(v) => setParams(v === 'all' ? { shelf: shelf.id } : { shelf: shelf.id, sub: v })}
          options={[{ value: 'all', label: `All ${shelf.label.toLowerCase()}` }, ...subs.map((x) => ({ value: x.id, label: x.label }))]} />}
        <Dropdown fused={false} size="sm" ariaLabel="Sort" value={sort} options={SORTS}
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
        ? <p className="kol-ui-body px-8 pt-8 text-oq-64">{place === 'reading' ? 'Nothing in progress. A book you open and leave lands here.' : 'This shelf is empty.'}</p>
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
