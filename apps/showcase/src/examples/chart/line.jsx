import { Legend, LineChart } from '@kolkrabbi/kol-dashboards'
import { MONTHS, VIEWS, VISITORS } from './data.js'

export const title = 'Line'
export const text = 'LineChart draws one line a series, with Legend under it.'
export const height = 384

export default function ChartLine() {
  return (
    <div className="flex w-full flex-col gap-4">
      <LineChart height={200} xLabels={MONTHS} showArea
        series={[
          { data: VIEWS.map((y, i) => ({ x: MONTHS[i], y })), color: 'var(--kol-surface-on-primary)' },
          { data: VISITORS.map((y, i) => ({ x: MONTHS[i], y })), color: 'var(--kol-palette-blue)' },
        ]} />
      <Legend items={[{ label: 'Page views' }, { label: 'Visitors', color: 'var(--kol-palette-blue)' }]} />
    </div>
  )
}
