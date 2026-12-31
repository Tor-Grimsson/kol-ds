import { useLayoutEffect, useRef, useState } from 'react'
import { Button, Input, SectionText, TabsRow, Toggle } from '@kolkrabbi/kol-component'
import CatalogListing from './CatalogListing.jsx'
import { BrowseControls } from './BrowseControls.jsx'

/* taxonomy-ok: organism, a whole page: the head with its tabs, the filter bar, the group chips and the listing */
/**
 * CatalogLibrary: A catalog's Library list. a catalog's Library list, the body of a `CatalogFrame` under the top bar, from kol-fxr's
 * `editor/pages/Library.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.13): the head (`title`, the `subtitle` beside
 * it, the `tabs` at the right; on mobile the strip scrolls sideways), the 48 bar (the tab's `label`, the filter toggle,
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
 * @param {ReactNode|Function} [list] what the list view draws, or `(verbs) => node`
 * @param {Set}      [selected]  the files selected, as on Home (CatalogListing): `onSelect(next)`, `onDelete(ids)`
 * @param {number}   [scroll]    the listing's scrollTop to put back; `onScroll(top)`
 */
export default function CatalogLibrary({
  title, subtitle, tabs, tab, onTab, label, filters = false, onFilters, query = '', onQuery, count, view = 'grid', onView,
  groups, cards = [], cardProps, list, scroll = 0, onScroll, selected, onSelect, onDelete,
}) {
  const [searching, setSearching] = useState(!!query)
  const listRef = useRef(null)
  useLayoutEffect(() => {
    const el = listRef.current?.querySelector('[data-file-grid], [data-file-list]')
    if (el) el.scrollTop = scroll
  }, [view]) // eslint-disable-line react-hooks/exhaustive-deps
  const setTab = (t) => { setSearching(false); onTab?.(t) }
  return (
    <>
      <SectionText pageHeader
        headline={title}
        menu={subtitle != null && <span className="ml-3 truncate text-[12px] leading-4 text-oq-64 mobile:ml-0 mobile:basis-full mobile:whitespace-normal">{subtitle}</span>}
        actions={<TabsRow variant="track" tabs={tabs} value={tab} onChange={setTab} className="w-136 mobile:w-full mobile:overflow-x-auto [&>.kol-tabs-tab]:flex-auto mobile:[&>.kol-tabs-tab]:shrink-0" />}
      />
      <div className="flex h-12 shrink-0 items-center gap-2 px-8 mobile:px-4" data-library-filters>
        <span className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] text-surface-on-primary">{label}</span>
        <span aria-hidden className="mx-2 h-4 w-px bg-ui-line" />
        <Button iconOnly="filter" aria-label="Toggle filters" aria-expanded={!!filters} onClick={() => onFilters?.(!filters)}/>
        {searching || query
          ? <Input type="search" aria-label="Search" autoFocus={!query} value={query} onChange={(e) => onQuery?.(e.target.value)} onBlur={() => !query && setSearching(false)} onKeyDown={(e) => { if (e.key === 'Escape') { onQuery?.(''); setSearching(false) } }} className="w-56 mobile:w-auto mobile:min-w-0 mobile:flex-1 [&_.kol-input-value]:font-sans" />
          : <Button iconOnly="search" aria-label="Search" onClick={() => setSearching(true)}/>}
        <span className="ml-auto font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[10px] leading-[14px] text-oq-64" data-file-count>{count}</span>
        <BrowseControls view={view} onView={(v) => onView?.(v)} />
      </div>
      {filters && groups && (
        <div className="flex shrink-0 items-start gap-3 px-8 pb-3 mobile:px-4" data-library-groups>
          <span className="flex h-(--kol-kolbox-ctl) shrink-0 items-center text-[11px] leading-[15px] text-oq-64">{groups.label}</span>
          <div className="flex flex-wrap gap-1">
            {groups.options.map((g) => {
              const on = groups.selected.includes(g)
              return <Toggle variant="primary" key={g} pressed={on} onChange={() => groups.onToggle(g)}>{g}</Toggle>
            })}
          </div>
        </div>
      )}
      <div ref={listRef} className="flex min-h-0 flex-1 flex-col" onScrollCapture={(e) => { if (e.target.matches?.('[data-file-grid], [data-file-list]')) onScroll?.(e.target.scrollTop) }}>
        <CatalogListing view={view} cards={cards} cardProps={cardProps} list={list ?? null} selected={selected} onSelect={onSelect} scope={tab} onDelete={onDelete} />
      </div>
    </>
  )
}
