import { useEffect, useMemo, useRef, useState } from 'react'
import { AppItemMenuProvider, Button, ContentCard, ContentFilters, ContentRow, Rail, SizeOrDownload, Toggle, formatSize, useMediaQuery } from '@kolkrabbi/kol-component'
import PageShell from './PageShell.jsx'
import { SectionText } from '@kolkrabbi/kol-component'
import WalkthroughPanel from './WalkthroughPanel.jsx'
import CatalogGrid from './CatalogGrid.jsx'
import { BrowserMenuContext } from './browserMenu.js'
import { headerText } from './headerText.js'

/* taxonomy-ok: organism — nests PageShell / PageHeader / WalkthroughPanel / CatalogGrid (relative) + kol-component's ContentFilters + ContentCard / ContentRow */

/**
 * CatalogPage — An app's home or library page. the app tier's Home / Library page, shipped once (ShellHomeSystem,
 * kol-fxr 2026-08-27 — fxr's HomePage / LibraryPage and monitor's HomePage were
 * the same page written three times): `PageHeader` → `ContentFilters` (title ·
 * filter · search, the view strip in the header, LIST / GRID below the divider)
 * → the catalog grid — cards `repeat(6, 1fr)` gap 24, rows `repeat(4, 1fr)` gap
 * 8, `ContentCard` / `ContentRow variant="catalog"` — → the bottom action row
 * (`marginTop: 48`, `alignSelf: flex-start`, gap 12). The walkthrough panel
 * sits over the catalog while `walkthrough.open`; the strip hides and the grid
 * yields, as both apps do.
 *
 * Semantics are the consumer's: what RECENT / SAVED mean, what an item is,
 * what a click does. `toCard(item, { view, layout })` → `{ key, title, detail,
 * …every prop ContentCard / ContentRow takes }` — `title`, `detail`, `media`,
 * `actions`, `onClick`, `href`, `onNavigate`, `expanded`, `expandedContent`, `fit`,
 * `ratio`, `date`, `size`, `meta`, `tags`, `selected`, `variant`, … — is the whole
 * contract: the return is SPREAD onto the card or the row (user ruling 2026-09-03,
 * a composition forwards the whole contract of what it composes) — `expanded` / `expandedContent` reach `ContentCard catalog`'s
 * 2×2 cell (ShellHomeSystemMonitorGaps, kol-monitor 2026-08-27) — and the page
 * HIDES the cell's three neighbours itself (CatalogPageMonitorParity: the
 * consumer never sees the filtered row order, so it cannot; monitor's
 * `computeHiddenSet` for the 6-column grid, verbatim — the grid stays still
 * instead of reflowing around the expanded card); `fit` (`cover` default | `natural` | `compact`) is the
 * card's media fit, PER CARD because one catalog mixes photographs (cover) and
 * diagrams (natural) — CatalogPageCardFit, kol-monitor: a rack preview wider
 * than the card lost its left rail to `cover`; `ratio` (catalogpage-card-ratio, kol-client-olina
 * 2026-09-03) is the card's aspect, PER CARD for the same reason — one page renders the same artwork
 * at 1:1, 4:5 and 9:16 side by side, and a deck is a 16:9 stage — unset falling through to the
 * variant's A4, so nothing existing moves. Anything `ContentFilters` takes that the page has no
 * prop for goes through `filtersProps` — `mutuallyExclusiveFilters` was the gap.
 *
 * @param {'catalog'|'app'|'shelf'} preset  the whole page as one word (default `catalog` = today's defaults). `app` = an
 *                                 app's saved files: the `app` card and row (`toCard` returns `verbs` · `download` ·
 *                                 `menuItems` · `date` ms · `size` bytes · `media` src) and one shared menu. `shelf` = a
 *                                 shelf of slide decks: capped · 3 tracks on a 280 floor · `slide` card and row · stacked
 *                                 list · `kol-tone-secondary` on the root · the All / Recent view strip; `toCard` returns
 *                                 the deck's fields and handlers — `title date bytes count cover href onNavigate onDownload
 *                                 onFavourite onDelete favourited` — and the page renders the slots. Explicit props win.
 * @param {Object}   header        PageHeader props — `{ title, subtitle, size, voice, eyebrow, masthead }`; inside a
 *                                 Shell the app's masthead wins, and a Catalog with NO Shell sets `masthead` here (2026-09-29)
 * @param {Array}    items         the objects `ContentFilters` filters and searches
 * @param {Function} toCard        (item, { view, layout }) => card props (see above)
 * @param {string}   filtersTitle  ContentFilters' title (e.g. "All Chromes")
 * @param {Array}    filterGroups  ContentFilters' `[{ label, key, values }]`
 * @param {string[]} searchKeys    fields the search reads (default `['title', 'name']`)
 * @param {Array}    views         the header strip `[{ value, label }]` (RECENT / SAVED); omit for none
 * @param {string}   view · onViewChange   controlled view; or `defaultView`
 * @param {Array}    layouts       LIST / GRID (default both)
 * @param {string}   defaultLayout 'grid' (default) | 'list'
 * @param {{steps: Array, open: boolean, onClose?: Function, iconComponent?: ElementType}} walkthrough  the panel over the catalog; `onClose` draws its X inside the card
 * @param {ReactNode} actions      the bottom row's buttons
 * @param {'scroll'|'fixed'} mode  the page's HEIGHT (plan-2026-10-23 § 4.12, his idea: *"100vh and have the content vertically
 *                                 scroll … new file and walkthrough are always at the same place regardless of content"*):
 *                                 `scroll` (default) is the page as it was; `fixed` holds the page at the viewport's height,
 *                                 the catalog scrolls in its own region and the action row sits at the foot, in the same
 *                                 place with one item or a hundred
 * @param {boolean}  actionsOnPhone  draw the action row below `md` (default true); false when the phone bar's More sheet carries it
 * @param {'bleed'|'capped'} width   the page's TIER, forwarded to PageShell (two-page-scaffolds-one-job, 2026-09-03):
 *                                 `bleed` (default) fills the window — the app tier; `capped` centres on the
 *                                 framework container — the site tier, so a brand book adopting this page keeps its geometry
 * @param {ReactNode} trailingActions  the header's RIGHT slot (ContentFilters' — MediaLibrary's SELECT / FLAT); never empty beside the divider
 * @param {number}    minColumn      the grid track's floor in px (default 160) — a minimum, never a count
 * @param {number}    maxColumns     the grid's ceiling (default 6, the ruling); a three-deck shelf passes 3 and the tracks share the width
 * @param {string}    cardVariant    the grid card's variant, per page (default `catalog`); `toCard` may return `variant` per card
 * @param {'catalog'|'file'|'app'} rowVariant  the list row (default `catalog`, the 36px no-thumb row); `file` = the 48px thumb row, for a catalog whose grid shows a cover —
 *                                 its slots (`date` · `size` · `meta` · `selected`) come from `toCard` like everything else
 * @param {number}  listColumns  the list grid's column ceiling (default 3 for a file, app or slide row, else 4); tracks never go under 240
 * @param {'grid'|'stack'} listLayout   the list's container (default `grid`, rows four across — monitor's ruling); `stack` = one row per line
 * @param {'list'|'grid'} phoneLayout  below `md` (768, the shell's `drawerBelow` step): `list` (default) draws the list with the
 *                                 preset's row and no LIST / GRID strip — a phone gets rows, the grid card breaks its
 *                                 layout (studio-hub review 2, § 7.2 — *"I do like just using row contentcard for mobile …
 *                                 if we opt for just using row card on mobile, then we don't need to show it at all"*);
 *                                 `grid` keeps the desk's strip and layouts on a phone
 * @param {ReactNode} lead         a node between the masthead and the catalog (HubHome's quick links on a phone)
 * @param {ElementType} iconComponent  icon renderer seam for ContentFilters
 * @param {boolean}  showCountOnlyWhenFiltering  (default true)
 * @param {boolean}  flipped · backHover  the cards' back (AppCardWholeFlip, 2026-10-24): `flipped` turns every card that has a `back`
 *                                (a page turns them on a key), `backHover` opts the hover reveal in; a card's own from `toCard` wins
 * @param {Object}   filtersProps  spread onto ContentFilters last — e.g. `{ mutuallyExclusiveFilters: ['category', 'u_label'] }`
 * @param {boolean}  browser       the file browser frame at the foot of this file: `sidebar` and a main column of `children`,
 *                                every other prop unread (kolbox's Browser). Under 768 the page comes first and `sidebar` is a
 *                                Rail that BrowserTopBar's Menu button opens; a tap on a row in it closes it, scrolls the page
 *                                to its top and focuses it
 * @param {boolean}  home          with `browser`, under 768 the sidebar stays in the column above the page, as at the home screen
 *
 * THE PAGE KEEPS ITS PLACE per history entry (CatalogPageKeepsPlaceOnBack, kol-mirror 2026-10-24): Back restores the
 * chips, the search, LIST / GRID, the page's own view and the fixed region's scroll; a fresh navigation starts clean.
 * Always on — see `usePlace` below.
 */
