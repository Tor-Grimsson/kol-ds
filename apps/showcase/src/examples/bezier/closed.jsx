import { useState } from 'react'
import { Bezier } from '@kolkrabbi/kol-component'

export const title = 'Closed'
export const text = 'Set `closed` and the last point joins the first. Double click the line to add a point, Alt and click a point to take it away.'
export const height = 384

const LOOP = [
  { x: 0.2, y: 0.5, hl: { x: 0, y: 0.17 }, hr: { x: 0, y: -0.17 } },
  { x: 0.5, y: 0.2, hl: { x: -0.17, y: 0 }, hr: { x: 0.17, y: 0 } },
  { x: 0.8, y: 0.5, hl: { x: 0, y: -0.17 }, hr: { x: 0, y: 0.17 } },
  { x: 0.5, y: 0.8, hl: { x: 0.17, y: 0 }, hr: { x: -0.17, y: 0 } },
]

export default function BezierClosed() {
  const [points, setPoints] = useState(LOOP)
  return (
    <div className="w-64">
      <Bezier size="md" value={points} onChange={setPoints} closed minPoints={3} aspect={1} className="[--kol-tone-bg:var(--kol-ui-field)]" />
    </div>
  )
}
