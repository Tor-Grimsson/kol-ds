import { useState } from 'react'
import { XYPad } from '@kolkrabbi/kol-component'

export const height = 384

export default function XYPadBasic() {
  const [axes, setAxes] = useState({ wdth: 100, wght: 500 })
  return (
    <div className="flex w-56 flex-col gap-3">
      <XYPad xValue={axes.wdth} yValue={axes.wght} xMin={50} xMax={200} yMin={100} yMax={900}
        xLabel="Width" yLabel="Weight" onChange={(x, y) => setAxes({ wdth: Math.round(x), wght: Math.round(y) })} />
      <span className="kol-field-description text-center tabular-nums">Width {axes.wdth}, weight {axes.wght}</span>
    </div>
  )
}
