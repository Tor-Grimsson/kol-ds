import { useState } from 'react'
import { Bezier } from '@kolkrabbi/kol-component'

export const height = 384

const WAVE = [
  { x: 0, y: 0.5, hr: { x: 0.12, y: -0.3 } },
  { x: 0.5, y: 0.5, hl: { x: -0.12, y: 0.3 }, hr: { x: 0.12, y: -0.3 }, mode: 'mirror' },
  { x: 1, y: 0.5, hl: { x: -0.12, y: 0.3 } },
]

export default function BezierBasic() {
  const [points, setPoints] = useState(WAVE)
  return (
    <div className="h-72 w-full">
      <Bezier size="md" value={points} onChange={setPoints} className="[--kol-tone-bg:var(--kol-ui-field)]" />
    </div>
  )
}
