import { useState } from 'react'
import { Schedule } from '@kolkrabbi/kol-component'

export const title = 'Press an event'
export const text = 'With `onEvent` every event in every view is a button. It hands back the event as you gave it, so give each an `id`.'
export const height = 480

const EVENTS = [
  { id: 'catalogue', label: 'Spring catalogue', start: '2026-12-01', end: '2026-12-23' },
  { id: 'shoot', label: 'Cover shoot', start: '2026-12-14T10:00', end: '2026-12-14T13:00' },
  { id: 'print', label: 'Print week', start: '2026-12-14', end: '2026-12-18' },
  { id: 'printer', label: 'Printer', start: '2026-12-16T14:00', end: '2026-12-16T15:00' },
  { id: 'proofs', label: 'Proofs due', start: '2026-12-17' },
]

export default function Example() {
  const [pressed, setPressed] = useState(null)
  return (
    <div className="flex w-full flex-col gap-3">
      <Schedule className="w-full" date="2026-12-16" today="2026-12-16" events={EVENTS} onEvent={setPressed} />
      <span className="kol-field-description" role="status">{pressed ? `Pressed: ${pressed.label}` : 'Press an event'}</span>
    </div>
  )
}
