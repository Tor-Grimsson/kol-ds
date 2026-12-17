import { useState } from 'react'
import { DatePicker } from '@kolkrabbi/kol-component'

export const title = 'Choices only'
export const text = 'With `groups` and no `onDate`, it is a list of ready-made days and ranges.'
export const height = 384

const GROUPS = [
  [{ key: 'today', label: 'Today', kbd: 'D' }, { key: 'yesterday', label: 'Yesterday', kbd: 'E' }],
  [{ key: '7d', label: 'Last 7 days', kbd: 'W' }, { key: '28d', label: 'Last 28 days', kbd: 'F' }, { key: 'month', label: 'This month', kbd: 'M' }, { key: 'year', label: 'This year', kbd: 'Y' }],
  [{ key: 'custom', label: 'Custom range', kbd: 'C' }],
]
const labelOf = (key) => GROUPS.flat().find((r) => r.key === key)?.label

export default function DatePickerChoices() {
  const [range, setRange] = useState('7d')
  return (
    <div className="flex h-[300px] w-full items-start justify-center">
      <DatePicker size="md" align="start" groups={GROUPS} value={range} onChange={setRange} label={labelOf(range)} />
    </div>
  )
}
