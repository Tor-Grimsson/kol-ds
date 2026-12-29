import { useState } from 'react'
import { Histogram, TopStats } from '@kolkrabbi/kol-dashboards'
import { MONTHS, VIEWS, VISITORS } from './data.js'

export const height = 480
export const fill = true

const SERIES = { visitors: VISITORS, views: VIEWS }
const total = (list) => list.reduce((sum, n) => sum + n, 0).toLocaleString('en-GB')

export default function Example() {
  const [picked, setPicked] = useState('visitors')
  return (
    <div className="w-full [&>section]:rounded-none">
      <TopStats variant="realtime" selected={picked} onSelect={setPicked}
        items={[{ key: 'visitors', label: 'Visitors', value: total(VISITORS) }, { key: 'views', label: 'Page views', value: total(VIEWS) }]}>
        <div className="mt-6 flex h-[342px]">
          <Histogram data={SERIES[picked].map((count, i) => ({ range: MONTHS[i], count }))} barColor="var(--kol-surface-on-primary)" />
        </div>
      </TopStats>
    </div>
  )
}
