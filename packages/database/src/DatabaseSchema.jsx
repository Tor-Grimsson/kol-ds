import { NavGroup, RailSchema } from '@kolkrabbi/kol-component'

const bySchema = (tables) => [...new Set(tables.map((t) => t.schema ?? ''))].map((schema) => [schema, tables.filter((t) => (t.schema ?? '') === schema)])

/**
 * DatabaseSchema: The schemas and their tables. Each table opens to its columns with their types.
 *
 * @param {Array}    tables      `[{ name, schema, columns: [{ name, type }] }]`
 * @param {Function} [onTable]   `(table)` a table is pressed
 * @param {Function} [onColumn]  `(name, table)` a column is pressed
 */
export function DatabaseSchema({ tables, onTable, onColumn }) {
  return bySchema(tables).map(([schema, own]) => {
    const list = <RailSchema key={schema} tables={own} onTable={onTable} onColumn={onColumn} />
    return schema ? <NavGroup key={schema} size="xs" icon="folder" label={schema} count={own.length}>{list}</NavGroup> : list
  })
}
