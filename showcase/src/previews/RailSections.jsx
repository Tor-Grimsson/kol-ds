import { useState } from 'react'
import { RailAppearance, RailLayout, RailPosition, RailStrokeLine } from '@kolkrabbi/kol-component'

/* An editor right rail's sections for a selected rectangle (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.17): Position,
   Layout, Appearance and the stroke's line; the values and the writes are the host's, here one local layer */
export const stage = 'md'

export default function RailSectionsPreview() {
  const [l, setL] = useState({ x: 440, y: 575, w: 200, h: 200, rotation: 0, opacity: 100, radius: 0, radii: null, strokeWidth: 2, type: 'shape' })
  const set = (patch) => setL({ ...l, ...patch })
  return (
    <div className="flex w-[240px] flex-col">
      <RailPosition x={l.x} y={l.y} rotation={l.rotation} onX={(x) => set({ x })} onY={(y) => set({ y })} onRotation={(rotation) => set({ rotation })} onAlign={() => {}} onRotate={() => set({ rotation: (l.rotation + 90) % 360 })} onFlip={() => {}} />
      <RailLayout w={l.w} h={l.h} onW={(w) => set({ w })} onH={(h) => set({ h })} onLock={() => set({ locked: !l.locked })} locked={!!l.locked} />
      <RailAppearance opacity={l.opacity} onOpacity={(opacity) => set({ opacity })} radius={l.radius} onRadius={(radius) => set({ radius, radii: null })} radii={l.radii}
        onRadii={(i, n) => { const next = l.radii ? [...l.radii] : [l.radius, l.radius, l.radius, l.radius]; next[i] = n; set({ radii: next }) }} onVisible={() => {}} />
      <RailStrokeLine layer={l} canAlign canSides onPatch={set} />
    </div>
  )
}
