import { useCallback, useEffect, useId, useRef } from 'react'

/* taxonomy-ok: the default composed control nests the same-file HueStrip and
 * SBSquare (KOL named exports the relative-import check can't see). */

const HANDLE_R = 7

const insetOf = (node) => {
  const v = parseFloat(getComputedStyle(node).getPropertyValue('--kol-spectrum-inset'))
  return Number.isFinite(v) ? v : HANDLE_R
}

const HUE_GRADIENT =
  'linear-gradient(to right, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))'

export function HueStrip({ hue, onChange, className = '' }) {
  const ref = useRef(null)
  const dragging = useRef(false)

  const update = useCallback((clientX) => {
    const node = ref.current
    if (!node) return
    const rect  = node.getBoundingClientRect()
    const inset = insetOf(node)
    const inner = rect.width - 2 * inset
    if (inner <= 0) return
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left - inset) / inner))
    onChange?.(ratio * 360)
  }, [onChange])

  const onDown = (e) => {
    dragging.current = true
    update(e.clientX)
    e.preventDefault()
  }

  useEffect(() => {
    const onMove = (e) => { if (dragging.current) update(e.clientX) }
    const onUp   = ()  => { dragging.current = false }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [update])

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(360, hue + 1)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(0, hue - 1)
    if (next === null) return
    e.preventDefault()
    onChange?.(next)
  }

  const pos = (hue / 360) * 100

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Hue"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(hue)}
      onPointerDown={onDown}
      onKeyDown={onKeyDown}
      className={`kol-spectrum-strip kol-hue-strip relative cursor-pointer touch-none ${className}`.trim()}
      style={{ background: HUE_GRADIENT, '--kol-spectrum-hue': `hsl(${hue} 100% 50%)` }}
    >
      <div className="kol-spectrum-inset absolute inset-y-0">
        <Handle left={`${pos}%`} top="50%" />
      </div>
    </div>
  )
}

const CHECKER = 'repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0 0 / 8px 8px'

function UnitStrip({ value: alpha, label, background, onChange, className = '' }) {
  const ref = useRef(null)
  const dragging = useRef(false)

  const update = useCallback((clientX) => {
    const node = ref.current
    if (!node) return
    const rect  = node.getBoundingClientRect()
    const inset = insetOf(node)
    const inner = rect.width - 2 * inset
    if (inner <= 0) return
    onChange?.(Math.max(0, Math.min(1, (clientX - rect.left - inset) / inner)))
  }, [onChange])

  useEffect(() => {
    const onMove = (e) => { if (dragging.current) update(e.clientX) }
    const onUp   = ()  => { dragging.current = false }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [update])

  const onKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(1, alpha + 0.01)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(0, alpha - 0.01)
    if (next === null) return
    e.preventDefault()
    onChange?.(next)
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(alpha * 100)}
      onPointerDown={(e) => { dragging.current = true; update(e.clientX); e.preventDefault() }}
      onKeyDown={onKeyDown}
      className={`kol-spectrum-strip relative cursor-pointer touch-none ${className}`.trim()}
      style={{ background }}
    >
      <div className="kol-spectrum-inset absolute inset-y-0">
        <Handle left={`${alpha * 100}%`} top="50%" />
      </div>
    </div>
  )
}

export function AlphaStrip({ alpha = 1, color = 'currentColor', onChange, className }) {
  return <UnitStrip value={alpha} label="Opacity" onChange={onChange} className={className} background={`linear-gradient(to right, transparent, ${color}), var(--kol-spectrum-checker, ${CHECKER})`} />
}

/** GreyStrip — Black to white, `value` 0 to 1: the grey at the right of a grey SBSquare. */
export function GreyStrip({ value = 1, onChange, className }) {
  return <UnitStrip value={value} label="Darkest grey" onChange={onChange} className={className} background="linear-gradient(to right, #000, #fff)" />
}

