import { useMemo, useState } from 'react'
import { Badge, FilesList } from '@kolkrabbi/kol-component'
import { FILES } from './data.js'

export const title = 'Add a column'
export const text = 'Modules is a column of its own, drawn by `render`. Press Name, Modules or Saved to sort by it; you hold the sort and pass the rows sorted. On a phone Saved and Size give way.'

const COLUMNS = [
  { accessor: 'name' },
  { accessor: 'modules', header: 'Modules', sortable: true, render: (file) => file.modules && <Badge>{file.modules}</Badge> },
  { accessor: 'modified', header: 'Saved', phone: false },
  { accessor: 'size', sortable: false, phone: false },
]

export default function Example() {
  const [sort, setSort] = useState('modified')
  const rows = useMemo(() => [...FILES].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : (b[sort] ?? 0) - (a[sort] ?? 0))), [sort])
  return <FilesList rows={rows} columns={COLUMNS} sort={sort} onSort={setSort} className="w-full" />
}
