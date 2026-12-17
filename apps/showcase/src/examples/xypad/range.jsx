import { useState } from 'react'
import { XYPad } from '@kolkrabbi/kol-component'

export const title = 'Range'
export const text = 'Without ranges both values run from 0 to 1.'

export default function XYPadRange() {
  const [point, setPoint] = useState({ x: 0.5, y: 0.5 })
  return (
    <div className="flex w-40 flex-col gap-3">
      <XYPad xValue={point.x} yValue={point.y} xLabel="X" yLabel="Y" onChange={(x, y) => setPoint({ x, y })} />
      <span className="kol-field-description text-center tabular-nums">{point.x.toFixed(2)}, {point.y.toFixed(2)}</span>
    </div>
  )
}
