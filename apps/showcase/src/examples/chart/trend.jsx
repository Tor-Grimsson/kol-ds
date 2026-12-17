import { useState } from 'react'
import { ChartHead, ChartWithLegend, TrendChart, formatCount } from '@kolkrabbi/kol-dashboards'

export const title = 'Trend'
export const text = 'TrendChart with ChartHead above it: this period against the last, the views as chips and the series in a menu. Hover for a day.'
export const height = 480

const DAY = 86400000
const START = Date.UTC(2026, 10, 1)
const days = (shift) => Array.from({ length: 30 }, (_, i) => START + (i - shift) * DAY)
const CUR = Array.from({ length: 30 }, (_, i) => 120 + Math.round(40 * Math.sin(i / 3) + i * 3))
const PREV = Array.from({ length: 30 }, (_, i) => 110 + Math.round(30 * Math.cos(i / 4) + i * 2))
const VIEWS = [{ id: 'visitors', label: 'Visitors' }, { id: 'views', label: 'Views' }]
const SERIES = [{ key: 'now', label: 'This month', color: 'var(--kol-palette-blue)' }, { key: 'before', label: 'Last month', color: 'var(--kol-fg-48)' }]

export default function ChartTrend() {
  const [view, setView] = useState('visitors')
  const [picked, setPicked] = useState(['now', 'before'])
  const scale = view === 'views' ? 3 : 1
  const series = [{ buckets: days(0), values: CUR.map((v) => v * scale) }, picked.includes('before') ? { buckets: days(30), values: PREV.map((v) => v * scale) } : null]
  return (
    <div className="flex w-full flex-col">
      <ChartHead title="Visitors" view={view} views={VIEWS} onView={setView} seriesOptions={SERIES} picked={picked} onPicked={setPicked} />
      <ChartWithLegend items={SERIES.filter((s) => picked.includes(s.key))}>
        <TrendChart metric={{ key: view, label: VIEWS.find((v) => v.id === view).label, fmt: formatCount }} series={series} unit="day"
          period={{ start: START, end: START + 29 * DAY }} height={240} onPick={() => {}} />
      </ChartWithLegend>
    </div>
  )
}
