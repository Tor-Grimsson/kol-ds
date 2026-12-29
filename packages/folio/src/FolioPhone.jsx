import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, Menu, MobileLargeTitle, Progress } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CatalogHome, HomeSections, PhoneChips, PhoneListRow, PhonePage, PhoneRow, PhoneScreen, PhoneSection, PhoneStrip, PhoneWindowRail } from '@kolkrabbi/kol-shell'
import { useReading } from './Browser.jsx'
import { useShell } from './Shell.jsx'
import { accountOf, addressOf, isListedShelf, listedPlaces, ownPlaces, phonePlaces } from './features.js'
import { fmtDate } from './library.js'
import { ORDER } from './LibraryFront.jsx'
import { Jacket } from './parts.jsx'
import { useSettings } from './settings.js'
import { SHELVES, VOLUMES } from './shelf.js'

const LIST = 'flex flex-col px-(--kol-phone-margin)'
const glyph = (name) => <span className="flex text-oq-64"><IconLoader name={name} size={24} /></span>
const line = (text) => <span className="block truncate">{text}</span>

function CoverStrip({ cards }) {
  return (
    <PhoneStrip>
      {cards.map((c) => (
        <button key={c.id} type="button" data-phone-cover={c.id} onClick={c.onClick} className="flex w-[132px] shrink-0 flex-col gap-1 text-left outline-none active:opacity-70">
          <Jacket book={c.book} width={132} />
          <span className="kol-ui-help mt-1 w-full truncate text-surface-on-primary" data-name>{c.name}</span>
          <span className="kol-ui-help w-full truncate text-oq-64">{c.sub}</span>
        </button>
      ))}
    </PhoneStrip>
  )
}

/**
 * FolioHomePhone: the library at `/` on mobile. The large title with search and More beside it, then what is being read
 * and what is new as strips of covers, the shelves as a list, and the places the bar at the foot has no room for.
 */
export function FolioHomePhone() {
  const navigate = useNavigate()
  const reading = useReading()
  const { starred } = useSettings()
  const { openSearch, openSettings } = useShell()
  const newest = VOLUMES.filter((b) => b.date && b.shelf !== 'reference').sort((a, b) => ORDER.recent(b, a)).slice(0, 12)
  const stars = VOLUMES.filter((b) => starred?.[b.id]).length
  const { menu = [], name } = accountOf() ?? {}
  const bar = phonePlaces().map((p) => p.path)
  const pages = [...ownPlaces(), ...listedPlaces()].filter((p) => !p.shelf && !bar.includes(addressOf(p)))
  const row = ({ to, icon, label, count }) => <PhoneRow key={to} title={label} lead={glyph(icon)} end={count} onClick={() => navigate(to)} />
  const chapterOf = (r) => r.book.chapters.find((d) => d.key === r.key) ?? r.book.chapters[0]
  return (
    <PhonePage title="Library" bleed data-folio-home end={(
      <>
        <Button variant="ghost" iconOnly="search" aria-label="Search" onClick={openSearch} />
        <Menu aria-label="More" size="lg" align="end" onSelect={(r) => r.run?.()}
          groups={[
            [...(import.meta.env.DEV ? [{ label: 'New document', icon: 'plus', run: () => navigate('/new') }] : []), { label: 'Settings', icon: 'nav-settings', run: openSettings }],
            ...(menu.length ? [{ title: name, rows: menu.map(({ label, icon, onPress }) => ({ label, icon, run: onPress })) }] : []),
          ]}
          trigger={({ open, props }) => <Button variant="ghost" iconOnly="more" aria-label="More" aria-expanded={open} {...props} />} />
      </>
    )}>
      <HomeSections phone sections={[
        ...(reading.length ? [{ title: 'Continue reading', count: reading.length, more: { onClick: () => navigate('/?place=reading') },
          content: <CoverStrip cards={reading.slice(0, 12).map((r) => ({ id: r.book.id, book: r.book, name: r.book.chapters.length > 1 ? chapterOf(r).chapter : r.book.title, sub: `${Math.round(r.pct)}%`, onClick: () => navigate(`${chapterOf(r).href}#resume`) }))} /> }] : []),
        ...(newest.length ? [{ title: 'Fresh on the shelf',
          content: <CoverStrip cards={newest.map((b) => ({ id: b.id, book: b, name: b.title, sub: fmtDate(b.date), onClick: () => navigate(b.href) }))} /> }] : []),
        { title: 'Shelves', content: (
          <div className={LIST} data-folio-shelves>
            {[
              { to: '/?place=all', icon: 'library', label: 'All books', count: VOLUMES.length },
              ...(stars ? [{ to: '/?place=starred', icon: 'star', label: 'Starred', count: stars }] : []),
              ...SHELVES.filter((s) => !isListedShelf(s.id)).map((s) => ({ to: `/?shelf=${s.id}`, icon: 'folder', label: s.label, count: VOLUMES.filter((b) => b.shelf === s.id).length })),
            ].map(row)}
          </div>
        ) },
        ...(pages.length ? [{ title: 'Pages', content: <div className={LIST}>{pages.map((p) => row({ to: addressOf(p), icon: p.icon ?? 'file', label: p.label }))}</div> }] : []),
      ]} />
    </PhonePage>
  )
}

