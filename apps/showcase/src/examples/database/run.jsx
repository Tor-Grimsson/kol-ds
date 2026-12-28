import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { DatabaseScreen } from '@kolkrabbi/kol-database'
import { BIG_CATCHES, adapter } from './data.js'

export const title = 'A query from outside'
export const text = 'Hand DatabaseScreen a `run` and it opens the query in a tab of its own. A new `at` opens the next one.'
export const height = 480
export const fill = true

export default function Example() {
  const [run, setRun] = useState(null)
  return (
    <div className="flex h-[478px] w-full flex-col">
      <div className="p-4"><Button size="sm" onClick={() => setRun({ sql: BIG_CATCHES, at: Date.now() })}>Catch per boat</Button></div>
      <div className="relative min-h-0 flex-1"><DatabaseScreen adapter={adapter} run={run} storageKey="kol-showcase-database" /></div>
    </div>
  )
}
