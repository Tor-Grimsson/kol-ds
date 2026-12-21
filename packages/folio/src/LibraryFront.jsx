import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, TabsRow, useDragResize } from '@kolkrabbi/kol-component'
import { VOLUMES } from './shelf.js'
import { Jacket } from './parts.jsx'

export const SHELF_IMAGES = ['/samples/shelves/shelf-1.webp', '/samples/shelves/shelf-2.webp', '/samples/shelves/shelf-3.webp']
export const FRAUNCES = { fontFamily: "'Fraunces', serif", fontVariationSettings: '"SOFT" 0, "WONK" 1' }

export const FEATURED = [...VOLUMES].sort((a, b) => Number(Boolean(b.chapters[0]?.own?.featured)) - Number(Boolean(a.chapters[0]?.own?.featured)) || (b.date || '').localeCompare(a.date || '')).slice(0, 12)
export const PAGE = 4
const RAIL_BAR = 44
const jacketWidth = () => Math.round(Math.min(168.75, Math.max(100, (typeof innerHeight === 'number' ? innerHeight : 900) * 0.21 * (201.33 / 281.862))))

export const SORTS = [{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }, { value: 'shelf', label: 'Shelf' }]
export const ORDER = {
  recent: (a, b) => (a.date || '').localeCompare(b.date || ''),
  title: (a, b) => a.title.localeCompare(b.title, 'is'),
  call: (a, b) => String(a.call ?? '').localeCompare(String(b.call ?? ''), 'is', { numeric: true }),
  shelf: (a, b) => String(a.subLabel ?? a.shelfLabel ?? '').localeCompare(String(b.subLabel ?? b.shelfLabel ?? ''), 'is'),
}
export const sortRows = (rows, sort, dir = sort === 'recent' ? 'desc' : 'asc') => {
  const by = ORDER[sort]
  if (!by) return rows
  const out = [...rows].sort(by)
  return dir === 'desc' ? out.reverse() : out
}

export default function LibraryFront({ sort, onSort }) {
  const navigate = useNavigate()
  const [image] = useState(() => SHELF_IMAGES[Math.floor(Math.random() * SHELF_IMAGES.length)])
  const [page, setPage] = useState(0)
  const pages = Math.ceil(FEATURED.length / PAGE)
  const [jacket, setJacket] = useState(() => jacketWidth())
  useEffect(() => { const on = () => setJacket(jacketWidth()); addEventListener('resize', on); return () => removeEventListener('resize', on) }, [])
  const railRef = useRef(null)
  useLayoutEffect(() => {
    const r = document.documentElement
    r.style.setProperty('--kol-library-featured-open', `${Math.round(RAIL_BAR + 16 + jacket * (281.862 / 201.33) + 24)}px`)
    try { localStorage.setItem('kol-library-featured', 'collapsed') } catch {   }
  }, [jacket])
  useEffect(() => () => { const r = document.documentElement; r.removeAttribute('data-library-featured'); r.style.removeProperty('--kol-library-featured-open'); r.style.removeProperty('--kol-library-featured-h') }, [])
  const { grabProps } = useDragResize(railRef, { token: 'kol-library-featured', side: 'bottom', defaultCollapsed: true })
  const open = (b) => navigate(b.href)
  return (
    <div className="flex h-full flex-col gap-[3vh] overflow-hidden px-[var(--kol-shell-page-pad)]">
      <LandingHero className="-mx-(--kol-shell-page-pad) min-h-0 flex-1 justify-center px-(--kol-shell-page-pad) pb-[3vh] pt-[5vh]"
        headline={<h1 className="shrink-0 text-[clamp(32px,min(6vw,7.5vh),72px)] leading-none" style={FRAUNCES}>
          <span className="font-black">WATERCOOLER</span><br />
          <span className="font-normal italic">Library of </span><span className="font-bold italic">tortoro</span>
        </h1>}
        media={<img src={image} alt="Books, leaning and stacked, an open book among them" className="block h-auto min-h-0 w-auto max-w-[min(100%,var(--kol-content-panel))] object-contain" />}
        body={<p className="text-[clamp(16px,min(2.2vw,3vh),28px)] italic leading-none" style={FRAUNCES}>Library of Internal behaviour, workplace etiquette &amp; watercooler romance</p>}
      />

      <div ref={railRef} className="kol-library-featured relative -mr-[var(--kol-shell-page-pad)] shrink-0">
      <div {...grabProps} className="kol-rail-grab kol-rail-grab--top" aria-label="Show or hide the featured books" />
      <section aria-label="Featured stories" className="flex h-full flex-col gap-4 overflow-hidden">
        <div className="mr-[var(--kol-shell-page-pad)] flex shrink-0 items-end justify-between border-b border-folio-rule pb-2" style={{ height: RAIL_BAR }}>
          <h2 className="kol-sans-heading-05">Featured stories</h2>
          <div className="flex gap-2">
            <Button variant="ghost" size="xs" iconOnly="arrow-left" aria-label="Previous" disabled={page === 0} onClick={() => setPage(page - 1)} />
            <Button variant="ghost" size="xs" iconOnly="arrow-right" aria-label="Next" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} />
          </div>
        </div>
        <div className="flex gap-4 transition-transform duration-300" style={{ transform: `translateX(-${page * PAGE * (jacket + 16)}px)` }}>
          {FEATURED.map((b, i) => (
            <a key={b.id} href={b.href} data-featured={b.id} aria-hidden={i < page * PAGE || undefined} tabIndex={i < page * PAGE ? -1 : undefined} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); open(b) }} className="group relative flex shrink-0 flex-col" style={{ width: jacket }}>
              <Jacket book={b} width={jacket} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="kol-sans-heading-04 truncate">{b.title}</p>
                <p className="kol-mono-12 text-fg-48">{[b.shelfLabel, b.date?.slice(0, 4)].filter(Boolean).join(', ')}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
      </div>

      {onSort && <div className="flex items-center justify-center gap-4">
        <span className="kol-mono-12 text-fg-48">Sort by</span>
        <TabsRow variant="track" choice fill={false} value={sort} onChange={onSort} tabs={SORTS} />
      </div>}
    </div>
  )
}

export function LandingHero({ headline, media, body, className = '' }) {
  return (
    <section data-theme="light" className={`flex flex-col items-center bg-surface-primary text-center text-(--kol-surface-on-primary) ${className}`}>
      {headline}
      <div className="mt-2 flex min-h-0 justify-center">{media}</div>
      <div className="mt-6 shrink-0">{body}</div>
    </section>
  )
}