/** SBSquare — Saturation across and brightness up; with `lightness`, `val` is the lightness of HSL, white along the top; with `grey`, 0 to 100, white across to that grey and down to black. */
export function SBSquare({ hue = 0, sat = 100, val = 100, lightness = false, grey, onChange, className = '' }) {
  const ref = useRef(null)
  const dragging = useRef(false)

  const update = useCallback((clientX, clientY) => {
    const node = ref.current
    if (!node) return
    const rect   = node.getBoundingClientRect()
    const inset  = insetOf(node)
    const innerW = rect.width  - 2 * inset
    const innerH = rect.height - 2 * inset
    if (innerW <= 0 || innerH <= 0) return
    const sx = Math.max(0, Math.min(1, (clientX - rect.left - inset) / innerW))
    const sy = Math.max(0, Math.min(1, (clientY - rect.top  - inset) / innerH))
    onChange?.(sx * 100, (1 - sy) * 100)
  }, [onChange])

  const onDown = (e) => {
    dragging.current = true
    update(e.clientX, e.clientY)
    e.preventDefault()
  }

  useEffect(() => {
    const onMove = (e) => { if (dragging.current) update(e.clientX, e.clientY) }
    const onUp   = ()  => { dragging.current = false }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [update])

  const onKeyDown = (e) => {
    const clamp = (v) => Math.max(0, Math.min(100, v))
    if (!onChange) return
    if (e.key === 'ArrowRight')     onChange(clamp(sat + 1), val)
    else if (e.key === 'ArrowLeft') onChange(clamp(sat - 1), val)
    else if (e.key === 'ArrowUp')   onChange(sat, clamp(val + 1))
    else if (e.key === 'ArrowDown') onChange(sat, clamp(val - 1))
    else return
    e.preventDefault()
  }

  const up = lightness ? 'lightness' : 'brightness'
  const isGrey = grey != null
  const sb = isGrey ? `linear-gradient(to bottom, transparent 0%, #000 100%), linear-gradient(to right, #fff 0%, hsl(0,0%,${grey}%) 100%)` : lightness
    ? `linear-gradient(to bottom, #fff 0%, rgb(255 255 255 / 0) 50%, rgb(0 0 0 / 0) 50%, #000 100%), linear-gradient(to right, hsl(0,0%,50%) 0%, hsl(${hue},100%,50%) 100%)`
    : `linear-gradient(to bottom, transparent 0%, #000 100%), linear-gradient(to right, #fff 0%, hsl(${hue},100%,50%) 100%)`
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={isGrey ? 'Grey' : `Saturation and ${up}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sat)}
      aria-valuetext={isGrey ? `Across ${Math.round(sat)}%, up ${Math.round(val)}%` : `Saturation ${Math.round(sat)}%, ${up} ${Math.round(val)}%`}
      onPointerDown={onDown}
      onKeyDown={onKeyDown}
      className={`kol-spectrum-sb relative cursor-crosshair touch-none w-full h-full ${className}`.trim()}
      style={{ background: sb }}
    >
      <div className="kol-spectrum-inset absolute">
        <Handle left={`${sat}%`} top={`${100 - val}%`} />
      </div>
    </div>
  )
}

const RING_OUTER = 48
const RING_INNER = 40
const TRI_R      = RING_INNER

function vertexAt(angleRad) {
  return [50 + TRI_R * Math.cos(angleRad), 50 + TRI_R * Math.sin(angleRad)]
}

/**
 * WheelTriangle — A hue wheel with a value triangle. HSV color wheel: conic hue ring with an inscribed,
 * rotating HSV triangle for saturation/value. Ring press snaps hue to the
 * cursor angle and drags; triangle press grabs the SV handle with a
 * cursor↔handle offset so fine tuning never teleports it. Focus + arrow
 * keys nudge: Left/Right = hue ±1° (wrapping), Up/Down = value ±1
 * (role="slider"; saturation is pointer-only).
 *
 * @param {number}   hue         controlled hue, 0–360 — ring handle angle + triangle rotation
 * @param {number}   sat         controlled saturation, 0–100
 * @param {number}   val         controlled value/brightness, 0–100
 * @param {Function} onChangeHue (hue: number) => void — ring drag / hue arrow keys
 * @param {Function} onChangeSV  (sat: number, val: number) => void — triangle drag / value arrow keys
 * The handles' halo and ring and the wrapper's focus ring are the theme's (`--kol-wheel-*`, kol-theme Spectrum controls):
 * kolbox's ring in the ink over a hairline of the ground and a round accent focus ring 2 out. `variant` is accepted and
 * does nothing (W2 run 4).
 * @param {string} [className] extra classes on the wrapper
 */
export function WheelTriangle({ hue, sat, val, onChangeHue, onChangeSV, className = '' }) {
  const svgRef   = useRef(null)
  const dragMode = useRef(null)

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ringClipId  = `kol-wheel-ring-clip-${uid}`
  const whiteFadeId = `kol-wheel-white-fade-${uid}`
  const blackFadeId = `kol-wheel-black-fade-${uid}`

  const toView = useCallback((clientX, clientY) => {
    const node = svgRef.current
    if (!node) return [50, 50]
    const rect = node.getBoundingClientRect()
    return [
      ((clientX - rect.left) / rect.width)  * 100,
      ((clientY - rect.top)  / rect.height) * 100,
    ]
  }, [])

  const hueAngle    = hue * Math.PI / 180
  const angleHue    = hueAngle
  const angleWhite  = hueAngle - (2 * Math.PI / 3)
  const angleBlack  = hueAngle + (2 * Math.PI / 3)
  const Vh = vertexAt(angleHue)
  const Vw = vertexAt(angleWhite)
  const Vb = vertexAt(angleBlack)

  const baryFor = (px, py) => {
    const [x1, y1] = Vh
    const [x2, y2] = Vw
    const [x3, y3] = Vb
    const denom = (y2 - y3) * (x1 - x3) + (x3 - x2) * (y1 - y3)
    if (Math.abs(denom) < 1e-9) return [1, 0, 0]
    const a = ((y2 - y3) * (px - x3) + (x3 - x2) * (py - y3)) / denom
    const b = ((y3 - y1) * (px - x3) + (x1 - x3) * (py - y3)) / denom
    const c = 1 - a - b
    return [a, b, c]
  }

  const clampToTriangle = (px, py) => {
    let [a, b, c] = baryFor(px, py)
    a = Math.max(0, a); b = Math.max(0, b); c = Math.max(0, c)
    const sum = a + b + c
    if (sum === 0) return [Vh[0], Vh[1], 1, 0, 0]
    a /= sum; b /= sum; c /= sum
    const x = a * Vh[0] + b * Vw[0] + c * Vb[0]
    const y = a * Vh[1] + b * Vw[1] + c * Vb[1]
    return [x, y, a, b, c]
  }

  const aH = (sat / 100) * (val / 100)
  const bH = (1 - sat / 100) * (val / 100)
  const cH = 1 - val / 100
  const handleX = aH * Vh[0] + bH * Vw[0] + cH * Vb[0]
  const handleY = aH * Vh[1] + bH * Vw[1] + cH * Vb[1]

  const ringR  = (RING_OUTER + RING_INNER) / 2
  const ringHx = 50 + ringR * Math.cos(hueAngle)
  const ringHy = 50 + ringR * Math.sin(hueAngle)

  const onSvgDown = (e) => {
    const [vx, vy] = toView(e.clientX, e.clientY)
    const dist = Math.hypot(vx - 50, vy - 50)
    if (dist > RING_INNER) {
      const cursorAngle = (Math.atan2(vy - 50, vx - 50) * 180 / Math.PI + 360) % 360
      onChangeHue(cursorAngle)
      dragMode.current = { type: 'ring' }
    } else {
      dragMode.current = {
        type: 'tri',
        offsetX: handleX - vx,
        offsetY: handleY - vy,
      }
    }
    e.preventDefault()
  }

  useEffect(() => {
    const onMove = (e) => {
      const d = dragMode.current
      if (!d) return
      const [vx, vy] = toView(e.clientX, e.clientY)
      if (d.type === 'ring') {
        const cursorAngle = (Math.atan2(vy - 50, vx - 50) * 180 / Math.PI + 360) % 360
        onChangeHue(cursorAngle)
      } else {
        const tx = vx + d.offsetX
        const ty = vy + d.offsetY
        const [, , a, b] = clampToTriangle(tx, ty)
        const value = a + b
        const s     = (a + b) > 0 ? (a / (a + b)) : 0
        onChangeSV(s * 100, value * 100)
      }
    }
    const onUp = () => { dragMode.current = null }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [toView, onChangeHue, onChangeSV, Vh, Vw, Vb])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight')     onChangeHue((hue + 1) % 360)
    else if (e.key === 'ArrowLeft') onChangeHue((hue - 1 + 360) % 360)
    else if (e.key === 'ArrowUp')   onChangeSV(sat, Math.min(100, val + 1))
    else if (e.key === 'ArrowDown') onChangeSV(sat, Math.max(0, val - 1))
    else return
    e.preventDefault()
  }

  const midHB = [(Vh[0] + Vb[0]) / 2, (Vh[1] + Vb[1]) / 2]
  const midHW = [(Vh[0] + Vw[0]) / 2, (Vh[1] + Vw[1]) / 2]

  const trianglePoints = `${Vh[0]},${Vh[1]} ${Vw[0]},${Vw[1]} ${Vb[0]},${Vb[1]}`

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Hue wheel"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(hue)}
      aria-valuetext={`Hue ${Math.round(hue)} degrees, saturation ${Math.round(sat)}%, brightness ${Math.round(val)}%`}
      onKeyDown={onKeyDown}
      className={`kol-wheel-triangle aspect-square max-h-full max-w-full ${className}`.trim()}
    >
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      onPointerDown={onSvgDown}
      preserveAspectRatio="xMidYMid meet"
      className="block cursor-crosshair select-none touch-none w-full h-full"
    >
      <defs>
        <clipPath id={ringClipId} clipPathUnits="userSpaceOnUse">
          <path
            d={`M 50 ${50 - RING_OUTER} a ${RING_OUTER} ${RING_OUTER} 0 1 0 0.001 0 Z
                M 50 ${50 - RING_INNER} a ${RING_INNER} ${RING_INNER} 0 1 1 -0.001 0 Z`}
            fillRule="evenodd"
          />
        </clipPath>
        <linearGradient id={whiteFadeId} gradientUnits="userSpaceOnUse"
          x1={midHB[0]} y1={midHB[1]} x2={Vw[0]} y2={Vw[1]}>
          <stop offset="0"  stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1"  stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={blackFadeId} gradientUnits="userSpaceOnUse"
          x1={midHW[0]} y1={midHW[1]} x2={Vb[0]} y2={Vb[1]}>
          <stop offset="0"  stopColor="#000000" stopOpacity="0" />
          <stop offset="1"  stopColor="#000000" stopOpacity="1" />
        </linearGradient>
      </defs>

      <foreignObject x="0" y="0" width="100" height="100" clipPath={`url(#${ringClipId})`}>
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            width: '100%', height: '100%',
            background: `conic-gradient(from 90deg,
              hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%),
              hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%),
              hsl(360,100%,50%))`,
          }}
        />
      </foreignObject>

      <polygon points={trianglePoints} fill={`hsl(${hue}, 100%, 50%)`} />
      <polygon points={trianglePoints} fill={`url(#${whiteFadeId})`} />
      <polygon points={trianglePoints} fill={`url(#${blackFadeId})`} />

      <SvgHandle cx={ringHx}  cy={ringHy}  r={3.2} />
      <SvgHandle cx={handleX} cy={handleY} r={2.0} />
    </svg>
    </div>
  )
}