const LAYOUTS = [
  { value: 'list', label: 'LIST' },
  { value: 'grid', label: 'GRID' },
]

function computeHiddenSet(items, expandedIdx) {
  if (expandedIdx < 0) return new Set()
  const hiddenSet = new Set()
  const blockCol = Math.floor((expandedIdx % 6) / 2)
  const blockRow = Math.floor(Math.floor(expandedIdx / 6) / 2)
  const base = blockRow * 12 + blockCol * 2
  ;[base, base + 1, base + 6, base + 7].forEach(i => {
    if (i !== expandedIdx && i < items.length) hiddenSet.add(i)
  })
  return hiddenSet
}

const PRESETS = {
  catalog: { mode: 'fixed' },
  app: { cardVariant: 'app', rowVariant: 'app', mode: 'fixed', minColumn: 208 },
  shelf: {
    width: 'capped', maxColumns: 3, minColumn: 280,
    cardVariant: 'slide', rowVariant: 'slide', listLayout: 'stack',
    className: 'kol-tone-secondary',
    views: [{ value: 'all', label: 'All' }, { value: 'recent', label: 'Recent' }], defaultView: 'all',
  },
}
const stop = (e) => { e.preventDefault(); e.stopPropagation() }
const PLACES = new Map()
const PLACE_CAP = 50
const historyKey = () => {
  try { const s = window.history.state; return s?.key ?? (s?.idx != null ? `idx:${s.idx}` : null) } catch { return null }
}
function usePlace(name) {
  const key = useMemo(() => { const k = historyKey(); return k ? `${k}|${name ?? ''}` : null }, [name])
  const saved = key ? PLACES.get(key) : undefined
  const write = (patch) => {
    if (!key) return
    const next = { ...(PLACES.get(key) ?? {}), ...patch }
    PLACES.delete(key); PLACES.set(key, next)
    if (PLACES.size > PLACE_CAP) PLACES.delete(PLACES.keys().next().value)
  }
  return { saved, write }
}

