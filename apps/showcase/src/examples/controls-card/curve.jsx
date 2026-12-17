import { useState } from 'react'
import { CurveEditor, defaultCurveFor } from '@kolkrabbi/kol-component'

export const title = 'A curve written as formulas'
export const text = 'CurveEditor is a ControlsCard: the kind of curve is its menu and the formulas are its fields.'
export const height = 384

const TAU = Math.PI * 2
const compile = (expr, args) => {
  try { const f = new Function(...args, 'TAU', 'PHI', `with (Math) { return (${expr}) }`); f(...args.map(() => 1), TAU, 1.618); return f } catch { return null }
}

function points(curve) {
  const [a, b] = curve.range ?? [0, TAU]
  const steps = 600
  const at = (i) => a + ((b - a) * i) / steps
  if (curve.kind === 'polar') {
    const r = compile(curve.r, ['th'])
    return r ? Array.from({ length: steps + 1 }, (_, i) => { const th = at(i); const v = r(th, TAU); return [v * Math.cos(th), v * Math.sin(th)] }) : []
  }
  const x = compile(curve.x, ['t']), y = compile(curve.y, ['t'])
  return x && y ? Array.from({ length: steps + 1 }, (_, i) => [x(at(i), TAU), y(at(i), TAU)]) : []
}

function Plot({ curve }) {
  const pts = points(curve).filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y))
  const m = Math.max(1e-6, ...pts.flat().map(Math.abs))
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${((x / m) * 45 + 50).toFixed(1)} ${((-y / m) * 45 + 50).toFixed(1)}`).join('')
  return (
    <svg viewBox="0 0 100 100" className="size-56">
      <path d={d} fill="none" stroke="var(--kol-accent-primary)" strokeWidth="0.6" />
    </svg>
  )
}

export default function ControlsCardCurve() {
  const [curve, setCurve] = useState({ ...defaultCurveFor('polar'), range: [0, 6.28] })
  return (
    <CurveEditor size="md" className="w-full" value={curve} onChange={setCurve} validate={(expr, args) => !!compile(expr, args)}
      kinds={[{ value: 'polar', label: 'Polar' }, { value: 'param2d', label: 'Parametric 2D' }]} preview={<Plot curve={curve} />} />
  )
}