function Handle({ left, top }) {
  return <span className="kol-spectrum-handle absolute pointer-events-none rounded-full" style={{ left, top }} />
}

function SvgHandle({ cx, cy, r = 2.4 }) {
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={r + 0.5} fill="none" className="kol-wheel-triangle-halo" strokeOpacity="0.7" strokeWidth="0.5" />
      <circle cx={cx} cy={cy} r={r}       fill="none" className="kol-wheel-triangle-ring" strokeWidth="1.4" />
    </g>
  )
}

/**
 * SpectrumControls — A hue strip over a saturation square. The composed classic square picker: HueStrip stacked
 * over a fill-height SBSquare, per the source color panel's Hue mode layout
 * (SBSquare wrapped in `rounded-[var(--kol-radius-2)] overflow-hidden`, see its comment).
 * Fills its container — the consumer owns the outer size. For the ring
 * picker, use WheelTriangle directly; the primitives are also exported for
 * custom layouts.
 *
 * Controlled on a single HSV object; hex/RGB conversion stays at the call
 * site (pairs with ColorSwatch + a hex Input there).
 *
 * @param {Object}   value    { hue: 0–360, sat: 0–100, val: 0–100 }
 * @param {Function} onChange (next: { hue, sat, val }) => void
 */
export default function SpectrumControls({ value, onChange }) {
  const { hue, sat, val } = value
  return (
    <div className="flex flex-col gap-3 w-full h-full min-h-0">
      <HueStrip hue={hue} onChange={(h) => onChange({ hue: h, sat, val })} />
      <div className="flex-1 min-h-0 rounded-[var(--kol-radius-2)] overflow-hidden">
        <SBSquare hue={hue} sat={sat} val={val} onChange={(s, v) => onChange({ hue, sat: s, val: v })} />
      </div>
    </div>
  )
}
