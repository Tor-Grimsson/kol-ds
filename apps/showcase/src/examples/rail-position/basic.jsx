import { useState } from 'react'
import { RailPosition } from '@kolkrabbi/kol-component'

export default function Example() {
  const [l, setL] = useState({ x: 440, y: 575, w: 200, h: 200, rotation: 0, opacity: 100, radius: 0, radii: null, locked: false })
  const set = (patch) => setL({ ...l, ...patch })
  return (
    <div className="flex w-60 flex-col">
      <RailPosition x={l.x} y={l.y} rotation={l.rotation} onX={(x) => set({ x })} onY={(y) => set({ y })} onRotation={(rotation) => set({ rotation })} onAlign={() => {}} onRotate={() => set({ rotation: (l.rotation + 90) % 360 })} onFlip={() => {}} />
    </div>
  )
}
