import { memo, useId } from 'react'
import { FAINT, INK, Lights } from '@kolkrabbi/kol-component/utilities/Lights'
import { DARK_MARK, KNOB_PX, TONES } from './KnobShape.jsx'
import { STEP_L } from './KnobScale.jsx'

/** ControlKnob's `wheel`, from `/demo/button`, line for line. */

/** The plate the wheel comes out of, and the wheel itself. */
export const WHEEL_H = { xs: 12, sm: 15, md: 18, lg: 28 }
export const WHEEL_IN = { xs: [3, 7], sm: [4, 8], md: [5, 10], lg: [7, 15] }
/** Degrees from one rib to the next. */
const WHEEL_RIB = { xs: 10, sm: 9, md: 7.5, lg: 5 }
/** A shallow recess: dark along its upper edge, light along its lower one. */
function Plate({ x, y, width, height, rx = 2 }) {
  const id = useId()
  return (
    <>
      <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#000" stopOpacity="0.5" /><stop offset="0.45" stopColor="#000" stopOpacity="0.15" /><stop offset="0.55" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#fff" stopOpacity="0.16" /></linearGradient></defs>
      <rect x={x} y={y} width={width} height={height} rx={rx} fill="#000" fillOpacity="0.14" />
      <rect x={x + 0.25} y={y + 0.25} width={width - 0.5} height={height - 0.5} rx={rx} fill="none" stroke={`url(#${id})`} strokeWidth="0.5" />
    </>
  )
}

/** What does not move when the wheel turns: the plate and the shadows. Kept apart so they are not drawn again on every step. */
const WheelBase = memo(function WheelBase({ size, plate, shift }) {
  const id = useId()
  const wide = KNOB_PX[size] * 2
  const high = WHEEL_H[size]
  const [pad, tall] = WHEEL_IN[size]
  const half = wide / 2 - pad
  const top = (high - tall) / 2
  const bottom = top + tall
  const bulge = tall * 0.12
  const below = (depth) => `Q 0 ${bottom - bulge + depth * 2} ${-half} ${bottom - bulge}`
  return (
    <svg width={wide} height={plate} viewBox={`${-wide / 2} 0 ${wide} ${plate}`} className="absolute top-0 left-0 block overflow-visible">
      <defs>
        <filter id={`${id}far`} x="-20%" y="-60%" width="140%" height="260%"><feGaussianBlur stdDeviation={tall * 0.22} /></filter>
        <filter id={`${id}near`} x="-10%" y="-40%" width="120%" height="200%"><feGaussianBlur stdDeviation={tall * 0.07} /></filter>
      </defs>
      <Plate x={-wide / 2} y={0} width={wide} height={plate} />
      <g transform={`translate(0 ${shift})`}>
        <path d={`M ${-half} ${top + tall / 2} H ${half} V ${bottom - bulge} ${below(tall * 0.75)} Z`} fill="#000" fillOpacity="0.75" filter={`url(#${id}far)`} />
        <path d={`M ${-half - 0.5} ${top - 0.5} H ${half + 0.5} V ${bottom} ${below(bulge + tall * 0.12)} Z`} fill="#000" fillOpacity="0.9" filter={`url(#${id}near)`} />
      </g>
    </svg>
  )
})
/** The marks of a wheel: lights, dots, or lines with numbers, in a row under it, on both sides, or inside its plate. Lights go above the wheel. */
function WheelMarks({ size, width: wide, scale, flip, share, color }) {
  const count = scale === 'numbers' ? 26 : scale === 'led' && size !== 'xs' ? 21 : 11
  const row = STEP_L[size]
  const inset = scale === 'led' ? 1 : scale === 'numbers' ? 0.5 : 2
  const x = (i) => -wide / 2 + inset + (i / (count - 1)) * (wide - inset * 2)
  const y = flip ? -1 : 1
  const on = (i) => i / (count - 1) <= share + 0.001
  const all = Array.from({ length: count }, (_, i) => i)
  if (scale === 'led') return <Lights at={share} color={color} width={size === 'lg' ? 2 : 1.5} reach={wide} lights={all.map((i) => [i / (count - 1), on(i), { x1: x(i), x2: x(i), y2: y * row }])} />
  if (scale === 'ticks') return <Lights at={share} color={color ?? INK} off={FAINT} width={1.5} dot={size === 'lg' ? 1.5 : 1} reach={wide} lights={all.map((i) => [i / (count - 1), on(i), { cx: x(i), cy: y * 1.5 }])} />
  const near = Math.round(share * 5) * 5
  return all.map((i) => <g key={i}><line x1={x(i)} x2={x(i)} y2={y * row} stroke={FAINT} strokeWidth={i % 5 ? 0.5 : 1} />{i % (size === 'xs' ? 25 : 5) === 0 && <text x={x(i)} y={y * (row + 7)} textAnchor="middle" dominantBaseline="central" fontSize="8" fill={i === near ? INK : 'var(--kol-fg-48)'}>{(i / 5) * 2}</text>}</g>)
}
/** The wheel with its plate, and its marks if it has any. */
export function WheelWith({ size, scale, side = 'one', value, max, tone, endless, color }) {
  const wide = KNOB_PX[size] * 2
  const high = WHEEL_H[size]
  const inside = scale && side === 'inside'
  const row = STEP_L[size]
  const [inset, tall] = WHEEL_IN[size]
  const gap = { xs: 6, sm: 8, md: 10, lg: 12 }[size]
  const shift = inside ? row + { xs: 4, sm: 5, md: 6, lg: 8 }[size] : 0
  const plate = high + shift
  const deep = gap + (scale === 'numbers' ? row + 10 : scale === 'led' ? row : 3)
  const above = scale && (side === 'both' || (scale === 'led' && !inside))
  const below = scale && !inside && (side === 'both' || scale !== 'led')
  const marks = (flip, y) => <svg width={wide} height="1" viewBox={`${-wide / 2} 0 ${wide} 1`} className="absolute left-0 block overflow-visible" style={{ top: y }}><WheelMarks size={size} width={scale === 'numbers' ? wide : wide - inset * 2} scale={scale} flip={flip} share={value / max} color={color} /></svg>
  return (
    <div style={{ width: wide, paddingTop: above ? deep : 0, paddingBottom: below ? deep : 0 }}>
      <div className="relative" style={{ height: plate, paddingTop: shift }}>
        {tone !== 'outline' && <WheelBase size={size} plate={plate} shift={shift} />}
        <div className="relative"><KnobWheel size={size} value={value} max={max} tone={tone} endless={endless} plate={plate} shift={shift} color={color} /></div>
        {inside && marks(false, (high - tall) / 2)}
        {below && marks(false, plate + gap)}
        {above && marks(true, -gap)}
      </div>
    </div>
  )
}

