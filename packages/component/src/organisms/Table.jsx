import { Fragment, useMemo, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import FilesList from './FilesList.jsx'
import Checkbox from '../atoms/Checkbox.jsx'
import { Menu, MenuTrigger } from '../molecules/Menu.jsx'

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const WIDTHS = {
  panel: 'max-w-[var(--kol-content-panel)]',
  column: '',
}

const cellClass = (column, row) => [
  (typeof column.className === 'function' ? column.className(row) : column.className) ?? (column.wrap ? 'kol-table-cell-text kol-table-cell-text--wrap' : 'kol-table-cell-text'),
  column.align === 'right' && 'kol-table-cell--right',
  column.tight && 'kol-table-cell--tight',
].filter(Boolean).join(' ')

const headClass = (column) => [column.headerClassName ?? 'kol-table-cell-title', column.align === 'right' && 'kol-table-cell--right', column.tight && 'kol-table-cell--tight'].filter(Boolean).join(' ')

const TableDefault = ({ caption, captionSide, columns: given, rows, footer, variant = 'default', className = '', width = 'panel', rowClassName, size = 'sm', compact = false, lastRule = false, onOpen, sort: heldKey, dir: heldDir = 'desc', onSort, empty, selected, selection, onSelection, hidden, toolbar, foot }) => {
  const [own, setOwn] = useState({ key: null, dir: null })
  const sort = onSort ? { key: heldKey ?? null, dir: heldKey != null ? heldDir : null } : own

  const cycle = (key) => onSort ? onSort(key) :
    setOwn((prev) =>
      prev.key !== key ? { key, dir: 'asc' }
      : prev.dir === 'asc' ? { key, dir: 'desc' }
      : { key: null, dir: null })

  const picked = selection ?? []
  const isPicked = (row) => (selected ? !!selected(row) : picked.includes(row.id))
  const columns = useMemo(() => {
    const shown = given.filter((c) => !hidden?.includes(c.accessor)).map((c) => (c.type !== 'actions' ? c : {
      header: <span className="sr-only">{c.header ?? 'Actions'}</span>, tight: true, ...c,
      render: (row) => (
        <Menu placement="bottom-end" align="end" aria-label={c.label ?? 'Actions'} items={c.items(row)}
          trigger={({ open, props }) => <MenuTrigger iconOnly="more-horizontal" size="xs" aria-label={c.label ?? 'Open menu'} open={open} {...props} />} />
      ),
    }))
    if (!onSelection) return shown
    const all = rows.length > 0 && rows.every((r) => picked.includes(r.id))
    const pick = {
      accessor: '__pick', tight: true,
      header: <Checkbox aria-label="Pick every row" checked={all} onChange={(on) => onSelection(on ? [...new Set([...picked, ...rows.map((r) => r.id)])] : picked.filter((id) => !rows.some((r) => r.id === id)))} />,
      render: (row) => <Checkbox aria-label="Pick this row" checked={picked.includes(row.id)} onChange={(on) => onSelection(on ? [...picked, row.id] : picked.filter((id) => id !== row.id))} />,
    }
    return [pick, ...shown]
  }, [given, hidden, onSelection, rows, selection])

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

  const framed = toolbar != null || foot != null
  if (empty != null && !rows.length && !framed) return <div className="kol-dash-text text-[var(--kol-ui-meta-ink,var(--kol-fg-48))] py-10 text-center">{empty}</div>

  const marks = selected != null || onSelection != null
  const variantClass = variant === 'simple' ? 'kol-table--simple' : ''
  const wrapperClass = ['kol-table-wrapper', variantClass, lastRule && 'kol-table--last-rule', size === 'md' && 'kol-table--md', compact && 'kol-table--compact', framed ? 'w-full' : WIDTHS[width] ?? WIDTHS.panel, !framed && className].filter(Boolean).join(' ')
  const table = (
  <div className={wrapperClass}>
    <table className="kol-table">
      {caption ? <caption className={captionSide === 'bottom' ? 'kol-table-caption' : 'sr-only'}>{caption}</caption> : null}
      <thead className="kol-table-thead">
        <tr>
          {columns.map((column) => (
            <th
              key={column.accessor}
              scope="col"
              className={headClass(column)}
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
        {sorted.map((row, rowIndex) => {
          const on = marks && isPicked(row)
          return (
          <tr key={row.id ?? row.token ?? rowIndex} className={`kol-table-row${onOpen ? ' cursor-pointer' : ''}${rowClassName ? ` ${rowClassName(row, rowIndex)}` : ''}`} data-selected={on || undefined} aria-selected={marks ? on : undefined} onClick={onOpen ? () => onOpen(row) : undefined}>
            {columns.map((column) => (
              <td key={column.accessor} className={cellClass(column, row)} style={column.style}>
                {column.render ? column.render(row) : row[column.accessor] ?? 'None'}
              </td>
            ))}
          </tr>
          )
        })}
        {framed && empty != null && !rows.length ? <tr className="kol-table-row"><td colSpan={columns.length} className="kol-table-cell-text kol-table-cell--empty">{empty}</td></tr> : null}
      </tbody>
      {footer ? (
        <tfoot className="kol-table-tfoot">
          <tr className="kol-table-row">
            {columns.map((column) => (
              <td key={column.accessor} className={cellClass({ ...column, className: undefined })} style={column.style}>{footer[column.accessor]}</td>
            ))}
          </tr>
        </tfoot>
      ) : null}
    </table>
  </div>
  )
  if (!framed) return table
  return (
    <div className={`flex w-full flex-col gap-4 ${WIDTHS[width] ?? WIDTHS.panel} ${className}`.trim()} data-table-framed>
      {toolbar != null ? <div className="flex items-center justify-between gap-4">{toolbar}</div> : null}
      {table}
      {foot != null ? <div className="flex items-center justify-between gap-4">{foot}</div> : null}
    </div>
  )
}

function TableList({ columns = [], rows = [], rowKey = (r) => r.id, onOpen, rowHref, linkComponent, sort, dir = 'desc', onSort, className = '' }) {
  const track = (list) => list.map((c) => (c.width ? `${c.width}px` : 'minmax(0,1fr)')).join(' ')
  const phone = columns.filter((c) => c.phone !== false)
  const grid = 'grid grid-cols-(--kol-table-cols) gap-x-6 mobile:grid-cols-(--kol-table-cols-phone)'
  const hide = (c) => (c.phone === false ? 'mobile:hidden' : '')
  const Link = linkComponent ?? 'a'
  return (
    <div role="table" className={`kol-table--list -mx-3 min-h-0 flex-1 overflow-y-auto pt-5 mobile:flex-none mobile:overflow-visible ${className}`.trim()} style={{ '--kol-table-cols': track(columns), '--kol-table-cols-phone': track(phone) }} data-file-list>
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
 * @param {Array}                                          columns              `{ header, accessor, render, sortable, sortValue, wrap, align, style }` for each column; `align: 'right'` sets the head and the cells against the right edge; `{ type: 'actions', accessor, items: (row) => [] }` is a menu at the row's end
 * @param {Array}                                          rows                 one object per row, read by each column's `accessor`
 * @param {'default'|'simple'|'list'|'catalog'|'files'}    [variant='default']  `default` in a box with a line round it, `simple` without the box, `list` a row of 48 per item, `catalog` every row a link, `files` the file list
 * @param {Object}                                         [footer]             a last row read by each column's `accessor`, such as a total
 * @param {ReactNode}                                      [empty]              `default` and `simple`: the words in place of the table when there are no rows
 * @param {string}                                         [caption]            what the table holds, for screen readers
 * @param {'bottom'}                                       [captionSide]        shows the caption under the table
 * @param {Function}                                       [selected]           `(row) => boolean`; a picked row is lit
 * @param {Array}                                          [selection]          the ids of the picked rows; with `onSelection` a checkbox column stands at the left
 * @param {Function}                                       [onSelection]        `(ids) => void`
 * @param {Array}                                          [hidden]             accessors of columns left out
 * @param {ReactNode}                                      [toolbar]            a row over the table, such as a filter and a Columns menu
 * @param {ReactNode}                                      [foot]               a row under the table, such as a count and Pagination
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
  if (props.variant === 'files') return <FilesList {...props} />
  if (props.variant === 'catalog') return <TableList {...props} />
  return props.variant === 'list' ? <TableList {...props} /> : <TableDefault {...props} />
}

export default Table
