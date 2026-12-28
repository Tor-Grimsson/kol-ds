import { useState } from 'react'
import { DatabaseGrid, DatabasePeek, gridOf, sortOf, useDatabase } from '@kolkrabbi/kol-database'
import { adapter } from './data.js'

export const title = 'Grid'
export const text = 'DatabaseGrid draws what `gridOf` makes of a result. The arrow keys move the lit cell, a column\'s head sorts, and Enter or a double click opens the row in DatabasePeek.'
export const height = 384

export default function Example() {
  const db = useDatabase({ adapter, storageKey: 'kol-showcase-database-page' })
  const [peek, setPeek] = useState(null)
  const grid = gridOf(db.tab?.result)
  if (!db.tab) return null
  return (
    <div className="kol-database flex h-80 w-full min-w-0 flex-col bg-surface-secondary">
      <DatabaseGrid grid={grid} cell={db.tab.cell} onCell={db.setCell} sort={sortOf(db.tab.text)} onSort={db.sort} onPeek={setPeek} />
      <DatabasePeek row={grid.rows[peek]} columns={grid.columns} title={`Row ${(peek ?? 0) + 1}`} onClose={() => setPeek(null)} />
    </div>
  )
}
