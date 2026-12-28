import { useMemo, useRef } from 'react'
import { Input } from '@kolkrabbi/kol-component'
import SearchPopover from '@kolkrabbi/kol-component/organisms/SearchPopover'

/**
 * DatabaseFilter: The field that filters the open result, with its panel of the result's columns.
 *
 * @param {object}   db       what `useDatabase` returns
 * @param {Array}    columns  the result's columns, as `gridOf` returns them
 * @param {boolean}  open     shows the panel
 * @param {Function} onOpen   the field took the focus
 * @param {Function} onClose  Enter, Escape, a kept filter or a press outside
 */
export function DatabaseFilter({ db, columns, open, onOpen, onClose }) {
  const field = useRef(null)
  const { filter, filters } = db.tab
  const anchor = useMemo(() => ({
    getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width + 16, r.height) },
    contains: (n) => !!field.current?.contains(n),
  }), [])
  const clear = () => db.setFilter('')
  const close = () => { db.keepFilter(); onClose() }
  const escape = (e) => {
    if (e.key !== 'Escape') return
    e.preventDefault()
    e.stopPropagation()
    clear()
    onClose()
  }
  return (
    <span ref={field} onFocus={(e) => { if (field.current.contains(e.target)) onOpen() }} onKeyDown={escape} data-database-filter>
      <Input type="search" size="xs" width={200} placeholder="Filter" aria-label="Filter the result" value={filter} onChange={(e) => db.setFilter(e.target.value)} onClear={clear} />
      <SearchPopover anchor={anchor} open={open} onClose={close} onSubmit={close} placeholder="Filter" query={filter} onQueryChange={db.setFilter} onClear={clear} searches={filters}
        filters={columns.map((c) => ({ id: c.prefix, label: `${c.prefix}:`, hint: String(c.type).toLowerCase(), onPick: () => db.setFilter(`${filter.trim()} ${c.prefix}:`.trim()) }))} />
    </span>
  )
}
