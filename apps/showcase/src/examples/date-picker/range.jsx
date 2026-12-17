import { useState } from 'react'
import { DatePicker } from '@kolkrabbi/kol-component'

export const title = 'Range'
export const text = 'Pick a first and a last day. The menu closes on the second.'
export const height = 384

export default function DatePickerRange() {
  const [dates, setDates] = useState({ from: '2026-12-14', to: '2026-12-18' })
  return (
    <div className="flex h-[320px] w-full items-start justify-center">
      <DatePicker size="md" align="start" range date={dates} onDate={setDates} />
    </div>
  )
}
