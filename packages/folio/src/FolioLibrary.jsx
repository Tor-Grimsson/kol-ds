import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge, Button, Input, MenuDropdown, Pagination, Table, TabsRow } from '@kolkrabbi/kol-component'
import { Jacket } from './parts.jsx'
import { VOLUMES, SHELVES } from './shelf.js'
import { fmtDate } from './library.js'
import { FEATURED, FRAUNCES, LandingHero, ORDER, SHELF_IMAGES } from './LibraryFront.jsx'
import { useReading } from './Browser.jsx'
import { isListedShelf } from './features.js'

const FRESH = 6
const FRESH_PAGES = 8
const PER_PAGE = 20
const FEATURED_PAGE = 6
const pad = (n) => String(n).padStart(2, '0')

const Apart = ({ parts, className = '', ...rest }) => (
  <span {...rest} className={`inline-flex flex-wrap gap-x-[1.5ch] ${className}`.trim()}>{parts.filter(Boolean).map((p, i) => <span key={i}>{p}</span>)}</span>
)

function Heading({ n, title, sub, end }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="flex min-w-0 items-baseline gap-4">
        <span className="kol-ui-help tabular-nums text-oq-64">{n}</span>
        <h2 className="kol-reader-section">{title}</h2>
        {sub && <span className="kol-ui-help text-oq-64 max-md:hidden">{sub}</span>}
      </div>
      {end}
    </div>
  )
}

const hasPdf = (book) => book.originals.some((f) => /\.pdf$/i.test(f.key))

