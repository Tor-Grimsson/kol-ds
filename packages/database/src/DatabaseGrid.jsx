import { useEffect, useRef } from 'react'
import { Table } from '@kolkrabbi/kol-component'
import { moveCell } from './core/grid.js'

const ARROW = { asc: '↑', desc: '↓' }

function Cell({ cell, lit }) {
  const inner = cell.href
    ? <a href={cell.href} target="_blank" rel="noreferrer noopener" tabIndex={-1} className="underline underline-offset-2">{cell.text}</a>
    : cell.text
  return <span data-lit={lit || undefined} className={`block max-w-[40ch] truncate ${cell.empty ? 'opacity-50' : ''}`}>{inner}</span>
}

/**
 * DatabaseGrid: A query's result as a grid. Row numbers, each column's type beside its name and one lit cell the arrow keys move.
 *
 * @param {object}   grid        what `gridOf` returns
 * @param {object}   cell        `{ row, col }`, the lit cell
 * @param {Function} onCell      `({ row, col })` as it moves
 * @param {Function} [onPeek]    `(row)` on Enter and on a double click
 * @param {Function} [onSort]    `(column)` on S and on a press of a column's head
 * @param {object}   [sort]      `{ column, dir }`, what the result is sorted by
 */
export function DatabaseGrid({ grid, cell, onCell, onPeek, onSort, sort }) {
  const box = useRef(null)
  const { columns, rows } = grid
  useEffect(() => {
    if (document.activeElement === box.current) box.current.querySelector('[data-lit]')?.closest('td').scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [cell])

  const placeOf = (target) => {
    const td = target.closest('td')
    return td && { row: td.parentElement.sectionRowIndex, col: Math.max(0, td.cellIndex - 1) }
  }
  const press = (e) => {
    const head = e.target.closest('th')
    if (head?.cellIndex > 0) { onSort?.(columns[head.cellIndex - 1].name); return }
    const to = placeOf(e.target)
    if (to) onCell(to)
  }
  const key = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const to = moveCell(cell, e.key, { rows: rows.length, cols: columns.length })
    if (to) onCell(to)
    else if (e.key === 'Enter' && rows[cell.row]) onPeek?.(cell.row)
    else if (e.key.toLowerCase() === 's' && columns[cell.col]) onSort?.(columns[cell.col].name)
    else return
    e.preventDefault()
    e.stopPropagation()
  }
  return (
    <div ref={box} tabIndex={0} role="group" aria-label="Result" onClick={press} onDoubleClick={(e) => { const to = placeOf(e.target); if (to) onPeek?.(to.row) }} onKeyDown={key}
      className="kol-database-grid min-h-0 flex-1 overflow-auto outline-none" data-database-grid>
      <Table variant="simple" width="column"
        columns={[
          { accessor: 'n', header: '#', render: (r) => <span className="text-oq-64">{r.n + 1}</span> },
          ...columns.map((c, j) => ({
            accessor: `c${j}`,
            header: <>{c.name}{sort?.column === c.name && ` ${ARROW[sort.dir]}`} <span className="kol-database-type text-oq-64">{String(c.type).toLowerCase()}</span></>,
            render: (r) => <Cell cell={r.cells[j]} lit={r.n === cell.row && j === cell.col} />,
          })),
        ]}
        rows={rows.map((r, n) => ({ n, cells: r.cells }))}
      />
    </div>
  )
}
