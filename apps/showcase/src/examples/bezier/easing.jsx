import { useState } from 'react'
import { Bezier } from '@kolkrabbi/kol-component'

export const title = 'An easing curve'
export const text = 'Two points in opposite corners and a handle on each: the curve of an ease, as CSS writes it in `cubic-bezier()`.'
export const height = 480

const EASE = [
  { x: 0, y: 1, hr: { x: 0.42, y: 0 } },
  { x: 1, y: 0, hl: { x: -0.42, y: 0 } },
]
const n = (v) => Math.round(v * 100) / 100

export default function BezierEasing() {
  const [points, setPoints] = useState(EASE)
  const [a, b] = points
  return (
    <div className="flex w-full flex-col gap-3">
      <Bezier value={points} onChange={(next) => setPoints(next.length === 2 ? next : points)} aspect={2} className="[--kol-tone-bg:var(--kol-ui-field)]" />
      <code className="kol-doc-code-inline self-start">cubic-bezier({n(a.x + (a.hr?.x ?? 0))}, {n(1 - a.y - (a.hr?.y ?? 0))}, {n(b.x + (b.hl?.x ?? 0))}, {n(1 - b.y - (b.hl?.y ?? 0))})</code>
    </div>
  )
}