function ScrollRegion({ bleed, place, children }) {
  const ref = useRef(null)
  const [under, setUnder] = useState(false)
  const pendingRef = useRef(place?.saved?.scrollTop || null)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const restore = () => {
      const want = pendingRef.current
      if (want != null && el.scrollHeight - el.clientHeight >= want) { el.scrollTop = want; pendingRef.current = null }
    }
    const read = () => setUnder(el.scrollTop > 0)
    const onScroll = () => {
      read()
      if (!el.isConnected || el.scrollHeight <= el.clientHeight) return
      if (pendingRef.current != null && el.scrollTop === 0) return
      pendingRef.current = null
      if (el.clientHeight > 0) place?.write({ scrollTop: el.scrollTop })
    }
    restore()
    read()
    el.addEventListener('scroll', onScroll, { passive: true })
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => { restore(); read() })
    ro?.observe(el)
    if (el.firstElementChild) ro?.observe(el.firstElementChild)
    return () => { el.removeEventListener('scroll', onScroll); ro?.disconnect() }
  }, [])
  const fade = (
    <div
      aria-hidden
      className="pointer-events-none absolute h-8 transition-opacity duration-150"
      style={{
        top: 0,
        left: 'calc(var(--kol-shell-page-pad) * -1)',
        right: 'calc(var(--kol-shell-page-pad) * -1)',
        opacity: under ? 1 : 0,
        background: 'linear-gradient(to bottom, var(--kol-shell-page-wash, transparent), transparent), linear-gradient(to bottom, var(--kol-surface-primary) 20%, transparent)',
      }}
    />
  )
  return (
    <div className="relative flex min-h-0 flex-1 flex-col" style={{ marginTop: 'calc(var(--kol-spacing-6) * -1)', marginBottom: bleed ? 'calc(var(--kol-shell-page-pad) * -1)' : undefined }}>
      <div ref={ref} style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingTop: 'var(--kol-spacing-6)' }}>{children}</div>
      {fade}
    </div>
  )
}

