import { Fragment, useMemo, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import FileTable from './FileTable.jsx'

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const WIDTHS = {
  panel: 'max-w-[var(--kol-content-panel)]',
  column: '',
}

const TableDefault = ({ caption, columns, rows, footer, variant = 'default', className = '', width = 'panel', rowClassName, size = 'sm', compact = false, lastRule = false, onOpen, sort: heldKey, dir: heldDir = 'desc', onSort, empty }) => {
  const [own, setOwn] = useState({ key: null, dir: null })
  const sort = onSort ? { key: heldKey ?? null, dir: heldKey != null ? heldDir : null } : own

  const cycle = (key) => onSort ? onSort(key) :
    setOwn((prev) =>
      prev.key !== key ? { key, dir: 'asc' }
      : prev.dir === 'asc' ? { key, dir: 'desc' }
      : { key: null, dir: null })

  const sorted = useMemo(() => {
    if (onSort || !sort.key || !sort.dir) return rows
    const col = columns.find((c) => c.accessor === sort.key)
    if (!col) return rows
    const val = (r) => (col.sortValue ? col.sortValue(r) : r[col.accessor])
    const sign = sort.dir === 'asc' ? 1 : -1
    return [...rows].sort((a, b) => {
      const x = val(a), y = val(b)
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * sign
      return collator.compare(String(x ?? ''), String(y ?? '')) * sign
    })
  }, [rows, columns, sort, onSort])

  if (empty != null && !rows.length) return <div className="kol-dash-text text-[var(--kol-ui-meta-ink,var(--kol-fg-48))] py-10 text-center">{empty}</div>

  const variantClass = variant === 'simple' ? 'kol-table--simple' : ''
  const wrapperClass = ['kol-table-wrapper', variantClass, lastRule && 'kol-table--last-rule', size === 'md' && 'kol-table--md', compact && 'kol-table--compact', WIDTHS[width] ?? WIDTHS.panel, className].filter(Boolean).join(' ')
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
                  <IconLoader name={sort.key !== column.accessor ? 'arrows-vertical' : sort.dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={16} />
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
                {column.render ? column.render(row) : row[column.accessor] ?? 'None'}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {footer ? (
        <tfoot className="kol-table-tfoot">
          <tr className="kol-table-row">
            {columns.map((column) => (
              <td key={column.accessor} className={column.wrap ? 'kol-table-cell-text kol-table-cell-text--wrap' : 'kol-table-cell-text'} style={column.style}>{footer[column.accessor]}</td>
            ))}
          </tr>
        </tfoot>
      ) : null}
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

/**
 * Table: Rows and columns of data. A column can sort the rows.
 *
 * @param {Array}                                          columns              `{ header, accessor, render, sortable, sortValue, wrap, style }` for each column
 * @param {Array}                                          rows                 one object per row, read by each column's `accessor`
 * @param {'default'|'simple'|'list'|'catalog'|'files'}    [variant='default']  `default` with lines and a header fill, `simple` with neither, `list` a row of 48 per item, `catalog` every row a link, `files` the file list
 * @param {Object}                                         [footer]             a last row read by each column's `accessor`, such as a total
 * @param {ReactNode}                                      [empty]              `default` and `simple`: the words in place of the table when there are no rows
 * @param {string}                                         [caption]            what the table holds, for screen readers
 * @param {'panel'|'column'}                               [width='panel']      as wide as a panel, or as its column
 * @param {'sm'|'md'}                                      [size='sm']          `default` and `simple`: the cells' text, the control text of that size
 * @param {boolean}                                        [compact=false]      shorter rows, and the `sm` text at every size
 * @param {boolean}                                        [lastRule=false]     a line under the last row
 * @param {Function}                                       [onOpen]             `(row) => void`; a row is pressed
 * @param {Function}                                       [rowClassName]       `(row, index) => string`, classes for a row
 * @param {Function}                                       [rowKey]             `list` and `catalog`: `(row) => key`
 * @param {Function}                                       [rowHref]            `list` and `catalog`: `(row) => address`; the row is a link
 * @param {ElementType}                                    [linkComponent]      `list` and `catalog`: a router's Link
 * @param {string}                                         [sort]               the column sorted by: its `sortKey` in `list` and `catalog`, its `accessor` in the others
 * @param {'asc'|'desc'}                                   [dir='desc']         the direction
 * @param {Function}                                       [onSort]             `(key) => void`; set, you hold the sort and pass the rows sorted
 * @param {string}                                         [className]          extra classes
 */
const Table = (props) => {
  if (props.variant === 'files') return <FileTable {...props} />
  if (props.variant === 'catalog') return <TableList {...props} />
  return props.variant === 'list' ? <TableList {...props} /> : <TableDefault {...props} />
}

export default Table
