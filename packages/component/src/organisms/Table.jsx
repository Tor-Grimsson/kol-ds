import { Fragment, useMemo, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { INDICATOR } from '../hooks/glyphLadders.js'
import FileTable from './FileTable.jsx'

/**
 * Table — data table.
 * Styles: src/styles/kol-components-organisms.css.
 *
 * Variants:
 *   default — bordered, column dividers, header bg
 *   simple  — borderless, flush, no column dividers
 *   list    — the caller's own columns as a list of 48 rows (below); the file list is FileTable
 *   catalog — a catalogue: every row a link to its item, the caller's own cells (below)
 *
 * SORTING (2026-08-01): a column opts in with `sortable: true`. Clicking its
 * header cycles asc → desc → none, and the glyph says which. The header is a
 * real <button> inside the <th>, so it is keyboard-reachable and screen
 * readers get `aria-sort` on the cell. Uncontrolled by design — a table that
 * sorts itself needs no state from the page. Pass `sortValue(row)` when the
 * rendered cell is not what should be compared (a chip, a link, a date
 * string).
 *
 * `onOpen(row)` on default and simple: a click on a row opens it (a read-only CollectionTable's record,
 * plan-2026-12-13-chess-ui-match 5.1); the row takes the pointer cursor.
 */
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const WIDTHS = {
  panel: 'max-w-[var(--kol-content-panel)]',
  column: '',
}

const TableDefault = ({ caption, columns, rows, variant = 'default', className = '', width = 'panel', rowClassName, compact = false, lastRule = false, onOpen }) => {
  const [sort, setSort] = useState({ key: null, dir: null })

  const cycle = (key) =>
    setSort((prev) =>
      prev.key !== key ? { key, dir: 'asc' }
      : prev.dir === 'asc' ? { key, dir: 'desc' }
      : { key: null, dir: null })

  const sorted = useMemo(() => {
    if (!sort.key || !sort.dir) return rows
    const col = columns.find((c) => c.accessor === sort.key)
    if (!col) return rows
    const val = (r) => (col.sortValue ? col.sortValue(r) : r[col.accessor])
    const sign = sort.dir === 'asc' ? 1 : -1
    return [...rows].sort((a, b) => {
      const x = val(a), y = val(b)
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * sign
      return collator.compare(String(x ?? ''), String(y ?? '')) * sign
    })
  }, [rows, columns, sort])

  const variantClass = variant === 'simple' ? 'kol-table--simple' : ''
  const wrapperClass = ['kol-table-wrapper', variantClass, lastRule && 'kol-table--last-rule', compact && 'kol-table--compact', WIDTHS[width] ?? WIDTHS.panel, className].filter(Boolean).join(' ')
  return (
  <div className={wrapperClass}>
    <table className="kol-table">
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <thead className="kol-table-thead">
        <tr>
          {columns.map((column) => (
            <th
              key={column.accessor}
              scope="col"
              className={column.headerClassName ?? 'kol-table-cell-title'}
              style={column.style}
              aria-sort={sort.key === column.accessor ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
            >
              {column.sortable ? (
                <button
                  type="button"
                  className="kol-table-sort"
                  onClick={() => cycle(column.accessor)}
                >
                  {column.header}
                  <IconLoader
                    name={sort.key === column.accessor && sort.dir === 'desc' ? 'chevron-down' : 'chevron-up'}
                    size={INDICATOR.sm}
                    className={sort.key === column.accessor ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}
                  />
                </button>
              ) : (
                column.header
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row, rowIndex) => (
          <tr key={row.id ?? row.token ?? rowIndex} className={`kol-table-row${onOpen ? ' cursor-pointer' : ''}${rowClassName ? ` ${rowClassName(row, rowIndex)}` : ''}`} onClick={onOpen ? () => onOpen(row) : undefined}>
            {columns.map((column) => (
              <td key={column.accessor} className={(typeof column.className === 'function' ? column.className(row) : column.className) ?? (column.wrap ? 'kol-table-cell-text kol-table-cell-text--wrap' : 'kol-table-cell-text')} style={column.style}>
                {column.render ? column.render(row) : row[column.accessor] ?? '—'}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  )
}

function TableList({ columns = [], rows = [], rowKey = (r) => r.id, onOpen, rowHref, linkComponent, sort, dir = 'desc', onSort, className = '' }) {
  const track = (list) => list.map((c) => (c.width ? `${c.width}px` : 'minmax(0,1fr)')).join(' ')
  const phone = columns.filter((c) => c.phone !== false)
  const grid = 'grid grid-cols-(--kol-table-cols) gap-x-6 max-md:grid-cols-(--kol-table-cols-phone)'
  const hide = (c) => (c.phone === false ? 'max-md:hidden' : '')
  const Link = linkComponent ?? 'a'
  return (
    <div role="table" className={`kol-table--list -mx-3 min-h-0 flex-1 overflow-y-auto pt-5 max-md:flex-none max-md:overflow-visible ${className}`.trim()} style={{ '--kol-table-cols': track(columns), '--kol-table-cols-phone': track(phone) }} data-file-list>
      <div role="row" className={`kol-table-head ${grid} mx-3 h-10 shrink-0 items-center border-b border-(--kol-oq-08)`} data-file-list-header>
        {columns.map((c, i) => {
          const on = c.sortKey != null && c.sortKey === sort
          return (
            <span key={i} role="columnheader" aria-sort={on ? (dir === 'asc' ? 'ascending' : 'descending') : undefined} className={`flex min-w-0 items-center ${on ? 'is-sorted' : ''} ${hide(c)}`}>
              {c.sortKey != null && onSort
                ? <button type="button" onClick={() => onSort(c.sortKey)} className="flex min-w-0 items-center gap-1 outline-none hover:text-(--kol-surface-on-primary) focus-visible:outline-solid focus-visible:outline-1"><span className="truncate">{c.header}</span>{on && <IconLoader name={dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={12} />}</button>
                : <span className="truncate">{c.header}</span>}
            </span>
          )
        })}
      </div>
      {rows.map((row) => {
        const cells = <>
          {columns.map((c, i) => <span key={i} role="cell" className={`flex min-w-0 items-center ${hide(c)}`}>{c.render(row)}</span>)}
        </>
        const cls = `kol-table-row ${grid} h-12 shrink-0 items-center px-3 outline-none`
        return rowHref
          ? <Link key={rowKey(row)} role="row" {...(linkComponent ? { to: rowHref(row) } : { href: rowHref(row) })} className={`${cls} group`} data-file-row={rowKey(row)}>{cells}</Link>
          : <div key={rowKey(row)} role="row" tabIndex={0} onDoubleClick={() => onOpen?.(row)} onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(row) }} className={`${cls} cursor-default`} data-file-row={rowKey(row)}>{cells}</div>
      })}
    </div>
  )
}

const Table = (props) => {
  if (props.variant === 'files') return <FileTable {...props} />
  if (props.variant === 'catalog') return <TableList {...props} />
  return props.variant === 'list' ? <TableList {...props} /> : <TableDefault {...props} />
}

export default Table
