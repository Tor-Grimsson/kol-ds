import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { LineChart } from '@kolkrabbi/kol-dashboards'
import { MONTHS, VISITORS } from './data.js'

export const title = 'Entry'
export const text = 'Every chart takes `play`: when it turns true the chart draws itself in, once. `hidden` holds it at nothing until then.'
export const height = 384

export default function Example() {
  const [play, setPlay] = useState(false)
  const again = () => { setPlay(false); requestAnimationFrame(() => setPlay(true)) }
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <Button size="sm" variant="primary" iconLeft="play" onClick={again}>Play</Button>
      <div className="w-full"><LineChart height={200} xLabels={MONTHS} showArea play={play} hidden series={[{ data: VISITORS.map((y, i) => ({ x: MONTHS[i], y })), color: 'var(--kol-palette-blue)' }]} /></div>
    </div>
  )
}