export function BookRow({ book, title = book.title, sub, starred, onClick }) {
  return (
    <PhoneRow data-book={book.id} title={title} sub={sub} lead={<Jacket book={book} width={28} />} onClick={onClick}
      end={starred && <span className="flex text-(--kol-status-starred)"><IconLoader name="star-solid" size={16} /></span>} />
  )
}

/** FolioShelfPhone: a shelf, or what a search found, on mobile: CatalogHome's phone page with each book as its cover, its name and its date. */
export function FolioShelfPhone({ title, scope, field, controls, books, dateOf, empty, results }) {
  const navigate = useNavigate()
  const { starred } = useSettings()
  return (
    <CatalogHome title={line(title)} scope={scope} lead={field} controls={results ? undefined : controls} list={() => results || (books.length
      ? (
        <div className={LIST} data-home-list>
          {books.map((b) => (
            <BookRow key={b.id} book={b} sub={[dateOf(b), b.chapters.length > 1 && `${b.chapters.length} chapters`].filter(Boolean).join(', ')} starred={starred?.[b.id]} onClick={() => navigate(b.href)} />
          ))}
        </div>
      )
      : <p className="kol-ui-body m-0 px-(--kol-phone-margin) text-oq-64">{empty}</p>)} />
  )
}

/** FolioPagePhone: one of Folio's plain pages on mobile: the large title and the page in one column. */
export function FolioPagePhone({ title, children }) {
  return <PhonePage title={line(title)}>{children}</PhonePage>
}

const flat = (list = []) => list.flatMap((p) => [p, ...flat(p.children)])

/**
 * FolioPlacePhone: a place on mobile, Folio's own or the host's: the place's name as the large title, the pages under it as
 * one row of pills, then the page, which keeps the phone's margin itself.
 */
export function FolioPlacePhone({ place, trail, children }) {
  const navigate = useNavigate()
  const at = useRef(null)
  const { pathname } = useLocation()
  const last = trail.at(-1)
  const open = last && (trail.length > 1 || last.path === pathname) ? last.path : null
  useLayoutEffect(() => { at.current?.closest('[data-phone-page]')?.scrollTo(0, 0) }, [pathname])
  const root = trail[0] ?? place
  const pages = [...new Map(flat(root.children).map((p) => [addressOf(p), p])).entries()]
  return (
    <PhonePage title={line(root.label)} bleed>
      <div ref={at} data-folio-page>
        {pages.length > 1 && <PhoneChips ariaLabel={root.label} chips={pages.map(([value, p]) => ({ value, label: p.label }))} value={open} onChange={navigate} />}
        {children}
      </div>
    </PhonePage>
  )
}

/**
 * FolioDocumentPhone: a document on mobile: a title bar with the way back to the shelf and the page's own name, the text in
 * one column, and Contents in the rail from the foot. FolioDocument hands it what it has read.
 */
