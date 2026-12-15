import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, ButtonGroup, ContentCard, Dropdown, Menu, Table, TabsRow, Tooltip } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import CatalogGrid from './CatalogGrid.jsx'

/* taxonomy-ok: organism, a whole page's content: the results of a search with its tabs, filters, order and listing */
/**
 * CatalogSearch — The results of a search. the results view every app's search opens (plan-2026-12-15-one-search 3.2,
 * after Figma's): under the host's top bar, a row of tabs with their counts at the left and the filters, the order and grid or
 * list at the right, then the listing. In a place searched alone (`scopeLabel`) a sentence above says so, with the press
 * that widens the search to everything. It sits where a listing does, in `CatalogPage browser`.
 *
 *   const s = useSearch(model, …)
 *   <CatalogSearch {...s.results} card={(item) => <ContentCard file={…} />} columns={COLUMNS} rowHref={(item) => item.href} />
 *
 * Everything but these comes from `useSearch`:
 * @param {Function}  [card]      `(item, hit) => node`, a result on the grid (default a record ContentCard)
 * @param {Array}     [columns]   Table's `list` columns; one set, or `{ [tabId]: columns }`
 * @param {Function}  [rowHref]   `(item) => href`, with `linkComponent`; or `onOpen(item)`
 * @param {Function}  [listing]   `(items, hits) => node` in place of the grid and the table (the docs' rows); no view buttons
 * @param {Array}     [related]   `[{ id, label, icon, onClick }]`, places next to the results, as links over the tabs
 * @param {string}    [relatedLabel='Related']
 * @param {'grid'|'list'} [defaultView='grid']  until the address names one
 * @param {boolean}   [flow=false]  no scroller of its own: the page scrolls (a docs page)
 *
 * The rows are drawn a screenful at a time as the listing is scrolled. Filters that do not fit the row fold into one
 * Filters menu, whose rows open the same menus. While a server answers, the old results stay, dimmed. On a phone, where the
 * rail stands over the page, a new search scrolls to its results.
 */
const PAGE = 60

function FilterMenu({ filter, anchor, onClose }) {
  const { groups, ...rest } = filter.menu()
  return <Menu anchor={anchor} open onClose={onClose} aria-label={filter.label} minWidth={200} onSelect={(r) => r.run?.()} groups={groups} {...rest} />
}

function Filters({ filters, room }) {
  const fold = useRef(null)
  const [open, setOpen] = useState(null)
  const shown = filters.length <= room ? filters : filters.slice(0, Math.max(0, room - 1))
  const folded = filters.slice(shown.length)
  const on = folded.filter((f) => f.on).length
  const inside = folded.find((f) => f.id === open)
  return (
    <>
      {shown.map((f) => (
        <Dropdown key={f.id} fused={false} size="sm" className="max-w-56" ariaLabel={`${f.label}: ${f.value}`} value={f.on ? `${f.label}: ${f.value}` : f.value} options={[]}
          menu={({ anchor, open: now, onClose }) => now && <FilterMenu filter={f} anchor={anchor} onClose={onClose} />} data-search-result-filter={f.id} />
      ))}
      {folded.length > 0 && (
        <span ref={fold} className="inline-flex" data-search-filters-fold>
          <Dropdown fused={false} size="sm" ariaLabel="Filters" value={on ? `Filters (${on})` : 'Filters'} options={[]}
            menu={({ anchor, open: now, onClose }) => (
              <Menu anchor={anchor} open={now} onClose={onClose} aria-label="Filters" minWidth={200} onSelect={(r) => setOpen(r.value)}
                groups={[folded.map((f) => ({ label: f.label, value: f.id, shortcut: f.on ? f.value : undefined }))]} />
            )} />
        </span>
      )}
      {inside && <FilterMenu filter={inside} anchor={fold} onClose={() => setOpen(null)} />}
    </>
  )
}

