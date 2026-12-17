import { useId } from 'react'

const TAU = Math.PI * 2
const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v)

function cubicBezier(x1, y1, x2, y2, t) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  let lo = 0, hi = 1
  for (let i = 0; i < 30; i++) {
    const s = (lo + hi) / 2
    const oneMs = 1 - s
    const x = 3 * oneMs * oneMs * s * x1 + 3 * oneMs * s * s * x2 + s * s * s
    if (x < t) lo = s
    else       hi = s
  }
  const s = (lo + hi) / 2
  const oneMs = 1 - s
  return 3 * oneMs * oneMs * s * y1 + 3 * oneMs * s * s * y2 + s * s * s
}

function curveBlend(t, curve, blend, cp1, cp2) {
  const bias = (blend - 0.5) * 2
  switch (curve) {
    case 'linear':   return clamp(t + bias)
    case 'reverse':  return clamp((1 - t) + bias)
    case 'ease':     return clamp((t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)) + bias)
    case 'expo-in':  return clamp(Math.pow(t, 3) + bias)
    case 'expo-out': return clamp(1 - Math.pow(1 - t, 3) + bias)
    case 'log':      return clamp(Math.log(1 + t * 9) / Math.log(10) + bias)
    case 'sine':     return 0.5 + 0.5 * Math.sin((t + blend) * TAU)
    case 'custom':   return clamp(cubicBezier(cp1.x, cp1.y, cp2.x, cp2.y, t) + bias)
    case 'flat':
    default:         return blend
  }
}

const SAMPLES = 48
const STROKE = 'var(--kol-accent-primary)'

function sampleCurve(width, height, curve, blend, cp1, cp2, easing) {
  const pts = []
  for (let i = 0; i < SAMPLES; i++) {
    const t = i / (SAMPLES - 1)
    const v = clamp(easing ? easing(t) : curveBlend(t, curve, blend, cp1, cp2))
    pts.push({ x: t * width, y: (1 - v) * height })
  }
  return pts
}

function Handle({ cx, cy, role }) {
  return (
    <circle
      data-role={role}
      cx={cx}
      cy={cy}
      r="6"
      fill={STROKE}
      stroke="var(--kol-surface-primary)"
      strokeWidth="1.5"
      style={{ cursor: 'grab', pointerEvents: 'auto' }}
    />
  )
}

/**
 * CurveOverlay — An easing curve drawn over a frame, with two handles to drag when it is custom.
 *
 * It only draws. The handles carry `data-role="curve-cp1"` and `"curve-cp2"`; your frame reads the drag and passes the
 * new points back. 0 is at the bottom left, 1 at the top right.
 *
 * @param {number} width  the frame's width in px
 * @param {number} height  the frame's height in px
 * @param {'linear'|'reverse'|'ease'|'expo-in'|'expo-out'|'log'|'sine'|'flat'|'custom'} [curve='linear']  the curve; `custom` draws the two handles
 * @param {number} [blend=0.5]  how far the curve is moved up or down; 0.5 is the curve itself
 * @param {Object} [cp1]  custom: the first handle, `{ x, y }` from 0 to 1
 * @param {Object} [cp2]  custom: the second handle, `{ x, y }` from 0 to 1
 * @param {(t: number) => number} [easing]  your own curve, in place of the named ones
 */
export default function CurveOverlay({
  width,
  height,
  curve = 'linear',
  blend = 0.5,
  cp1,
  cp2,
  easing,
}) {
  const id = useId()
  const isCustom = curve === 'custom'

  const cp1Px = isCustom ? { x: cp1.x * width, y: (1 - cp1.y) * height } : null
  const cp2Px = isCustom ? { x: cp2.x * width, y: (1 - cp2.y) * height } : null

  const pts = isCustom ? null : sampleCurve(width, height, curve, blend, cp1, cp2, easing)
  const polylinePoints = pts
    ? pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
    : null

  const cubicPath = isCustom
    ? `M0 ${height.toFixed(1)} C ${cp1Px.x.toFixed(1)} ${cp1Px.y.toFixed(1)}, ${cp2Px.x.toFixed(1)} ${cp2Px.y.toFixed(1)}, ${width.toFixed(1)} 0`
    : null

  return (
    <svg
      id={id}
      aria-hidden
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute left-0 top-0 overflow-visible pointer-events-none"
      style={{ zIndex: 3 }}
    >
      {isCustom ? (
        <>
          <path
            d={cubicPath}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.85"
          />
          <line x1="0" y1={height} x2={cp1Px.x} y2={cp1Px.y} stroke={STROKE} strokeWidth="1" opacity="0.45" />
          <line x1={width} y1="0" x2={cp2Px.x} y2={cp2Px.y} stroke={STROKE} strokeWidth="1" opacity="0.45" />
          <circle cx="0" cy={height} r="3" fill={STROKE} opacity="0.85" />
          <circle cx={width} cy="0" r="3" fill={STROKE} opacity="0.85" />
          <Handle cx={cp1Px.x} cy={cp1Px.y} role="curve-cp1" />
          <Handle cx={cp2Px.x} cy={cp2Px.y} role="curve-cp2" />
        </>
      ) : (
        <>
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={STROKE}
            strokeWidth="1.5"
            strokeDasharray="4 3"
            opacity="0.85"
          />
          <circle cx={pts[0].x} cy={pts[0].y} r="3" fill={STROKE} opacity="0.85" />
          <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r="3" fill={STROKE} opacity="0.85" />
        </>
      )}
    </svg>
  )
}
