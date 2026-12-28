import { DatabaseTabs, useDatabase } from '@kolkrabbi/kol-database'
import { adapter } from './data.js'

export const title = 'Tabs'
export const text = 'DatabaseTabs has a tab for each open table and query, and the engine\'s state at the end. The plus opens a new query.'

export default function Example() {
  const db = useDatabase({ adapter, storageKey: 'kol-showcase-database-page' })
  return <div className="kol-database w-full min-w-0"><DatabaseTabs db={db} /></div>
}
