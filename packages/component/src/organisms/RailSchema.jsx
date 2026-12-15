import { Fragment, useState } from 'react'
import TreeRow from '../molecules/TreeRow.jsx'

const INK = [
  [/CHAR|TEXT|STRING|UTF8|UUID/i, 'text-(--kol-palette-green)'],
  [/INT|DOUBLE|FLOAT|DECIMAL|NUMERIC|REAL/i, 'text-(--kol-palette-blue)'],
  [/TIME|DATE|INTERVAL/i, 'text-(--kol-palette-orange)'],
  [/BOOL/i, 'text-(--kol-palette-purple)'],
]
const inkOf = (type = '') => INK.find(([re]) => re.test(type))?.[1] ?? 'text-body'

/**
 * RailSchema — A database's tables and columns, for a Rail. Each table is a tree row that opens to its columns;
 * each column row carries its type at the end, coloured by kind (text, number, time, true or false) from the palette,
 * as a schema browser shows it (DuckDB's UI, dbvis). A column's press is the caller's: a SQL editor puts the name at
 * its cursor.
 *
 * @param {Array}    tables      [{ name, columns: [{ name, type }] }]
 * @param {Function} [onColumn]  (columnName, table) a column row's press
 * @param {Function} [onTable]   (table) a table row's press; without it the press opens and shuts the table
 * @param {string}   [className]
 */
export default function RailSchema({ tables = [], onColumn, onTable, className = '' }) {
  const [shut, setShut] = useState(() => new Set())
  const toggle = (name) => setShut((s) => {
    const next = new Set(s)
    next.has(name) ? next.delete(name) : next.add(name)
    return next
  })
  return (
    <div className={`flex flex-col ${className}`.trim()}>
      {tables.map((table) => {
        const open = !shut.has(table.name)
        return (
          <Fragment key={table.name}>
            <TreeRow list tree icon="database" label={table.name} expanded={open}
              onToggle={() => toggle(table.name)} onClick={onTable ? () => onTable(table) : () => toggle(table.name)} />
            {open && table.columns.map((column) => (
              <TreeRow list key={column.name} size="xs" depth={1} label={column.name}
                onClick={onColumn ? () => onColumn(column.name, table) : undefined}
                trailing={<span className={`kol-ui-meta shrink-0 ${inkOf(column.type)}`}>{String(column.type).toLowerCase()}</span>} />
            ))}
          </Fragment>
        )
      })}
    </div>
  )
}
