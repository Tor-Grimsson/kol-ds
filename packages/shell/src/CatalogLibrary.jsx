import { useLayoutEffect, useRef, useState } from 'react'
import { Button, ButtonGroup, ContentCard, Input, SectionText, TabsRow } from '@kolkrabbi/kol-component'
import CatalogGrid from './CatalogGrid.jsx'

/* taxonomy-ok: organism — a whole page: the head with its tabs, the filter bar, the group chips and the listing */
/**
 * CatalogLibrary — a catalog's Library list, the body of a `CatalogPage browser` under the top bar, from kol-fxr's
 * `editor/pages/Library.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.13): the head (`title`, the `subtitle` beside
 * it, the `tabs` at the right; under 768 the strip scrolls sideways), the 48 bar (the tab's `label`, the filter toggle,
 * Search, the `count`, grid or list), the group chips while the filters are on, then the `cards` on the grid or the
 * host's `list`. A tab press closes the search. The listing's scroll is handed back by `onScroll` and put back from
 * `scroll` when the page mounts or the view changes. Every word and file is the host's.
 *
 * @param {ReactNode} title
 * @param {ReactNode} [subtitle]
 * @param {Array}    tabs        TabsRow's tabs; `tab`, `onTab(id)`
 * @param {ReactNode} label      the bar's lead (the tab's name)
 * @param {boolean}  filters     the filter toggle, `onFilters(next)`
 * @param {string}   query       the search, `onQuery(text)`
 * @param {ReactNode} [count]    the bar's count
 * @param {'grid'|'list'} view   `onView(view)`
 * @param {Object}   [groups]    { label, options: [string], selected: [string], onToggle(g) } the chips under the bar
 * @param {Array}    cards       ContentCard's `file`s, on the grid
 * @param {Object}   [cardProps] the cards' verbs (onOpen, onDownload, onSettings, onRemove, onMenu)
 * @param {ReactNode} [list]     what the list view draws
 * @param {number}   [scroll]    the listing's scrollTop to put back; `onScroll(top)`
 */
export default function CatalogLibrary({
  title, subtitle, tabs, tab, onTab, label, filters = false, onFilters, query = '', onQuery, count, view = 'grid', onView,
  groups, cards = [], cardProps, list, scroll = 0, onScroll,
}) {
  const [searching, setSearching] = useState(!!query)
  const listRef = useRef(null)
  /* back to the list: the scroll where it was */
  useLayoutEffect(() => {
    const el = listRef.current?.querySelector('[data-file-grid], [data-file-list]')
    if (el) el.scrollTop = scroll
  }, [view]) // eslint-disable-line react-hooks/exhaustive-deps
  const setTab = (t) => { setSearching(false); onTab?.(t) }
  return (
    <>
      <SectionText pageHeader
        headline={title}
        menu={subtitle != null && <span className="ml-3 truncate text-[12px] leading-4 text-oq-64 max-md:ml-0 max-md:basis-full max-md:whitespace-normal">{subtitle}</span>}
        actions={<TabsRow variant="kolbox" tabs={tabs} value={tab} onChange={setTab} className="w-136 max-md:w-full max-md:overflow-x-auto [&>.kol-tabs-tab]:flex-auto max-md:[&>.kol-tabs-tab]:shrink-0" />}
      />
      <div className="flex h-12 shrink-0 items-center gap-2 px-8 max-md:px-4" data-library-filters>
        <span className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] text-surface-on-primary">{label}</span>
        <span aria-hidden className="mx-2 h-4 w-px bg-ui-line" />
        <Button variant="kolbox" iconOnly="filter" aria-label="Toggle filters" pressed={filters} onClick={() => onFilters?.(!filters)}/>
        {searching || query
          /* the 24 field, as the buttons beside it; its value in sans (the small field is mono, for numbers) */
          ? <Input variant="kolbox" iconLeft="search" aria-label="Search" autoFocus={!query} value={query} onChange={(e) => onQuery?.(e.target.value)} onBlur={() => !query && setSearching(false)} onKeyDown={(e) => { if (e.key === 'Escape') { onQuery?.(''); setSearching(false) } }} className="w-56 max-md:w-auto max-md:min-w-0 max-md:flex-1 [&_.kol-input-value]:font-sans"/>
          : <Button variant="kolbox" iconOnly="search" aria-label="Search" onClick={() => setSearching(true)}/>}
        <span className="ml-auto font-mono text-[10px] leading-[14px] text-oq-64" data-file-count>{count}</span>
        <ButtonGroup layout="joined" variant="kolbox" tone="sunken" options={[
          { icon: 'grid', ariaLabel: 'Grid view', pressed: view === 'grid', onPress: () => onView?.('grid') },
          { icon: 'list-bullet', ariaLabel: 'List view', pressed: view === 'list', onPress: () => onView?.('list') },
        ]}/>
      </div>
      {filters && groups && (
        <div className="flex shrink-0 items-start gap-3 px-8 pb-3 max-md:px-4" data-library-groups>
          <span className="flex h-(--kol-kolbox-ctl) shrink-0 items-center text-[11px] leading-[15px] text-oq-64">{groups.label}</span>
          <div className="flex flex-wrap gap-1">
            {groups.options.map((g) => {
              const on = groups.selected.includes(g)
              return <Button variant="kolbox" key={g} pressed={on} aria-pressed={on} onClick={() => groups.onToggle(g)}>{g}</Button>
            })}
          </div>
        </div>
      )}
      <div ref={listRef} className="flex min-h-0 flex-1 flex-col" onScrollCapture={(e) => { if (e.target.matches?.('[data-file-grid], [data-file-list]')) onScroll?.(e.target.scrollTop) }}>
        {view === 'grid'
          ? <CatalogGrid browser>{cards.map((f) => <ContentCard key={f.id} file={f} fit="cover" {...cardProps} />)}</CatalogGrid>
          : list}
      </div>
    </>
  )
}
