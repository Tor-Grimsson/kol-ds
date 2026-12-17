import { useEffect, useState, useMemo } from 'react'
import Tag from '../atoms/Tag.jsx'
import Divider from '../atoms/Divider.jsx'
import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'
import SearchInput from '../molecules/SearchInput.jsx'
import IconFrame from '../atoms/IconFrame.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { filterItems } from '../utilities/searchItems.js'

/**
 * ContentFilters — universal filter component for content grids.
 *
 * Reusable filter component with expandable panel, tag-based filtering,
 * search, and view-mode toggle. Used across Shop, Collections, Specimens,
 * Typefaces, etc.
 *
 * @param {Object} props
 * @param {Array} props.items — array of items to filter
 * @param {string} props.title — section title (e.g., "Shop", "Collections")
 * @param {number} props.totalCount — total count before filtering
 * @param {Array} props.filterGroups — [{label, key, values}, ...]
 * @param {Function} props.renderItem — (filteredItems, viewMode, layout) => ReactNode
 * @param {Array} props.viewModeOptions — optional view mode options for the view strip
 * @param {'auto'|'header'|'below'} props.viewPlacement — WHERE the RECENT/SAVED strip sits (ContentFiltersViewStripOverflow,
 *   kol-mirror 2026-09-02): `auto` (default) rides the header row from `md` and takes its OWN line under the divider
 *   below it, full width and wrapping — five views at 390 were 440px in a 390px page, two cut off and unreachable;
 *   `header` always the header row; `below` always its own line. Same family, same step as LIST/GRID's drop.
 * @param {string} props.defaultViewMode — default view mode (falls back to the FIRST option)
 * @param {string} props.layout — controlled LIST/GRID value (kol-r2b2 2026-08-27: a consumer that persists
 *   layout per bucket needs the strip's value back; `defaultLayout` alone kept it internal)
 * @param {Function} props.onLayoutChange — (layout) => void, fires on every strip click
 * @param {ReactNode} props.leadingActions — the LEFT half of the below-divider row, beside the
 *   LIST/GRID strip (kol-r2b2 2026-08-27: the selection bar lives there, not on a row of its own)
 * @param {ReactNode} props.belowActions — the RIGHT half of the below-divider row, beside the count
 *   (kol-r2b2 2026-08-27: the sort group, once SELECT/FLAT moved up into the header strip)
 * @param {ReactNode} props.trailingActions — the header's RIGHT slot, where the view strip sits
 * @param {'auto'|'header'|'below'} props.trailingPlacement — WHERE `trailingActions` sit (the showcase's icons page,
 *   2026-09-02: brand's ground + guide cluster in this slot measured 223px and scrolled `main` sideways at 390):
 *   `auto` (default) the header from `md`, their OWN line under the divider below it — full width, wrapping; `header` / `below` pin it.
 *   The same step `viewPlacement` and LIST/GRID have.
 *   (kol-r2b2 2026-08-27: a consumer's own controls — sort, flat, select — belong there;
 *   `headerActions` is the left group beside search and was never that)
 * @param {Function} props.onFilterChange — optional callback when filters change
 * @param {Array} props.mutuallyExclusiveFilters — filter keys that should be mutually exclusive
 * @param {string[]} props.initialFilters — chips active on FIRST paint, as `"<groupKey>:<value>"`
 *                  (e.g. `['kind:preset']`). Initial only: the component owns the set after that
 * @param {Array} props.customFilterKeys — filter keys handled by renderItem, not by ContentFilters
 * @param {ElementType} props.iconComponent — icon seam (defaults to DS Icon; needs `filter` + `search`)
 *
 * Look seams — all default to the shipped values, pass nothing and nothing changes:
 * @param {string}  props.titleClassName      — header title type/ink
 * @param {boolean} props.titleUppercase      — cases the title (default false)
 * @param {string}  props.labelClassName      — filter-group label type/ink (default `kol-eyebrow text-scream`)
 * @param {boolean} props.labelUppercase      — cases the group label (default true)
 * groups: `{ label, key, values, stack?, className?, wrapClassName? }` — THE FIRST GROUP IS ONE CATALOG COLUMN
 * WIDE (`(row − 120px) / 6`, the `1fr` of `repeat(6, 1fr)` gap 24 — a fraction, never a px; `.kol-filters-first`,
 * kol-theme ≥0.73.0), EVERY GROUP AFTER IT FLOWS (user law 2026-08-27, by position, never by chip count —
 * the hug's width overruled the same day: "nope not hug, fix a size"); `stack` is the explicit
 * override; `className` / `wrapClassName` are per-group seams
 * @param {string}  props.tagVariant          — filter chip variant ('primary' grey fill)
 * @param {string}  props.tagSize             — filter chip size
 * @param {string}  props.tagActiveClassName  — chip ink, selected
 * @param {string}  props.tagRestClassName    — chip ink, unselected
 * @param {string}  props.viewClassName       — RECENT/SAVED strip type
 * @param {string}  props.layoutClassName     — LIST/GRID strip type
 * @param {string}  props.stripActiveClassName — strip ink, selected (both strips)
 * @param {string}  props.stripRestClassName  — strip ink, unselected (both strips)
 * @param {string}  props.countClassName      — the "N of N" type/ink
 * @param {string}  props.tone                — 'default' | 'inverse' — forwarded to the search field (ControlToneInverse,
 *                                              2026-08-27): a page on a wash sets its header row's tone in one place
 */
