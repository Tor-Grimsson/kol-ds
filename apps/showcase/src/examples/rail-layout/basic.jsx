import { useState } from 'react'
import { RailLayout } from '@kolkrabbi/kol-component'

export default function Example() {
  const [l, setL] = useState({ x: 440, y: 575, w: 200, h: 200, rotation: 0, opacity: 100, radius: 0, radii: null, locked: false })
  const set = (patch) => setL({ ...l, ...patch })
  return (
    <div className="flex w-60 flex-col">
      <RailLayout w={l.w} h={l.h} onW={(w) => set({ w })} onH={(h) => set({ h })} locked={l.locked} onLock={() => set({ locked: !l.locked })} />
    </div>
  )
}
