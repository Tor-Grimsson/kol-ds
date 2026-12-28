import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { DatabaseEditor } from '@kolkrabbi/kol-database'
import { BIG_CATCHES, adapter, tables } from './data.js'

export const title = 'Editor'
export const text = 'DatabaseEditor completes the names in `tables` and the SQL words as you type. ⌘ + Enter calls `onRun`.'

export default function Example() {
  const [sql, setSql] = useState(BIG_CATCHES)
  const [answer, setAnswer] = useState('not run yet')
  const run = () => adapter.runQuery(sql).then(({ rows }) => setAnswer(`${rows.length} rows`), (error) => setAnswer(error.message))
  return (
    <div className="kol-database flex w-full min-w-0 flex-col gap-3">
      <DatabaseEditor value={sql} onChange={setSql} onRun={run} tables={tables} />
      <div className="flex items-center gap-2">
        <Button size="xs" variant="accent" iconLeft="play" onClick={run}>Run</Button>
        <span className="kol-ui-meta text-oq-64" role="status">{answer}</span>
      </div>
    </div>
  )
}
