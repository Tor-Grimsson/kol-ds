import { useState } from 'react'
import { RadialBars } from '@kolkrabbi/kol-dashboards'

export const height = 480

const VISITS = [2, 1, 1, 0, 1, 3, 8, 14, 22, 26, 24, 21, 25, 23, 20, 18, 19, 16, 12, 9, 7, 5, 4, 3]
const HOURS = VISITS.map((value, i) => ({ key: i, label: `${String(i).padStart(2, '0')}:00`, value }))

export default function Example() {
  const [hour, setHour] = useState(null)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <RadialBars data={HOURS} shade={[9, 17]} label="visits" onPick={setHour} />
      <span className="kol-ui-meta text-oq-64" role="status">{hour ? `${hour.label}: ${hour.value} visits` : 'Press an hour'}</span>
    </div>
  )
}
