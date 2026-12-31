import { useState } from 'react'
import { LineageChart } from '@kolkrabbi/kol-dashboards'

export const height = 384

const CHAINS = [
  { chain: [{ id: 'sketch', date: '2025-02-01' }, { id: 'editor', date: '2025-06-10' }, { id: 'studio', date: '2026-01-20' }] },
  { chain: [{ id: 'editor', date: '2025-06-10' }, { id: 'labs', date: '2025-10-05' }] },
  { chain: [{ id: 'notes', date: '2025-04-15' }, { id: 'folio', date: '2025-11-01' }] },
]
const ENDS = [{ id: 'sketch', date: '2025-08-01' }, { id: 'notes', date: '2026-02-01', into: 'folio' }]

export default function Example() {
  const [picked, setPicked] = useState(null)
  return (
    <div className="flex w-full flex-col gap-3">
      <LineageChart chains={CHAINS} ends={ENDS} onPick={setPicked} />
      <span className="kol-ui-meta text-oq-64" role="status">{picked ?? 'Press a name'}</span>
    </div>
  )
}
