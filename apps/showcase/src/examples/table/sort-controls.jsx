import { useState } from 'react'
import { SortControls } from '@kolkrabbi/kol-component'

export const title = 'SortControls'
export const text = 'A row of SortHeaders for a list that is not a table. Every name has its arrow, quiet until it is the sort. Press one to sort by it, again to turn the direction.'

const FIELDS = [
  { value: 'name', label: 'Name' },
  { value: 'date', label: 'Date' },
  { value: 'size', label: 'Size' },
]

export default function TableSortControls() {
  const [sort, setSort] = useState({ by: 'date', dir: 'desc' })
  const onSort = (field) => setSort((s) => (s.by === field ? { by: field, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { by: field, dir: 'asc' }))
  return <SortControls options={FIELDS} sortBy={sort.by} sortDir={sort.dir} onSort={onSort} />
}
