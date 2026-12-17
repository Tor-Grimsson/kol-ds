import { WeeklyBars } from '@kolkrabbi/kol-dashboards'

export const title = 'Weekly bars'
export const text = 'WeeklyBars: one bar a week with its count over it, the week you are in drawn in the ink.'

const WEEKS = [
  { label: '01 to 07', count: 13 },
  { label: '08 to 14', count: 19 },
  { label: '15 to 21', count: 24 },
  { label: '22 to 28', count: 31, current: true },
]

export default function ChartWeeklyBars() {
  return <WeeklyBars weeks={WEEKS} height={120} className="w-full" />
}
