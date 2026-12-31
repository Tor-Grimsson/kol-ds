import { CmsCollection } from '@kolkrabbi/kol-component'
import { TABLES } from '@kolkrabbi/kol-database/sample'

export const title = 'CmsCollection'
export const text = 'CmsCollection is a second view of a database: a table as records. Press a row and its record opens, each field as text.'
export const height = 480
export const fill = true

const { columns, rows } = TABLES.boats
const COLUMNS = columns.map(([name]) => ({ accessor: name, header: name, ...(name === 'name' && { type: 'title' }) }))
const ROWS = rows.map((row) => Object.fromEntries(columns.map(([name], i) => [name, String(row[i] ?? '')])))
const FIELDS = columns.map(([name]) => ({ key: name, label: name, type: 'text' }))

export default function Example() {
  return <div className="h-[478px] w-full"><CmsCollection columns={COLUMNS} rows={ROWS} fields={FIELDS} /></div>
}
