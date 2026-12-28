import NavGroup from '../molecules/NavGroup.jsx'
import NavRow from '../molecules/NavRow.jsx'

/**
 * RailSchema: A database's tables and columns, for a Rail. Each table is a NavGroup that opens to its columns;
 * each column row carries its type at the end in one quiet ink. A column's press is the caller's: a SQL editor puts
 * the name at its cursor.
 *
 * @param {Array}    tables      [{ name, columns: [{ name, type }] }]
 * @param {Function} [onColumn]  (columnName, table) a column row's press
 * @param {Function} [onTable]   (table) a table row's press; without it the press opens and shuts the table
 * @param {string}   [className]
 */
export default function RailSchema({ tables = [], onColumn, onTable, className = '' }) {
  return (
    <div className={`flex flex-col ${className}`.trim()}>
      {tables.map((table) => (
        <NavGroup key={table.name} size="xs" icon="database" label={table.name} onClick={onTable ? () => onTable(table) : undefined}>
          {table.columns.map((column) => (
            <NavRow key={column.name} size="xs" label={column.name}
              onClick={onColumn ? () => onColumn(column.name, table) : undefined}
              trailing={<span className="kol-ui-meta shrink-0 text-oq-64">{String(column.type).toLowerCase()}</span>} />
          ))}
        </NavGroup>
      ))}
    </div>
  )
}