export function FolioDocumentPhone({ book, doc, ebook, scroller, eyebrow, title, lede, meta, langs, lead, body, footnotes, related, prev, next, headings, onHeading, more, through, notes, onRemoveNote, originals, tags, children }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [to, setTo] = useState(null)
  useEffect(() => { if (to && !open) { setTo(null); onHeading(to) } }, [to, open, onHeading])
  const name = ebook ? 'Contents' : 'In this article'
  const leave = (go) => () => { setOpen(false); go() }
  const chapters = headings.map((h) => <PhoneListRow key={h.id} label={h.text} data-heading={h.id} onClick={() => { setOpen(false); setTo(h.id) }} />)
  return (
    <PhoneScreen data-folio-document={doc.key} bar={{
      title: <span className="block truncate px-9">{ebook ? doc.chapter : title && doc.title}</span>,
      start: 'back', onStart: () => navigate(`/?shelf=${book.shelf}`),
      end: <button type="button" aria-label={name} aria-expanded={open} onClick={() => setOpen(true)} className="flex size-11 items-center justify-center outline-none active:opacity-70"><IconLoader name="text-align-left" size={20} /></button>,
      more,
    }}>
      <div ref={(el) => { scroller.current = el?.closest('[data-phone-screen-body]') ?? null }} className="flex flex-col pb-[max(16px,var(--kol-safe-bottom))]">
        <header className="flex flex-col gap-2 px-(--kol-phone-margin) pt-2 pb-6">
          <div className="kol-ui-help text-oq-64">{eyebrow}</div>
          {title && <MobileLargeTitle className="whitespace-normal! break-words">{title}</MobileLargeTitle>}
          {lede && <p className="m-0 text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight)] text-oq-64">{lede}</p>}
          {meta}
          {langs}
        </header>
        <div className="px-(--kol-phone-margin)">
          {lead}
          <article data-markdown="docs" data-reader-text data-type-free className="flex w-full flex-col">{body}</article>
          {footnotes && footnotes(() => setOpen(true))}
        </div>
        {(prev || next) && (
          <nav aria-label="Previous and next" className={`${LIST} pt-8`}>
            {prev && <PhoneRow title={prev.title} sub={prev.label} lead={glyph('arrow-left')} onClick={() => navigate(prev.href)} />}
            {next && <PhoneRow title={next.title} sub={next.label} lead={glyph('arrow-right')} onClick={() => navigate(next.href)} />}
          </nav>
        )}
        {related.length > 0 && (
          <div data-part="related">
            <PhoneSection title="Stay a little longer">
              <div className={LIST}>{related.map((b) => <PhoneRow key={b.id} data-related={b.href} title={b.title} sub={b.shelfLabel} lead={<Jacket book={b} width={28} />} onClick={() => navigate(b.href)} />)}</div>
            </PhoneSection>
          </div>
        )}
      </div>
      {open && (
        <PhoneWindowRail title={name} onClose={() => setOpen(false)} flush>
          {ebook ? (
            <>
              {book.chapters.map((c) => <PhoneListRow key={c.key} label={c.chapter} lit={c === doc} onClick={leave(() => { if (c !== doc) navigate(c.href) })} />)}
              <div className="flex flex-col gap-2 px-(--kol-phone-margin) pt-4">
                <p className="kol-ui-help m-0 flex justify-between text-oq-64"><span>Through the book</span><span className="tabular-nums text-surface-on-primary">{through}%</span></p>
                <Progress value={through} ariaLabel="Through the book" />
              </div>
              {chapters.length > 0 && <PhoneSection title="On this page">{chapters}</PhoneSection>}
            </>
          ) : chapters}
          {notes.length > 0 && (
            <PhoneSection title="Reading notes" count={notes.length}>
              {notes.map((h, n) => (
                <div key={h.at} className="flex items-center gap-3 px-(--kol-phone-margin)">
                  <p className="kol-ui-body m-0 min-w-0 flex-1 text-surface-on-primary">{h.text}</p>
                  <Button variant="ghost" iconOnly="x" aria-label="Remove the highlight" onClick={() => onRemoveNote(n)} className="shrink-0" />
                </div>
              ))}
            </PhoneSection>
          )}
          {originals.length > 0 && <PhoneSection title="Originals">{originals.map((o) => <PhoneListRow key={o.label} icon={o.icon} label={o.label} onClick={leave(o.onClick)} />)}</PhoneSection>}
          {tags.length > 0 && <PhoneSection title="Tags"><PhoneChips ariaLabel="Tags" chips={tags.map((t) => ({ value: t, label: t }))} onChange={(t) => navigate(`/?q=${encodeURIComponent(t)}`)} /></PhoneSection>}
        </PhoneWindowRail>
      )}
      {children}
    </PhoneScreen>
  )
}
