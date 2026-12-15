import { useState } from 'react'
import { StatusChip } from '@kolkrabbi/kol-component'

const OPTIONS = [
  { value: 'Live', label: 'Live', tone: 'success' },
  { value: 'Draft', label: 'Draft', tone: 'warning' },
  { value: 'Failed', label: 'Failed', tone: 'error' },
  { value: 'Queued', label: 'Queued', tone: 'info' },
  { value: 'Archived', label: 'Archived' },
]

const FOCUS = ['Top', 'Center', 'Bottom']

export default function StatusChipPreview() {
  const [status, setStatus] = useState('Live')
  return <StatusChip value={status} options={OPTIONS} onChange={setStatus} />
}

export function examples() {
  const [focus, setFocus] = useState('Center')
  return (
    <div className="flex items-center gap-4">
      <StatusChip value={focus} options={FOCUS} onChange={setFocus} variant="primary" />
    </div>
  )
}