/** A ribbed wheel seen from its edge, coming out of a shallow plate. Each rib is brighter the closer it is to the middle, and the wheel's shadow falls below it. */
function KnobWheel({ size, value, max, tone, endless, plate, shift = 0, color }) {
  const id = useId()
  const light = tone === 'light'
  const wide = KNOB_PX[size] * 2
  const high = WHEEL_H[size]
  const [pad, tall] = WHEEL_IN[size]
  const half = wide / 2 - pad
  const top = (high - tall) / 2
  const bottom = top + tall
  const bulge = tall * 0.12
  const below = (depth) => `Q 0 ${bottom - bulge + depth * 2} ${-half} ${bottom - bulge}`
  const step = WHEEL_RIB[size]
  const turn = endless ? ((value + 180) % 360) - 180 : (value / max - 0.5) * 150
  const x = (a) => half * Math.sin((Math.max(-90, Math.min(90, a)) * Math.PI) / 180)
  const facing = (a) => Math.max(0, Math.cos((a * Math.PI) / 180))
  const grey = (a, part) => { const [dark, bright] = light ? [60, 240] : [5, 190]; const n = Math.round(dark + (bright - dark) * part * facing(a) ** 2.6); return `rgb(${n} ${n} ${n})` }
  const ribs = Array.from({ length: 360 / step }, (_, i) => [i, ((((i * step + turn) % 360) + 540) % 360) - 180]).filter(([, a]) => Math.abs(a) < 90)
  const mark = { xs: 1.5, sm: 1.5, md: 2, lg: 3 }[size] * (light ? DARK_MARK : 1) * Math.max(0.3, facing(turn))
  if (tone === 'outline') {
    const w = 0.5
    return (
      <svg width={wide} height={high} viewBox={`${-wide / 2} 0 ${wide} ${high}`} fill="none" stroke="currentColor" strokeWidth={w} strokeLinejoin="round" className="block overflow-visible">
        <rect x={-wide / 2 + w / 2} y={w / 2 - shift} width={wide - w} height={plate - w} rx="2" />
        <path d={`M ${-half} ${top} H ${half} V ${bottom - bulge} ${below(bulge)} Z`} />
        {ribs.filter(([, a]) => Math.abs(a) < 72 && Math.abs(a - turn) > step / 2).map(([i, a]) => <line key={i} x1={x(a)} x2={x(a)} y1={top} y2={bottom - bulge + bulge * facing(a) ** 2} strokeWidth={w} />)}
        {Math.abs(turn) < 88 && <line x1={x(turn)} x2={x(turn)} y1={top} y2={bottom} strokeWidth={mark * 1.2} />}
      </svg>
    )
  }
  return (
    <svg width={wide} height={high} viewBox={`${-wide / 2} 0 ${wide} ${high}`} className="block overflow-visible">
      <defs>
        <clipPath id={`${id}wheel`}><path d={`M ${-half} ${top} H ${half} V ${bottom - bulge} ${below(bulge)} Z`} /></clipPath>
        <linearGradient id={`${id}round`} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff" stopOpacity="0.25" /><stop offset="0.12" stopColor="#fff" stopOpacity="0" /><stop offset="0.7" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={light ? 0.25 : 0.45} /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}wheel)`}>
        <rect x={-half} y={top} width={half * 2} height={tall + bulge} fill={grey(90, 1)} />
        {ribs.map(([i, a]) => [[-0.5, -0.12, 1], [-0.12, 0.14, 0.5], [0.14, 0.5, 0.13]].map(([from, to, part]) => <rect key={`${i} ${from}`} x={x(a + step * from)} y={top} width={x(a + step * to) - x(a + step * from) + 0.05} height={tall + bulge} fill={grey(a, part)} />))}
        {Math.abs(turn) < 88 && <><rect x={x(turn) - mark} y={top} width={mark * 2} height={tall + bulge} fill={grey(90, 1)} /><line x1={x(turn)} x2={x(turn)} y1={top} y2={bottom + bulge} stroke={color ?? TONES[tone].mark} strokeWidth={mark} /></>}
        <rect x={-half} y={top} width={half * 2} height={tall + bulge} fill={`url(#${id}round)`} />
      </g>
    </svg>
  )
}