const DEFAULT_COLUMNS = [
  { header: 'Name', render: (item) => <Tooltip asChild label={item.title?.length > 40 ? item.title : undefined}><span className="truncate">{item.title}</span></Tooltip> },
  { header: 'Date', width: 112, phone: false, render: (item) => <span className="truncate tabular-nums text-oq-64">{item.date ?? ''}</span> },
]

export default function CatalogSearch({
  query = '', scopeLabel, onWiden, tabs = [], tab, onTab, filters = [], onClearFilters, sorts = [], sort, dir, onSort, view, onView,
  items = [], hits = [], status = 'ready', onRetry, marks, // eslint-disable-line no-unused-vars
  card = (item) => <ContentCard file={{ id: item.id, name: item.title, icon: item.icon }} meta={<span>{item.description ?? item.date}</span>} onOpen={() => onOpen?.(item)} />,
  columns = DEFAULT_COLUMNS, rowHref, linkComponent, onOpen, listing, related = [], relatedLabel = 'Related', defaultView = 'grid', flow = false, className = '',
}) {
  const head = useRef(null)
  const [room, setRoom] = useState(filters.length)
  const [drawn, setDrawn] = useState(PAGE)
  const shownView = view ?? defaultView
  const key = [query, tab, sort, dir, scopeLabel, filters.map((f) => f.value).join('|')].join('\n')
  useEffect(() => { setDrawn(PAGE) }, [key])
  useEffect(() => {
    if (!flow && (query || scopeLabel) && window.matchMedia('(max-width: 767px)').matches) head.current?.parentElement.scrollIntoView({ block: 'start' })
  }, [query, scopeLabel, flow])
  useEffect(() => {
    if (drawn >= items.length) return undefined
    const onScroll = (e) => {
      const el = e.target === document ? document.scrollingElement : e.target
      if (el.contains?.(head.current?.parentElement) || head.current?.parentElement?.contains(el)) {
        if (el.scrollHeight - el.scrollTop - el.clientHeight < 1200) setDrawn((n) => n + PAGE)
      }
    }
    window.addEventListener('scroll', onScroll, true)
    return () => window.removeEventListener('scroll', onScroll, true)
  }, [drawn, items.length])
  useLayoutEffect(() => {
    const el = head.current
    if (!el) return undefined
    const measure = () => {
      const wide = el.clientWidth >= 720
      const tabsWide = wide ? Math.min(el.clientWidth * 0.4, tabs.length * 110) : 0
      setRoom(Math.max(1, Math.floor((el.clientWidth - tabsWide - (listing ? 110 : 190)) / 136)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [tabs.length, !listing]) // eslint-disable-line react-hooks/exhaustive-deps

  const now = sorts.find((s) => s.value === sort) ?? sorts[0]
  const slice = items.slice(0, drawn)
  const pad = flow ? '' : 'px-[34px] max-md:px-4'
  const cols = Array.isArray(columns) ? columns : columns[tab] ?? DEFAULT_COLUMNS
  const none = !items.length
  const said = query ? `Nothing here matches “${query}”.` : 'Nothing here.'
  return (
    <section aria-label="Search results" aria-busy={status === 'loading' || undefined} className={`flex flex-col ${flow ? '' : 'min-h-0 flex-1 max-md:flex-none'} ${className}`.trim()} data-catalog-search>
      {(scopeLabel || related.length > 0) && (
        <div className={`flex shrink-0 flex-col gap-3 pt-5 ${pad}`}>
          {scopeLabel && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <h1 className="kol-ui-document min-w-0 truncate">{query ? `Search results for “${query}” from ${scopeLabel}` : `Search results from ${scopeLabel}`}</h1>
              {onWiden && <Button size="sm" onClick={onWiden} data-search-widen>Search everything</Button>}
            </div>
          )}
          {related.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1" data-search-related>
              <span className="kol-ui-help text-oq-64">{relatedLabel}</span>
              {related.map((r) => <Button key={r.id} size="sm" iconLeft={r.icon} onClick={r.onClick}>{r.label}</Button>)}
            </div>
          )}
        </div>
      )}
      <div ref={head} className={`${flow ? '' : 'mt-5'} flex shrink-0 items-center gap-x-4 gap-y-2 max-md:flex-wrap ${pad}`} data-search-head>
        <div className="min-w-0 flex-1 max-md:basis-full">
          {tabs.length > 1
            ? <TabsRow variant="chip" size="sm" ariaLabel="Results" value={tab} onChange={onTab}
                tabs={tabs.map((t) => ({ id: t.id, ariaLabel: `${t.label}, ${t.count}${t.more ? ' or more' : ''}`, label: <span className={t.count ? '' : 'opacity-50'}>{t.label} ({t.count}{t.more ? '+' : ''})</span> }))} />
            : <span className="kol-ui-help text-oq-64" role="status">{`${tabs[0]?.count ?? items.length}${tabs[0]?.more ? '+' : ''} ${(tabs[0]?.count ?? items.length) === 1 ? 'result' : 'results'}`}</span>}
        </div>
        <div className="flex min-w-0 shrink-0 items-center gap-2 max-md:flex-wrap">
          {filters.length > 0 && <Filters filters={filters} room={room} />}
          {sorts.length > 1 && (
            <Dropdown fused={false} size="sm" ariaLabel="Sort" value={now?.label} options={[]}
              menu={({ anchor, open, onClose }) => (
                <Menu anchor={anchor} open={open} onClose={onClose} aria-label="Sort" minWidth={160} onSelect={(r) => r.run()}
                  groups={[
                    { title: 'Sort by', rows: sorts.map((s) => ({ label: s.label, check: s.value === now?.value, run: () => { if (s.value !== now?.value) onSort(s.value, s.orders?.[0][0] ?? 'asc') } })) },
                    ...(now && now.value !== 'relevance' ? [{ title: 'Order', rows: (now.orders ?? [['asc', 'A-Z'], ['desc', 'Z-A']]).map(([d, label]) => ({ label, check: d === dir, run: () => onSort(now.value, d) })) }] : []),
                  ]} />
              )} />
          )}
          {!listing && (
            <ButtonGroup layout="joined" variant="icons" options={[
              { icon: 'grid', ariaLabel: 'Grid view', pressed: shownView === 'grid', onPress: () => onView('grid') },
              { icon: 'list-bullet', ariaLabel: 'List view', pressed: shownView === 'list', onPress: () => onView('list') },
            ]} />
          )}
        </div>
      </div>
      {status === 'failed' && (
        <div role="alert" className={`flex shrink-0 items-center gap-3 pt-5 ${pad}`}>
          <IconLoader name="alert-triangle" size={16} /><span className="kol-ui-body">The search did not answer.</span>
          <Button size="sm" tone="outline" onClick={onRetry}>Try again</Button>
        </div>
      )}
      {none && status !== 'failed' && (
        <div className={`flex flex-col items-start gap-3 pt-8 ${pad}`} role="status">
          <p className="kol-ui-body text-oq-64">{status === 'loading' ? 'Searching…' : said}</p>
          {status !== 'loading' && onClearFilters && <Button size="sm" tone="outline" onClick={onClearFilters} data-search-clear-filters>Clear filters</Button>}
        </div>
      )}
      {!none && (
        <div className={`${flow ? 'pt-6' : 'flex min-h-0 flex-1 flex-col max-md:flex-none'} transition-opacity ${status === 'loading' ? 'opacity-50' : ''}`} data-search-listing>
          {listing ? listing(slice, hits.slice(0, drawn))
            : shownView === 'grid'
              ? <CatalogGrid browser>{slice.map((item, i) => <div key={item.id}>{card(item, hits[i])}</div>)}</CatalogGrid>
              : <Table variant="list" linkComponent={linkComponent} rows={slice} rowHref={rowHref} onOpen={onOpen} columns={cols} sort={sort} dir={dir} onSort={(id) => onSort(id)} className="px-[34px] max-md:px-4" />}
        </div>
      )}
    </section>
  )
}
