import { useId } from 'react'

/**
 * Lights — the shared drawing of ControlSliderGroup and kol-hardware's ControlKnob: a row or a ring of lights,
 * and the press, key and number helpers both drag with. Not exported from the index; kol-hardware reaches it
 * at `@kolkrabbi/kol-component/utilities/Lights`.
 */

export const INK = 'var(--kol-surface-on-primary)'
export const BODY = 'var(--kol-ui-field-strong)'
export const FAINT = 'var(--kol-fg-32)'
export const LIT = 'var(--kol-accent-primary)'
/** The ground a handle's ring is cut out of. */
export const GROUND = 'var(--kol-surface-primary)'
export const STROKE = { xs: 2, sm: 2, md: 3, lg: 4 }

export const polar = (angle, r) => [r * Math.sin((angle * Math.PI) / 180), -r * Math.cos((angle * Math.PI) / 180)]
export const spread = (n, sweep) => Array.from({ length: n }, (_, i) => -sweep / 2 + (i / (n - 1)) * sweep)
export const arcPath = (from, to, r) => `M ${polar(from, r).join(' ')} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${polar(to, r).join(' ')}`
export const within = (v, low, high) => Math.max(low, Math.min(high, Math.round(v)))

/** Drags a control only while the button is held. `move(dx, dy)` counts from the press. */
export const hold = (e, move) => {
  if (e.button !== 0) return
  e.preventDefault()
  e.stopPropagation()
  const el = e.currentTarget
  const { clientX, clientY } = e
  const box = el.closest('[tabindex]')
  if (box) {
    box.style.outline = 'none'
    box.addEventListener('blur', () => { box.style.outline = '' }, { once: true })
    box.focus()
  }
  el.setPointerCapture(e.pointerId)
  const stop = () => { el.onpointermove = null }
  el.onpointermove = (ev) => (ev.buttons & 1 ? move(ev.clientX - clientX, ev.clientY - clientY, ev) : stop())
  el.onpointerup = el.onpointercancel = el.onlostpointercapture = stop
}
const STEP_KEYS = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }
export const byKey = (change) => (e) => { const by = STEP_KEYS[e.key]; if (by) { e.preventDefault(); e.stopPropagation(); change(by) } }

/** A row or a ring of lights. The ones that are on are brightest where the control stands (`at`, 0 to 1, or one for each handle), with a small glow, and dimmer away from it. A light is `[place, on, line]`, or a dot with `dot` as its radius. */
export const NEAR = 0.126
export const FAR = 0.407
export function Lights({ lights, at, color = LIT, off = BODY, width, dot, glow = 1.6, blur = width * 0.9, reach }) {
  const id = useId()
  const near = (v, far) => Math.max(0, 1 - Math.min(...[at].flat().map((spot) => Math.abs(v - spot))) / far)
  const draw = (v, { wide = width, ...line }, paint, opacity, grow = 1) => (dot ? <circle key={v} {...line} r={dot * grow} fill={paint} fillOpacity={opacity} /> : <line key={v} {...line} stroke={paint} strokeOpacity={opacity} strokeWidth={wide * grow} />)
  return (
    <>
      <defs><filter id={id} filterUnits="userSpaceOnUse" x={-reach} y={-reach} width={reach * 3} height={reach * 3}><feGaussianBlur stdDeviation={blur} /></filter></defs>
      <g filter={`url(#${id})`}>{lights.filter(([v, on]) => on && near(v, NEAR)).map(([v, , line]) => draw(v, line, color, near(v, NEAR) * 0.9, glow))}</g>
      {lights.map(([v, on, line]) => draw(v, line, on ? `color-mix(in oklab, ${color} ${100 - 45 * near(v, NEAR)}%, white)` : off, on ? 0.4 + 0.6 * near(v, FAR) : undefined))}
    </>
  )
}

/** Warns once per message, in development only. */
const said = new Set()
export const warnOnce = (message) => {
  if (!import.meta.env?.DEV || said.has(message)) return
  said.add(message)
  console.warn(message)
}
