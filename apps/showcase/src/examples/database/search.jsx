import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { DatabaseSearch, useDatabase } from '@kolkrabbi/kol-database'
import { adapter, groups } from './data.js'

export const title = 'Search'
export const text = 'DatabaseSearch looks through tables, columns, saved queries and the history. A row opens in a tab.'

export default function Example() {
  const db = useDatabase({ adapter, groups, storageKey: 'kol-showcase-database-page' })
  const [open, setOpen] = useState(false)
  return (
    <div className="kol-database flex flex-col items-center gap-3">
      <Button size="md" variant="primary" iconLeft="search" onClick={() => setOpen(true)}>Search</Button>
      <span className="kol-ui-meta text-oq-64" role="status">{db.tab?.label}</span>
      <DatabaseSearch db={db} open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
