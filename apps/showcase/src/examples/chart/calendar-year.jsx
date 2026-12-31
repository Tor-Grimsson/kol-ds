import { useState } from 'react'
import { CalendarHeatmap } from '@kolkrabbi/kol-dashboards'

export const title = 'Calendar, one year'
export const text = 'With `year` CalendarHeatmap draws 1 January to 31 December of that year. With `onPick` a counted day is a button.'

const DAYS = new Map(Array.from({ length: 365 }, (_, i) => {
  const d = new Date(2026, 0, 1 + i)
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return [key, (i * 7) % 11 > 5 ? (i * 13) % 9 : 0]
}))

export default function Example() {
  const [day, setDay] = useState(null)
  return (
    <div className="flex w-full flex-col gap-3">
      <CalendarHeatmap days={DAYS} year={2026} bands="auto" label="deploys" onPick={setDay} />
      <span className="kol-ui-meta text-oq-64" role="status">{day ? `${day}: ${DAYS.get(day)} deploys` : 'Press a day'}</span>
    </div>
  )
}