function Watercooler() {
  const navigate = useNavigate()
  const [image] = useState(() => SHELF_IMAGES[Math.floor(Math.random() * SHELF_IMAGES.length)])
  const [page, setPage] = useState(0)
  const pages = Math.ceil(FEATURED.length / FEATURED_PAGE)
  return (
    <div data-theme="light" className="flex flex-col gap-16 bg-surface-primary px-(--kol-shell-page-pad) pb-12 pt-16 text-(--kol-surface-on-primary)">
      <LandingHero
        headline={<h1 data-part="front-watercooler" className="text-[clamp(32px,6vw,72px)] leading-none" style={FRAUNCES}>
          <span className="font-black">WATERCOOLER</span><br />
          <span className="font-normal italic">Library of </span><span className="font-bold italic">tortoro</span>
        </h1>}
        media={<img data-part="front-pile" src={image} alt="Books, leaning and stacked, an open book among them" className="block h-auto max-h-[40vh] w-auto max-w-[min(100%,var(--kol-content-panel))] object-contain" />}
        body={<p data-part="front-line" className="text-[clamp(16px,2.2vw,28px)] italic leading-none" style={FRAUNCES}>Library of Internal behaviour, workplace etiquette &amp; watercooler romance</p>} />
      <section data-part="front-featured" aria-label="Featured stories" className="flex flex-col gap-4">
        <div className="flex items-end justify-between border-b border-folio-rule pb-2">
          <h2 className="kol-sans-heading-05">Featured stories</h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="xs" iconOnly="arrow-left" aria-label="Previous" disabled={page === 0} onClick={() => setPage(page - 1)} />
            <Button variant="ghost" size="xs" iconOnly="arrow-right" aria-label="Next" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} />
          </div>
        </div>
        <div className="grid grid-cols-6 gap-4 max-md:grid-cols-2">
          {FEATURED.slice(page * FEATURED_PAGE, page * FEATURED_PAGE + FEATURED_PAGE).map((b) => (
            <Link key={b.id} to={b.href} data-featured={b.id} className="group flex min-w-0 flex-col gap-2" onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); navigate(b.href) }}>
              <Jacket book={b} width="fill" />
              <span className="kol-sans-heading-04 truncate group-hover:underline">{b.title}</span>
              <span className="kol-ui-help text-oq-64">{[b.shelfLabel, b.date?.slice(0, 4)].filter(Boolean).join(', ')}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Spines({ shelves }) {
  const max = Math.max(1, ...shelves.map((s) => s.count))
  return (
    <div data-part="library-spines" aria-hidden className="flex h-[120px] items-end gap-3">
      {shelves.map((s) => (
        <div key={s.id} title={s.label} className="w-12 max-md:w-6" style={{ height: `${Math.max(6, (s.count / max) * 100)}%`, background: `repeating-linear-gradient(to bottom, ${s.colours.bg} 0 10px, ${s.colours.paper} 10px 18px)` }} />
      ))}
    </div>
  )
}

function ContinueCard({ book, docKey }) {
  const navigate = useNavigate()
  const doc = book.chapters.find((d) => d.key === docKey) ?? book.chapters[0]
  return (
    <div data-part="continue-card" className="flex min-w-0 flex-1 items-center gap-6 bg-folio-surface p-6">
      <Link to={`${doc.href}#resume`} aria-hidden tabIndex={-1}><Jacket book={book} width={132} /></Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Apart parts={[book.shelfLabel.toUpperCase(), book.code]} className="kol-ui-help text-oq-64" />
        <p className="kol-reader-book truncate">{book.chapters.length > 1 ? doc.chapter : book.title}</p>
        <Apart parts={[book.langs.join(', '), fmtDate(book.date) || 'n.d.']} className="kol-ui-label" />
        <Apart parts={book.callParts} className="kol-ui-help tabular-nums text-oq-64" />
        <span className="pt-2"><Button variant="primary" size="sm" iconRight="arrow-right" onClick={() => navigate(`${doc.href}#resume`)}>Continue reading</Button></span>
      </div>
    </div>
  )
}

const COLUMNS = [
  { header: 'Title', render: (book) => (
    <span className="flex min-w-0 flex-1 items-center gap-4">
      <Jacket book={book} width={28} />
      <span className="min-w-0 flex-1 truncate underline decoration-1 underline-offset-2">{book.title}</span>
    </span>
  ) },
  { header: 'Call number', width: 240, phone: false, render: (book) => <Apart parts={book.callParts} className="tabular-nums text-oq-64" /> },
  { header: 'Class', width: 112, render: (book) => <span className="truncate text-oq-64">{book.shelfLabel}</span> },
  { header: 'Origin', width: 144, phone: false, render: (book) => <span className="truncate text-oq-64">{book.origin || 'None'}</span> },
  { header: 'Original', width: 96, render: (book) => (
    <span data-part="all-original">{hasPdf(book) ? <Badge variant="secondary" size="sm">PDF</Badge> : <span className="kol-ui-help text-oq-48">TEXT ONLY</span>}</span>
  ) },
]

/**
 * FolioLibrary: Folio's front at `/`, built to his pictures (docs/documentation/09-apps/01-folio/10-design-reference.md):
 * the Watercooler head, then The Library with its four numbered sections and its foot. Every part carries its `data-part`;
 * parts.check.mjs fails when one goes missing.
 */
export default function FolioLibrary() {
  const reading = useReading()
  const [q, setQ] = useState('')
  const [lang, setLang] = useState('all')
  const [origin, setOrigin] = useState('all')
  const [shelf, setShelf] = useState('all')
  const [fresh, setFresh] = useState(0)
  const [page, setPage] = useState(1)

  const shelves = useMemo(() => SHELVES.filter((s) => s.id !== 'reference' && !isListedShelf(s.id)).map((s) => {
    const books = VOLUMES.filter((b) => b.shelf === s.id)
    return { ...s, count: books.length, colours: books[0]?.colours ?? { bg: 'var(--kol-ui-line)', paper: 'transparent' } }
  }).filter((s) => s.count > 0), [])
  const library = useMemo(() => VOLUMES.filter((b) => shelves.some((s) => s.id === b.shelf)), [shelves])
  const desk = useMemo(() => VOLUMES.filter((b) => b.shelf === 'reference').flatMap((b) => b.chapters), [])
  const langs = useMemo(() => [...new Set(library.flatMap((b) => b.langs))].sort(), [library])
  const origins = useMemo(() => [...new Set(library.map((b) => b.origin).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'is')), [library])

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase()
    return library.filter((b) => (shelf === 'all' || b.shelf === shelf) && (lang === 'all' || b.langs.includes(lang)) && (origin === 'all' || b.origin === origin)
      && (!words || b.title.toLowerCase().includes(words) || String(b.call).toLowerCase().includes(words)))
  }, [library, q, lang, origin, shelf])
  const byCall = useMemo(() => [...shown].sort(ORDER.call), [shown])
  const newest = useMemo(() => shown.filter((b) => b.date).sort((a, b) => ORDER.recent(b, a)), [shown])
  const freshPages = Math.max(1, Math.min(FRESH_PAGES, Math.ceil(newest.length / FRESH)))
  const pages = Math.max(1, Math.ceil(byCall.length / PER_PAGE))
  const at = Math.min(page, pages)
  const rows = byCall.slice((at - 1) * PER_PAGE, at * PER_PAGE)
  const inProgress = reading.filter((r) => library.includes(r.book)).slice(0, 2)
  const filter = (set) => (v) => { set(v); setPage(1); setFresh(0) }

  return (
    <div className="flex flex-col">
      <Watercooler />
      <div className="flex flex-col gap-16 px-(--kol-shell-page-pad) pb-12 pt-16">
        <header className="flex flex-col gap-8">
          <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start">
            <div className="flex min-w-0 flex-col gap-4">
              <Apart parts={['KOLKRABBI', "THE STUDIO'S DOCUMENTS"]} className="kol-ui-help text-oq-64" data-part="library-eyebrow" />
              <h1 data-part="library-title" className="kol-reader-title">The Library</h1>
              <p data-part="library-intro" className="kol-ui-body text-oq-80">Every document the studio keeps, shelved by what it is.</p>
            </div>
            <div className="flex items-end gap-6">
              <Spines shelves={shelves} />
              <p data-part="library-count" className="flex flex-col gap-1">
                <span data-count={library.length} className="kol-reader-figure tabular-nums">{library.length}</span>
                <span className="kol-ui-help text-oq-64">documents &amp; counting</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 max-md:flex-col max-md:items-stretch">
            <span data-part="library-search" className="min-w-0 flex-1">
              <Input type="search" size="md" iconLeft="search" placeholder="Search by title or call number" aria-label="Search by title or call number" value={q} onChange={(e) => filter(setQ)(e.target.value)} />
            </span>
            <span data-part="library-languages" className="w-64 max-md:w-full">
              <MenuDropdown size="md" className="w-full" ariaLabel="Language" value={lang} onChange={filter(setLang)} options={[{ value: 'all', label: 'All languages' }, ...langs.map((l) => ({ value: l, label: l }))]} />
            </span>
            <span data-part="library-origins" className="w-64 max-md:w-full">
              <MenuDropdown size="md" className="w-full" ariaLabel="Origin" value={origin} onChange={filter(setOrigin)} options={[{ value: 'all', label: 'All origins' }, ...origins.map((o) => ({ value: o, label: o }))]} />
            </span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <div data-part="library-shelves" data-total={shelves.reduce((n, s) => n + s.count, 0)} className="min-w-0 flex-1">
              <TabsRow variant="underline" type="sans" size="md" ariaLabel="Shelves" value={shelf} onChange={filter(setShelf)}
                tabs={[{ id: 'all', label: `All documents ${library.length}` }, ...shelves.map((s) => ({ id: s.id, label: `${s.label} ${s.count}` }))]} />
            </div>
            <p data-part="library-shelved" className="kol-ui-help pb-2 text-oq-64 max-md:hidden">Shelved by call number.</p>
          </div>
        </header>

        {inProgress.length > 0 && (
          <section data-part="section-continue" className="flex flex-col gap-6">
            <Heading n="01" title="Pick up where you left off" end={<span className="kol-ui-help text-oq-64">{inProgress.length} drafts in progress</span>} />
            <div className="flex gap-6 max-md:flex-col">
              {inProgress.map((r) => <ContinueCard key={r.book.id} book={r.book} docKey={r.key} />)}
              {inProgress.length === 1 && <div className="flex-1 max-md:hidden" />}
            </div>
          </section>
        )}

        {newest.length > 0 && (
          <section data-part="section-fresh" className="flex flex-col gap-6">
            <Heading n="02" title="Fresh on the shelf" sub="The newest by date" end={(
              <div data-part="fresh-pager" className="flex items-center gap-2">
                <span className="kol-ui-help tabular-nums text-oq-64">{pad(fresh + 1)} / {pad(freshPages)}</span>
                <Button variant="ghost" size="sm" iconOnly="arrow-left" aria-label="Previous" disabled={fresh === 0} onClick={() => setFresh(fresh - 1)} />
                <Button variant="primary" size="sm" iconOnly="arrow-right" aria-label="Next" disabled={fresh >= freshPages - 1} onClick={() => setFresh(fresh + 1)} />
              </div>
            )} />
            <div className="grid grid-cols-6 gap-6 max-lg:grid-cols-3 max-md:grid-cols-2">
              {newest.slice(fresh * FRESH, fresh * FRESH + FRESH).map((b) => (
                <Link key={b.id} to={b.href} className="group flex min-w-0 flex-col gap-3">
                  <Jacket book={b} width="fill" />
                  <span className="flex flex-col gap-1">
                    <span className="kol-reader-shelf line-clamp-2 group-hover:underline">{b.title}</span>
                    <Apart parts={[b.shelfLabel, b.code]} className="kol-ui-label" />
                    <Apart parts={[fmtDate(b.date), b.langs.join(', ') || 'No language']} className="kol-ui-help tabular-nums text-oq-64" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section data-part="section-all" className="flex flex-col gap-6">
          <Heading n="03" title="All documents" sub={`${byCall.length} titles, in call-number order`} />
          <div data-part="all-table">
            <Table variant="list" linkComponent={Link} rows={rows} rowHref={(b) => b.href} rowKey={(b) => b.id} columns={COLUMNS} />
          </div>
          <div data-part="all-pages" className="flex items-center justify-between gap-6 max-md:flex-col">
            <span className="kol-ui-help tabular-nums text-oq-64">Showing {byCall.length ? (at - 1) * PER_PAGE + 1 : 0}-{(at - 1) * PER_PAGE + rows.length} of {byCall.length}</span>
            <Pagination page={at} count={pages} onChange={setPage} siblings={4} />
          </div>
        </section>

        {desk.length > 0 && (
          <section data-part="section-desk" className="flex flex-col gap-6">
            <Heading n="04" title="Reference desk" sub="The founder registry, the card index behind the shelves" />
            <div className="grid grid-cols-4 gap-px max-lg:grid-cols-2">
              {desk.map((d, i) => (
                <Link key={d.key} to={d.href} data-part="desk-card" className="group flex flex-col gap-3 bg-folio-surface p-6">
                  <span className="kol-ui-help tabular-nums text-oq-64">CARD {pad(i + 1)}</span>
                  <span className="kol-reader-shelf group-hover:underline">{d.chapter ?? d.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <footer data-part="library-foot" className="flex items-center justify-between gap-6 border-t border-folio-rule pt-6">
          <Apart parts={['Kolkrabbi', 'The Library']} className="kol-ui-body" />
          <span className="kol-ui-help text-oq-64">SHELVED BY WHAT IT IS</span>
        </footer>
      </div>
    </div>
  )
}
