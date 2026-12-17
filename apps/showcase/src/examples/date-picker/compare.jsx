import { useState } from 'react'
import { DatePicker } from '@kolkrabbi/kol-component'

export const title = 'Compare'
export const text = 'Add a row under the ranges to set them against the period before.'

const GROUPS = [[{ key: '7d', label: 'Last 7 days', kbd: 'W' }, { key: '28d', label: 'Last 28 days', kbd: 'F' }, { key: '12m', label: 'Last 12 months', kbd: 'L' }]]
const labelOf = (key) => GROUPS.flat().find((r) => r.key === key)?.label

export default function DatePickerCompare() {
  const [range, setRange] = useState('28d')
  const [on, setOn] = useState(false)
  return (
    <div className="flex h-[200px] w-full items-start justify-center">
      <DatePicker size="md" align="start" groups={GROUPS} value={range} onChange={setRange}
        label={on ? `${labelOf(range)} vs before` : labelOf(range)}
        compare={{ label: on ? 'Stop comparing' : 'Compare', kbd: 'X', onClick: () => setOn(!on) }} />
    </div>
  )
}
