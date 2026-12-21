import { useState } from 'react'
import { ObjectControlGradient, drawGradient, gradientPoints } from '@kolkrabbi/kol-component'

export const title = 'Controls'
export const text = 'The handles on the object itself. Drag a dot to move the gradient, drag a flag to move its stop, press the line to add one. Draw the object with `drawGradient` from the same points.'

export default function Example() {
  const [points, setPoints] = useState(gradientPoints('radial'))
  const [stops, setStops] = useState([{ pos: 0, color: '#D65D0E' }, { pos: 1, color: '#1F3A5F' }])
  const [at, setAt] = useState(0)
  return (
    <div className="relative m-8" style={{ width: 240, height: 240 }}>
      <canvas ref={(n) => drawGradient(n, { kind: 'radial', stops, points })} className="absolute inset-0 size-full" />
      <ObjectControlGradient kind="radial" points={points} onPoints={setPoints} stops={stops} selected={at} onSelect={setAt} onMove={setStops}
        onAdd={(pos, color, opacity) => { setStops([...stops, { pos, color, opacity }]); setAt(stops.length) }}
        onRemove={(i) => { setStops(stops.filter((_, j) => j !== i)); setAt(0) }} />
    </div>
  )
}
