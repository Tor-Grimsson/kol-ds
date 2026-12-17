import { useState } from 'react'
import { DatePicker } from '@kolkrabbi/kol-component'

export const title = 'Presets'
export const text = 'Give `groups` and `onDate` together, and the choices sit beside the month.'
export const height = 480

const GROUPS = [
  [{ key: 'today', label: 'Today', kbd: 'D' }, { key: 'yesterday', label: 'Yesterday', kbd: 'E' }],
  [{ key: '7d', label: 'Last 7 days', kbd: 'W' }, { key: '28d', label: 'Last 28 days', kbd: 'F' }],
]
const labelOf = (key) => GROUPS.flat().find((r) => r.key === key)?.label

export default function DatePickerPresets() {
  const [key, setKey] = useState('7d')
  const [dates, setDates] = useState(null)
  const pickDates = (next) => { setDates(next); setKey(null) }
  return (
    <div className="flex h-[360px] w-full items-start justify-center">
      <DatePicker size="md" align="start" range groups={GROUPS} value={key} onChange={(k) => { setKey(k); setDates(null) }}
        date={dates} onDate={pickDates} label={key ? labelOf(key) : undefined} />
    </div>
  )
}