const ContentFilters = ({
  tone = 'default',
  items,
  title,
  totalCount,
  titleIcon,
  filterGroups = [],
  filtersOpen,
  onFiltersOpenChange,
  initialFilters,
  renderItem,
  viewModeOptions,
  viewMode: viewModeProp,
  onViewModeChange,
  defaultViewMode,
  layoutOptions,
  defaultLayout,
  layout: layoutProp,
  onLayoutChange,
  layoutPlacement = 'below',
  viewPlacement = 'auto',
  onFilterChange,
  mutuallyExclusiveFilters = [],
  customFilterKeys = [],
  searchKeys = ['label', 'name', 'title', 'type'],
  searchValue,
  onSearchChange,
  headerActions,
  trailingActions,
  trailingPlacement = 'auto',
  leadingActions,
  belowActions,
  showCountOnlyWhenFiltering = false,
  iconComponent,
  className = '',
  titleClassName = 'kol-helper-14',
  titleUppercase = true,
  labelClassName = 'kol-eyebrow text-scream',
  labelUppercase = true,
  tagVariant = 'primary',
  tagSize = 'sm',
  tagActiveClassName = 'text-scream',
  tagRestClassName = 'text-meta',
  viewClassName = 'kol-helper-14',
  layoutClassName = 'kol-helper-12',
  stripActiveClassName = 'text-oq-96',
  stripRestClassName = 'text-oq-48 hover:text-oq-64',
  countClassName = 'kol-helper-12 text-oq-48',
}) => {
  const IconSeam = iconComponent || IconLoader
  const [activeFilters, setActiveFilters] = useState(() => new Set(initialFilters))
  const [internalExpanded, setInternalExpanded] = useState(false)
  const isExpanded = filtersOpen !== undefined ? filtersOpen : internalExpanded
  const setIsExpanded = (next) => {
    setInternalExpanded(next)
    onFiltersOpenChange?.(next)
  }
  const [internalViewMode, setInternalViewMode] = useState(defaultViewMode ?? viewModeOptions?.[0]?.value)
  const viewMode = viewModeProp !== undefined ? viewModeProp : internalViewMode
  const [internalLayout, setInternalLayout] = useState(defaultLayout ?? layoutOptions?.[0]?.value ?? 'grid')
  const layout = layoutProp !== undefined ? layoutProp : internalLayout
  const setLayout = (next) => {
    setInternalLayout(next)
    onLayoutChange?.(next)
  }
  const [searchOpen, setSearchOpen] = useState(!!searchValue)
  const [internalSearch, setInternalSearch] = useState('')
  const searchText = searchValue !== undefined ? searchValue : internalSearch
  const setSearchText = (next) => {
    setInternalSearch(next)
    onSearchChange?.(next)
  }
  useEffect(() => { if (searchValue) setSearchOpen(true) }, [searchValue])

  const toggleFilter = (filterType, value) => {
    const newFilters = new Set(activeFilters)
    const filterKey = `${filterType}:${value}`
    if (newFilters.has(filterKey)) {
      newFilters.delete(filterKey)
    } else {
      if (mutuallyExclusiveFilters.includes(filterType)) {
        Array.from(newFilters).forEach((existing) => {
          if (existing.startsWith(`${filterType}:`)) newFilters.delete(existing)
        })
      }
      newFilters.add(filterKey)
    }
    setActiveFilters(newFilters)
    onFilterChange?.(newFilters, viewMode)
  }

  const clearAllFilters = () => {
    setActiveFilters(new Set())
    onFilterChange?.(new Set(), viewMode)
  }

  const handleViewModeChange = (mode) => {
    if (onViewModeChange) onViewModeChange(mode)
    else setInternalViewMode(mode)
    onFilterChange?.(activeFilters, mode)
  }

  const liveFilters = useMemo(() => {
    const offered = new Set(filterGroups.flatMap((g) => g.values.map((v) => `${g.key}:${v}`)))
    const live = [...activeFilters].filter((f) => offered.has(f) || customFilterKeys.includes(f.split(':')[0]))
    return live.length === activeFilters.size ? activeFilters : new Set(live)
  }, [activeFilters, filterGroups, customFilterKeys])

  const filteredItems = useMemo(() => {
    let result = filterItems(items, searchText, { keys: searchKeys })
    if (liveFilters.size === 0) return result
    return result.filter((item) => {
      let matches = true
      liveFilters.forEach((filter) => {
        const [filterType, value] = filter.split(':')
        if (customFilterKeys.includes(filterType)) return
        const itemValue = item[filterType]
        if (Array.isArray(itemValue)) {
          if (!itemValue.includes(value)) matches = false
        } else if (itemValue !== value) {
          matches = false
        }
      })
      return matches
    })
  }, [items, liveFilters, customFilterKeys, searchText, searchKeys])

  const showCount = !showCountOnlyWhenFiltering || isExpanded || searchOpen || liveFilters.size > 0

  const layoutStrip = layoutOptions ? (
    <div className="flex items-center gap-4">
      {layoutOptions.map((opt) => {
        const chip = (
          <span
            key={opt.value}
            onClick={opt.onClick ?? (() => setLayout(opt.value))}
            aria-pressed={opt.active !== undefined ? !!opt.active : undefined}
            className={`${layoutClassName} cursor-pointer select-none ${(opt.active ?? layout === opt.value) ? stripActiveClassName : stripRestClassName}`}
            style={{ letterSpacing: 1 }}
          >
            {opt.label}
          </span>
        )
        return opt.title ? <Tooltip key={opt.value} label={opt.title}>{chip}</Tooltip> : chip
      })}
    </div>
  ) : null

  const renderFilterGroup = (group, index = 0) => {
    const stacked = group.stack ?? index === 0
    const first = index === 0 && stacked
    return (
    <div key={group.key} className={`flex flex-col gap-3 ${first ? 'kol-filters-first' : stacked ? 'shrink-0' : 'min-w-0 flex-1'} ${group.className ?? ''}`.trim()}>
      <h4 className={labelClassName} style={labelUppercase && !/\bkol-eyebrow\b/.test(labelClassName) ? { textTransform: 'uppercase' } : undefined}>
        {group.label}
      </h4>
      <div className={`${stacked ? 'flex flex-col items-start gap-2' : 'flex flex-wrap gap-2 pr-12'} ${group.wrapClassName ?? ''}`.trim()}>
        {group.values.map((value) => (
          <Tag
            key={value}
            size={tagSize}
            variant={tagVariant}
            hash={false}
            active={activeFilters.has(`${group.key}:${value}`)}
            onClick={() => toggleFilter(group.key, value)}
            className={activeFilters.has(`${group.key}:${value}`) ? tagActiveClassName : tagRestClassName}
          >
            {value}
          </Tag>
        ))}
      </div>
    </div>
  )
  }

  const viewStrip = (wrapCls) => (
    <div className={`${wrapCls} items-center gap-4`}>
      {viewModeOptions.map((opt) => (
        <span
          key={opt.value}
          onClick={() => handleViewModeChange(opt.value)}
          className={`${viewClassName} cursor-pointer select-none ${viewMode === opt.value ? stripActiveClassName : stripRestClassName}`}
          style={{ textTransform: 'uppercase', letterSpacing: 1 }}
        >
          {opt.label}
        </span>
      ))}
    </div>
  )

  return (
    <div className={`w-full ${className}`.trim()} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--kol-spacing-3)' }}>
        <div className="flex items-center gap-3 md:gap-6">
          <h2 className={`flex items-center gap-2 md:gap-4 ${searchOpen ? 'max-md:hidden' : ''}`}>
            {titleIcon && <IconFrame name={titleIcon} variant="secondary" size="sm" />}
            <span className={`${titleClassName} pr-2 md:pr-4`} style={titleUppercase ? { textTransform: 'uppercase', letterSpacing: 1 } : undefined}>{title}</span>
          </h2>
          <Divider variant="vertical" className={searchOpen ? 'max-md:hidden' : ''} />
          <div className="flex items-center gap-1 min-w-0 max-md:flex-1">
            <IconFrame
              name="filter"
              variant="nav"
              size="sm"
              iconSize={16}
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label="Toggle filters"
            />
            <SearchInput
              expanding
              tone={tone}
              open={searchOpen}
              onOpenChange={(next) => { setSearchOpen(next); if (!next) setSearchText('') }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              expandedWidth={200}
              className="max-w-full"
              triggerLabel="Search"
              placeholder=""
              size="xs"
              iconSize={16}
              fieldHeight={28}
            />
            {headerActions}
          </div>
          {liveFilters.size > 0 && (
            <span
              className="kol-helper-12 text-meta cursor-pointer select-none group flex items-center gap-2"
              onClick={(e) => { e.stopPropagation(); clearAllFilters() }}
            >
              <span className="underline">({liveFilters.size}) {liveFilters.size === 1 ? 'filter' : 'filters'} active</span>
              <span className="hidden group-hover:inline text-body">×</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-6">
          {trailingActions && trailingPlacement !== 'below' && (
            <div className={`${trailingPlacement === 'auto' ? 'hidden md:flex' : 'flex'} items-center gap-6`}>
              {trailingActions}
              {layoutPlacement === 'header' && layoutStrip && <Divider variant="vertical" />}
            </div>
          )}
          {layoutPlacement === 'header' && layoutStrip}
          {viewModeOptions && viewPlacement !== 'below' && viewStrip(viewPlacement === 'auto' ? 'hidden md:flex' : 'flex')}
        </div>
      </div>

      <Divider className="mb-3" />

      {(() => {
        const view = viewModeOptions && viewPlacement !== 'header'
        const trail = trailingActions && trailingPlacement !== 'header'
        const shared = view && trail && viewPlacement === 'auto' && trailingPlacement === 'auto'
        if (shared) return (
          <div className="md:hidden mb-3 flex flex-wrap items-center gap-6 gap-y-2">
            {trailingActions}
            {viewStrip('flex flex-wrap gap-y-2')}
          </div>
        )
        return (
          <>
            {view && (
              <div className={`${viewPlacement === 'auto' ? 'md:hidden ' : ''}mb-3`}>
                {viewStrip('flex flex-wrap gap-y-2')}
              </div>
            )}
            {trail && (
              <div className={`${trailingPlacement === 'auto' ? 'md:hidden ' : ''}mb-3 flex flex-wrap items-center gap-6 gap-y-2`}>
                {trailingActions}
              </div>
            )}
          </>
        )
      })()}

      {(isExpanded || (layoutPlacement === 'below' && layoutStrip) || leadingActions || belowActions) && (
        <div className="kol-filters-row flex items-start justify-between gap-8 md:gap-16">
          <div className="flex min-w-0 flex-1 items-start gap-8 md:gap-16">
            {leadingActions}
            {isExpanded && filterGroups.map((group, i) => renderFilterGroup(group, i))}
            {isExpanded && liveFilters.size > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="kol-helper-12 transition-colors underline text-meta hover:text-body"
                style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                Clear all ({liveFilters.size})
              </button>
            )}
          </div>

          <div className="flex flex-shrink-0 items-center gap-6">
            {showCount && isExpanded && (
              <span className={countClassName} style={{ letterSpacing: 1 }}>
                {filteredItems.length} of {totalCount}
              </span>
            )}
            {layoutPlacement === 'below' && layoutStrip}
            {belowActions}
          </div>
        </div>
      )}

      <div style={{ marginTop: 'var(--kol-spacing-6)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <div style={{ containerType: 'inline-size', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>{renderItem(filteredItems, viewMode, layout)}</div>
      </div>
    </div>
  )
}

export default ContentFilters
