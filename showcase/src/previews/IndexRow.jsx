import { useState } from 'react'
import { IndexRow } from '@kolkrabbi/kol-component'

export const stage = 'lg'

const ROWS = [
  { id: 'a', title: 'Design the Tasks tab (Briefs / Todos / Other)', cells: ['Briefs', { value: '—', mono: true }, 'Open'] },
  { id: 'b', title: 'Wire the capture inbox', cells: ['Todos', { value: '2026-07-04', mono: true }, 'Open'] },
]

export default function IndexRowPreview() {
  const [done, setDone] = useState(false)
  const r = ROWS[0]
  return (
    <div className="flex w-full max-w-[940px] flex-col gap-1">
      <IndexRow title={r.title} cells={r.cells} selected onClick={() => {}} checked={done} onCheck={setDone} />
    </div>
  )
}

export function examples() {
  const [done, setDone] = useState({})
  const [sel, setSel] = useState('a')
  const rows = ROWS.slice(1)
  return (
    <div className="flex w-full max-w-[940px] flex-col gap-1">
      {rows.map((r) => (
        <IndexRow key={r.id} title={r.title} cells={r.cells} selected={sel === r.id} onClick={() => setSel(r.id)}
          checked={!!done[r.id]} onCheck={(v) => setDone((d) => ({ ...d, [r.id]: v }))} />
      ))}
    </div>
  )
}
