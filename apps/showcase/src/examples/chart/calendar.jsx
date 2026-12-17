import { CalendarHeatmap, CalendarScale } from '@kolkrabbi/kol-dashboards'

export const title = 'Calendar'
export const text = 'CalendarHeatmap: a year of days, one square each, with CalendarScale as its key.'

const END = new Date(2026, 11, 17)
const DAYS = new Map(Array.from({ length: 365 }, (_, i) => {
  const d = new Date(END); d.setDate(d.getDate() - i)
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return [key, (i * 7) % 11 > 5 ? (i * 13) % 9 : 0]
}))

export default function ChartCalendar() {
  return (
    <div className="flex w-full flex-col gap-3">
      <CalendarHeatmap days={DAYS} end={END} weeks={26} label="deploys" />
      <span className="kol-dash-text kol-dash-text--sm self-end text-fg-64"><CalendarScale /></span>
    </div>
  )
}