function toSlideCard(c, { layout }) {
  const { bytes, count, cover, favourited, onDownload, onFavourite, onDelete, downloadHref, ...rest } = c
  const list = layout === 'list'
  return {
    ...rest,
    media: rest.media ?? (cover ? <img src={cover} alt="" loading="lazy" /> : null),
    size: rest.size ?? (bytes != null ? <SizeOrDownload href={downloadHref ?? '#'}>{formatSize(bytes)}</SizeOrDownload> : undefined),
    meta: rest.meta ?? (count ? `${count} slides` : undefined),
    control: rest.control ?? (!list && onDownload ? <Button variant="primary" size="md" iconOnly="download" confirmIcon="check" aria-label="Download" onClick={onDownload} /> : undefined),
    actions: rest.actions ?? ((onFavourite || onDelete || (list && onDownload)) ? (
      <div className={list ? 'flex items-center gap-2' : 'flex h-full flex-col items-center justify-between'} onClick={stop}>
        {list && onDownload && <Button variant="ghost" iconOnly="download" aria-label="Download" onClick={onDownload} />}
        {onFavourite && <Toggle variant="plain" color="starred" icon="star" label="Favourite" pressed={!!favourited} onChange={(on, e) => onFavourite(e)} />}
        {onDelete && <Button variant="ghost" iconOnly="trash" confirmIcon="check" aria-label="Delete" onClick={onDelete} />}
      </div>
    ) : undefined),
  }
}

