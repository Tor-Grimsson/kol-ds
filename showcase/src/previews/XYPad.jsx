import { useState } from 'react'
import { XYPad } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export default function XYPadPreview() {
  const [v, setV] = useState({ x: 100, y: 500 })
  return (
    <div className="flex w-56 flex-col gap-2">
      <XYPad
        xValue={v.x} yValue={v.y}
        xMin={50} xMax={200}
        yMin={100} yMax={900}
        xLabel="Width" yLabel="Weight"
        onChange={(x, y) => setV({ x: Math.round(x), y: Math.round(y) })}
      />
      <span className="kol-helper-10 text-meta">wdth {v.x} · wght {v.y}</span>
    </div>
  )
}
