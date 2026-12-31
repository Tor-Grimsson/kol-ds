import { useState } from 'react'
import { RailAppearance } from '@kolkrabbi/kol-component'

export default function Example() {
  const [l, setL] = useState({ x: 440, y: 575, w: 200, h: 200, rotation: 0, opacity: 100, radius: 0, radii: null, locked: false })
  const set = (patch) => setL({ ...l, ...patch })
  return (
    <div className="flex w-60 flex-col">
      <RailAppearance opacity={l.opacity} onOpacity={(opacity) => set({ opacity })} radius={l.radius} onRadius={(radius) => set({ radius, radii: null })} radii={l.radii}
        onRadii={(i, n) => { const next = l.radii ? [...l.radii] : [l.radius, l.radius, l.radius, l.radius]; next[i] = n; set({ radii: next }) }} onVisible={() => {}} />
    </div>
  )
}
