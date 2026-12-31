import { createContext, useContext } from 'react'

/**
 * ConstructionForm and its kit: the construction marks, from kol-fxr's `src/construction/index.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.15). ONE CONSTRUCTION STYLE (fxr plan 73 1.1, 2026-11-29). The six marks of the Atlas
 * lockup sheet (Figma `❖ library--atlas`, node 1182:45214 "Lockup structure"), and nothing else: ConstructionForm,
 * ConstructionFrameLine (with `guide`, the guide), ConstructionAnchor, ConstructionDimension, ConstructionUnitBlock (fxr's Form,
 * FrameLine, Guide, Anchor, Dimension, UnitBlock). Every number is the sheet's. Each mark is SVG, drawn in the drawing's
 * own units, but its line widths, dashes, anchor, ticks and numbers are screen pixels whatever the zoom: the drawing says
 * how many screen pixels one of its units is through <ConstructionScale value={k}>. Colours are the roles in kol-theme's
 * `kol-construction.css` (--kol-construction-*), Light and Dark. Every element carries `data-mark` with its kind, so a
 * screen can count what it draws. Other props pass through to the mark's root.
 */

export const ConstructionScale = (globalThis[Symbol.for('@kolkrabbi/kol-component/ConstructionScale')] ??= createContext(1))
const useK = () => useContext(ConstructionScale) || 1

const LINE = 'var(--kol-construction-line)'
const GUIDE = 'var(--kol-construction-guide)'
const ACCENT = 'var(--kol-construction-accent)'
const GROUND = 'var(--kol-construction-ground)'
const FORM = 'var(--kol-construction-form)'
const NUMBER = { fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))', fontWeight: 400 }

const onLeft = (x1, y1, x2, y2, w, k) => {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1, o = w / 2 / k, nx = (y2 - y1) / len * o, ny = -(x2 - x1) / len * o
  return `M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}`
}
const seg = (d, x1, y1, x2, y2, w, k) => d ?? onLeft(x1, y1, x2, y2, w, k)

export default function ConstructionForm({ d, fillRule, ...rest }) {
  return <path data-mark="form" d={d} fill={FORM} fillRule={fillRule} stroke="none" {...rest} />
}

/** `guide` draws the dashed line in the guide colour. `label` names the line: words at its end (`x2`, `y2`), over it, in the
 *  line's colour, 11 high on the screen; with `d`, `at` ([x, y]) is where they end. `anchor="start"` sets them past the
 *  line's end instead, 8 on and level with it, as for a line that runs over one letter; `at` is then where they start. */
export function ConstructionFrameLine({ d, x1, y1, x2, y2, guide = false, label, at, anchor = 'end', ...rest }) {
  const k = useK()
  const color = guide ? GUIDE : LINE
  const past = anchor === 'start'
  const end = label ? at ?? (x2 != null ? (past ? [x2 + 8 / k, y2 + 3.5 / k] : [x2 - 12 / k, y2 - 6 / k]) : null) : null
  const line = <path data-mark={guide ? 'guide' : 'frame'} d={seg(d, x1, y1, x2, y2, 1, k)} fill="none" stroke={color} strokeWidth={1} strokeDasharray={guide ? '3 4' : undefined} vectorEffect="non-scaling-stroke" {...(end ? {} : rest)} />
  if (!end) return line
  return (
    <g {...rest}>
      {line}
      <text data-mark-label x={end[0]} y={end[1]} fill={color} fontSize={11 / k} textAnchor={past ? 'start' : 'end'} style={{ fontFamily: 'var(--kol-font-family-sans)', pointerEvents: 'none', userSelect: 'none' }}>{label}</text>
    </g>
  )
}

export function ConstructionAnchor({ x, y, corner = false, ...rest }) {
  const k = useK()
  if (corner) return <rect data-mark="anchor" x={x - 3 / k} y={y - 3 / k} width={6 / k} height={6 / k} fill={GROUND} stroke={GUIDE} strokeWidth={1} vectorEffect="non-scaling-stroke" {...rest} />
  return <circle data-mark="anchor" cx={x} cy={y} r={3 / k} fill={GROUND} stroke={GUIDE} strokeWidth={1} vectorEffect="non-scaling-stroke" {...rest} />
}

export function ConstructionDimension({ x1, y1, x2, y2, d, at, anchor = 'start', n, side = 1, ...rest }) {
  const k = useK()
  if (d != null || x1 == null) {
    return (
      <g data-mark="dimension" {...rest}>
        {d != null && <path d={d} fill="none" stroke={ACCENT} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />}
        {n != null && at && <text x={at[0]} y={at[1]} fill={ACCENT} fontSize={14 / k} style={NUMBER} textAnchor={anchor} xmlSpace="preserve">{n}</text>}
      </g>
    )
  }
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, t = 5 / k
  const px = -dy / len, py = dx / len, upright = Math.abs(dy) >= Math.abs(dx)
  const tick = (x, y) => onLeft(x + px * t, y + py * t, x - px * t, y - py * t, 1.5, k)
  const mx = (x1 + x2) / 2 + (upright ? side * 6 / k : 0), my = (y1 + y2) / 2 + (upright ? 0 : side * 6 / k)
  return (
    <g data-mark="dimension" {...rest}>
      <path d={onLeft(x1, y1, x2, y2, 1.5, k) + tick(x1, y1) + tick(x2, y2)} fill="none" stroke={ACCENT} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      {n != null && (
        <text x={mx} y={my} fill={ACCENT} fontSize={14 / k} style={NUMBER} dominantBaseline={upright ? 'central' : side > 0 ? 'hanging' : 'auto'}
          textAnchor={upright ? (side > 0 ? 'start' : 'end') : 'middle'}>{n}</text>
      )}
    </g>
  )
}

export function ConstructionUnitBlock({ x, y, w, h, n, gap = false, nAt, nAnchor = 'middle', ...rest }) {
  const k = useK(), i = 0.5 / k
  return (
    <g data-mark="unit" {...rest}>
      {gap
        ? <rect x={x} y={y} width={w} height={h} fill={ACCENT} fillOpacity={0.06} stroke="none" />
        : <rect x={x + i} y={y + i} width={w - 2 * i} height={h - 2 * i} fill={ACCENT} stroke={ACCENT} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.14} />}
      {n != null && (
        <text x={nAt ? nAt[0] : x + w / 2} y={nAt ? nAt[1] : gap ? y + h + 27 / k : y + h / 2} fill={ACCENT} fontSize={14 / k} style={NUMBER} dominantBaseline="central" textAnchor={nAt ? nAnchor : 'middle'}>{n}</text>
      )}
    </g>
  )
}