function CatalogPageDefault({
  preset = 'catalog',
  header,
  mode,
  actionsOnPhone = true,
  width = PRESETS[preset]?.width ?? 'bleed',
  items = [],
  toCard,
  filtersTitle,
  filterGroups,
  searchKeys = ['title', 'name'],
  views = PRESETS[preset]?.views,
  view,
  onViewChange,
  defaultView = PRESETS[preset]?.defaultView,
  layouts = LAYOUTS,
  defaultLayout = 'grid',
  walkthrough,
  actions,
  trailingActions,
  minColumn = PRESETS[preset]?.minColumn ?? 160,
  maxColumns = PRESETS[preset]?.maxColumns ?? 6,
  rowVariant = PRESETS[preset]?.rowVariant ?? 'catalog',
  cardVariant = PRESETS[preset]?.cardVariant ?? 'catalog',
  listLayout = PRESETS[preset]?.listLayout ?? 'grid',
  listColumns = rowVariant === 'file' || rowVariant === 'app' || rowVariant === 'slide' ? 3 : 4,
  iconComponent,
  showCountOnlyWhenFiltering = true,
  filtersProps,
  phoneLayout = 'list',
  lead,
  flipped,
  backHover,
  children,
  className = '',
  style,
}) {
  mode = mode ?? (width === 'capped' ? 'scroll' : PRESETS[preset]?.mode ?? 'scroll')
  const open = walkthrough?.open === true
  const phoneRows = useMediaQuery('(max-width: 767px)') && phoneLayout !== 'grid'
  const [cols, setCols] = useState(null)

  const place = usePlace(filtersTitle ?? header?.title ?? preset)
  const [search, setSearch] = useState(() => place.saved?.search ?? '')
  const [filtersOpen, setFiltersOpen] = useState(() => place.saved?.open ?? false)
  const { onFilterChange: consumerOnFilterChange, initialFilters: consumerInitialFilters, onLayoutChange: consumerOnLayoutChange, ...restFiltersProps } = filtersProps ?? {}

  return (
    <AppItemMenuProvider>
    <PageShell mode={mode} width={width} className={`${PRESETS[preset]?.className ?? ''} ${className}`.trim()} style={{ overflow: 'hidden', '--kol-catalog-n': cols ?? undefined, ...style }}>
      {header && <SectionText level="app" {...headerText(header)} />}
      {lead}
      <div style={mode === 'fixed' ? { flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column' } : { flex: 1, position: 'relative' }}>
        {open && <WalkthroughPanel steps={walkthrough.steps} iconComponent={walkthrough.iconComponent} onClose={walkthrough.onClose} />}
        <ContentFilters
          items={items}
          title={filtersTitle}
          totalCount={items.length}
          filterGroups={filterGroups}
          searchKeys={searchKeys}
          showCountOnlyWhenFiltering={showCountOnlyWhenFiltering}
          iconComponent={iconComponent}
          viewModeOptions={views}
          trailingActions={trailingActions}
          viewMode={view}
          onViewModeChange={(v) => { place.write({ view: v }); onViewChange?.(v) }}
          defaultViewMode={place.saved?.view ?? defaultView}
          layoutOptions={open || phoneRows ? undefined : layouts}
          defaultLayout={place.saved?.layout ?? defaultLayout}
          onLayoutChange={(l) => { place.write({ layout: l }); consumerOnLayoutChange?.(l) }}
          layout={phoneRows ? 'list' : undefined}
          initialFilters={place.saved?.filters ?? consumerInitialFilters}
          onFilterChange={(set, vm) => { place.write({ filters: [...set] }); consumerOnFilterChange?.(set, vm) }}
          searchValue={search}
          onSearchChange={(q) => { setSearch(q); place.write({ search: q }) }}
          filtersOpen={filtersOpen}
          onFiltersOpenChange={(o) => { setFiltersOpen(o); place.write({ open: o }) }}
          renderItem={(rows, viewMode, layout) => {
            if (open) return null
            const cards = rows.map((item) => { const c = toCard ? toCard(item, { view: viewMode, layout }) : { title: item.title ?? item.name, detail: item.detail }; return preset === 'shelf' ? toSlideCard(c, { layout }) : c })
            const hidden = layout === 'list' ? new Set() : computeHiddenSet(rows, cards.findIndex((c) => c.expanded))
            const grid = (
            <CatalogGrid layout={layout} minColumn={minColumn} maxColumns={maxColumns} listColumns={listColumns} listLayout={listLayout} onColumns={setCols}>
              {rows.map((item, i) => {
                if (hidden.has(i)) return null
                const c = cards[i]
                const key = c.key ?? item.key ?? item.id ?? item.name ?? i
                const { key: _key, ...forwarded } = c
                return layout === 'list'
                  ? <ContentRow key={key} {...forwarded} variant={c.variant ?? rowVariant} />
                  : <ContentCard key={key} {...forwarded} variant={c.variant ?? cardVariant} fit={c.fit ?? 'cover'} flipped={c.flipped ?? flipped} backHover={c.backHover ?? backHover} />
              })}
            </CatalogGrid>
            )
            return mode === 'fixed' ? <ScrollRegion bleed={!actions} place={place}>{grid}</ScrollRegion> : grid
          }}
          {...restFiltersProps}
        />
      </div>
      {children}
      {actions && <div className={actionsOnPhone ? 'flex' : 'flex max-md:hidden'} style={{ gap: 12, marginTop: mode === 'fixed' ? 24 : 48, alignSelf: 'flex-start', flexShrink: 0 }}>{actions}</div>}
    </PageShell>
    </AppItemMenuProvider>
  )
}

let arriving = null

function CatalogPageBrowser({ sidebar, home = false, children, className = '' }) {
  const phone = useMediaQuery('(max-width: 767px)')
  const railed = phone && !home && !!sidebar
  const [open, setOpen] = useState(false)
  const frame = useRef(null)
  const main = useRef(null)
  const menu = useMemo(() => (railed ? { open, onOpen: () => setOpen(true) } : null), [railed, open])
  useEffect(() => { if (!railed) setOpen(false) }, [railed])
  const met = useRef(null)
  const toTop = () => {
    frame.current.scrollTop = 0
    main.current.scrollTop = 0
    ;(railed ? main : frame).current.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!arriving || arriving.from === location.href || met.current === arriving) return
    met.current = arriving
    toTop()
  })
  const onTap = (e) => {
    const row = phone && !main.current?.contains(e.target) && e.target.closest?.('.kol-nav-row, [role="menuitem"]')
    if (!row) return
    const tap = arriving = { from: location.href }
    setTimeout(() => { if (arriving === tap) arriving = null }, 1000)
    setOpen(false)
    if (row.getAttribute('aria-current') === 'page') requestAnimationFrame(toTop)
  }
  return (
    <BrowserMenuContext.Provider value={menu}>
      <div ref={frame} tabIndex={phone && !railed ? -1 : undefined} className={`kol-catalog-page--browser flex h-full overflow-hidden max-md:flex-col max-md:overflow-y-auto max-md:outline-none ${className}`.trim()} data-browser onClickCapture={onTap}>
        {railed ? <Rail open={open} onClose={() => setOpen(false)} side="left">{sidebar}</Rail> : sidebar}
        <main ref={main} tabIndex={railed ? -1 : undefined} className={`flex min-w-0 flex-1 flex-col ${railed ? 'outline-none' : 'max-md:contents'}`} data-browser-main>{children}</main>
      </div>
    </BrowserMenuContext.Provider>
  )
}

export default function CatalogPage(props) {
  return props.browser ? <CatalogPageBrowser {...props} /> : <CatalogPageDefault {...props} />
}
