import { useState } from 'react'
import { OverlayShapeHandles } from '@kolkrabbi/kol-component'

/* A star's three dots (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.14): radius, ratio and count; a pressed dot shows
   its tag. Plain px in a relative stage, scale 1; the host owns the geometry and the drag */
export default function OverlayShapeHandlesPreview() {
  const [held, setHeld] = useState('count')
  const dots = [
    { id: 'radius', x: 230, y: 52, tag: 'Radius 0' },
    { id: 'ratio', x: 262, y: 120, tag: 'Ratio 40.0%' },
    { id: 'count', x: 330, y: 115, tag: 'Count 5' },
  ].map((d) => ({ ...d, tagged: d.id === held }))
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <OverlayShapeHandles dots={dots} scale={1} onDotDown={(id) => setHeld(id)} />
    </div>
  )
}
