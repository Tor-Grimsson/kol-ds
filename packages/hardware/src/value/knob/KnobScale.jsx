import { useId } from 'react'
import { BODY, FAINT, GROUND, INK, LIT, Lights, NEAR, FAR, STROKE, arcPath, byKey, hold, polar, spread, within } from '@kolkrabbi/kol-component/utilities/Lights'

/** What sits outside a ControlKnob: its ticks, numbers, ring of lights and range points, from `/demo/button`, line for line. */

/** Clear space between the knob and what is around it. */
export const KNOB_GAP = { xs: 5, sm: 6, md: 7, lg: 10 }
export const TICK_GAP = { xs: 7, sm: 9, md: 11, lg: 14 }
/** How far the line the knob points at grows, as a share of the radius. */
export const FLARE = 0.2
/** The ticks each knob has around it, as shares of its radius, so they grow with it: where they start, and where the short and the long ones end. Every `every`th is long. `circle` is a thin line around it all. */
export const TICKS = {
  flat: { from: 1.25, short: 1.75, long: 1.875, count: 41, every: 4, led: true },
  cap: { from: 1.18, short: 1.25, long: 1.31, count: 21, every: 2 },
  scalloped: { from: 1.1, short: 1.22, long: 1.275, count: 51, every: 5, circle: 2.05 },
  bar: { from: 1.64, short: 1.745, long: 1.835, count: 41, every: 4, led: true, thick: true },
  chickenhead: { from: 1.64, short: 1.745, long: 1.835, count: 41, every: 4, led: true, thick: true },
}
export const RING_W = { xs: 2, sm: 2, md: 3, lg: 4 }
export const STEP_L = { xs: 3, sm: 4, md: 4, lg: 6 }
/** The size a ring is drawn for. Wider than the knob on the ones whose head reaches past the base, so it starts where their ticks do. */
export const clearOf = (variant, px, size) => (TICKS[variant].from > 1.5 ? px * TICKS[variant].from - KNOB_GAP[size] * 2 : px)
/** The same light as one line, from `from` to `to` (0 to 1). Arcs lie on top of each other, shorter and shorter towards `at`, so it fades without steps. */
function LightArc({ from, to, at, sweep, r, color = LIT, width, reach }) {
  const id = useId()
  const stack = (paint, start, end, far, count) => Array.from({ length: count }, (_, i) => {
    const share = (n) => start + ((end - start) * n) / count
    const away = far * (1 - i / count)
    const [a, b] = [Math.max(from, at - away), Math.min(to, at + away)]
    if (b <= a) return null
    return <path key={i} d={arcPath(-sweep / 2 + a * sweep, -sweep / 2 + b * sweep, r)} stroke={paint} strokeOpacity={1 - (1 - share(i + 1)) / (1 - share(i))} />
  })
  return (
    <g fill="none" strokeWidth={width}>
      <defs><filter id={id} filterUnits="userSpaceOnUse" x={-reach} y={-reach} width={reach * 2} height={reach * 2}><feGaussianBlur stdDeviation={width * 1.5} /></filter></defs>
      <g filter={`url(#${id})`} strokeWidth={width * 2}>{stack(color, 0, 0.9, NEAR, 8)}</g>
      <path d={arcPath(-sweep / 2 + from * sweep, -sweep / 2 + to * sweep, r)} stroke={color} strokeOpacity="0.4" />
      {stack(color, 0.4, 1, FAR, 30)}
      {stack('white', 0, 0.45, NEAR, 16)}
    </g>
  )
}
/** The ring around a knob, in steps or as one line, lit from `from` to `to` (0 to 1). */
export function KnobRing({ px, ring, endless, size, sweep, from = 0, to, color, at }) {
  const r = px / 2 + KNOB_GAP[size]
  if (endless) return <circle r={r + STEP_L[size] / 2} fill="none" stroke={BODY} strokeWidth={RING_W[size]} />
  if (ring === 'solid') {
    const line = { fill: 'none', strokeWidth: RING_W[size], strokeLinecap: 'round' }
    const mid = r + STEP_L[size] / 2
    return <><path d={arcPath(-sweep / 2, sweep / 2, mid)} {...line} stroke={BODY} />{to > from && <path d={arcPath(-sweep / 2 + from * sweep, -sweep / 2 + to * sweep, mid)} {...line} stroke={color ?? INK} />}</>
  }
  return <Lights at={at} color={color} width={size === 'lg' ? 2.5 : size === 'md' ? 2 : 1.5} reach={px * 2}
    lights={spread(21, sweep).map((a, i) => [i / 20, i / 20 >= from - 0.001 && i / 20 <= to + 0.001, { y1: -r, y2: -r - STEP_L[size], transform: `rotate(${a})` }])} />
}
/** What sits outside the knob. */
export function KnobScale({ px: knob, variant, scale, marks, ends, ring, endless, size, sweep, share, words, color, at }) {
  const px = scale !== 'ticks' && !words ? clearOf(variant, knob, size) : knob
  const lg = size === 'lg'
  if (scale === 'ticks') {
    const r = px / 2 + TICK_GAP[size]
    if (marks === 'dots') return spread(11, sweep).map((a) => { const [x, y] = polar(a, r); return <circle key={a} cx={x} cy={y} r={{ xs: 1, sm: 1.25, md: 1.5, lg: 2 }[size]} fill={FAINT} /> })
    if (marks === 'even') return spread(21, sweep).map((a) => <line key={a} y1={-r} y2={-r - STEP_L[size]} transform={`rotate(${a})`} stroke={FAINT} strokeWidth={lg ? 2 : 1.5} />)
    const { from, short, long, count, every, circle, led, thick: same } = TICKS[variant]
    const few = every === 2
    const flare = (i) => { const away = Math.abs(i / (count - 1) - share) / 0.13; return away >= 1 || (same && i % (count - 1) === 0) ? 0 : FLARE * Math.cos((away * Math.PI) / 2) ** 2 }
    const R = px / 2
    const thick = size === 'xs' ? 0.75 : 1
    return (
      <>
        {circle && <circle r={R * circle} fill="none" stroke="var(--kol-fg-16)" strokeWidth="0.5" />}
        {led ? <Lights at={share} color={color} off={FAINT} width={thick} glow={2.5} blur={1.5} reach={px * 2} lights={spread(count, sweep).map((a, i) => [i / (count - 1), i % every === 0 && i / (count - 1) <= share + 0.001, { y1: -R * from, y2: -R * ((i % every ? short : long) + flare(i)), transform: `rotate(${a})`, wide: i % every === 0 ? thick * 2 : same ? thick : 0.5, strokeLinecap: same ? 'round' : undefined }])} />
          : spread(count, sweep).map((a, i) => <line key={a} y1={-R * from} y2={-R * (i % every ? short : long)} transform={`rotate(${a})`} stroke={few ? 'var(--kol-fg-64)' : FAINT} strokeWidth={few || i % every === 0 ? thick : 0.5} strokeLinecap={few ? 'round' : undefined} />)}
        {ends && [['MIN', -1], ['MAX', 1]].map(([word, side]) => { const [x, y] = polar((side * sweep) / 2, R * long + (lg ? 10 : 8)); return <text key={word} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="8" fill="var(--kol-fg-64)">{word}</text> })}
      </>
    )
  }
  if (scale === 'numbers') {
    const shown = words ?? [0, 2, 4, 6, 8, 10]
    const near = Math.round(share * (shown.length - 1))
    const far = px / 2 + KNOB_GAP[size] + 5
    return (
      <>
        {spread(shown.length, sweep).map((a, i) => { const [x, y] = polar(a, far); return <text key={a} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={lg ? 10 : size === 'md' ? 9 : 8} fill={i === near ? INK : 'var(--kol-fg-48)'}>{shown[i]}</text> })}
        {!words && spread(11, sweep).filter((_, i) => i % 2).map((a) => <line key={a} y1={-far + 2} y2={-far - 2} transform={`rotate(${a})`} stroke={FAINT} strokeLinecap="round" />)}
      </>
    )
  }
  return scale === 'led' ? <KnobRing px={px} ring={ring} endless={endless} size={size} sweep={sweep} to={share} color={color} at={at} /> : null
}

/** Two points on the ring. The part between them drags both. Turning the knob is finer between them. */
export function KnobPoints({ px: knob, variant, color, size, ring, circle, sweep, range: [low, high], onRange, disabled, at }) {
  const px = clearOf(variant, knob, size)
  const r = circle ? (knob / 2) * circle : px / 2 + KNOB_GAP[size] + STEP_L[size] / 2
  const angle = (v) => -sweep / 2 + (v / 100) * sweep
  const set = (i, v) => onRange(i ? [low, within(v, low + 5, 100)] : [within(v, 0, high - 5), high])
  const around = (e, move) => {
    const box = e.currentTarget.ownerSVGElement.getBoundingClientRect()
    const toward = (ev) => (Math.atan2(ev.clientX - box.x - box.width / 2, box.y + box.height / 2 - ev.clientY) * 180) / Math.PI
    let last = toward(e)
    let turned = 0
    hold(e, (dx, dy, ev) => {
      const now = toward(ev)
      turned += ((now - last + 540) % 360) - 180
      last = now
      move((turned / sweep) * 100)
    })
  }
  const both = (by) => { const d = Math.max(-low, Math.min(100 - high, Math.round(by))); onRange([low + d, high + d]) }
  return (
    <>
      {circle ? <LightArc from={low / 100} to={high / 100} at={at} sweep={sweep} r={r} color={color} width={size === 'lg' ? 1.5 : 1} reach={r * 1.5} /> : <KnobRing color={color} px={px} ring={ring} size={size} sweep={sweep} from={low / 100} to={high / 100} at={at} />}
      {!disabled && <path data-between d={arcPath(angle(low), angle(high), r)} fill="none" stroke="transparent" strokeWidth={KNOB_GAP[size] * 2} pointerEvents="stroke" onPointerDown={(e) => around(e, both)} className="cursor-grab touch-none active:cursor-grabbing" />}
      {[low, high].map((v, i) => {
        const [x, y] = polar(angle(v), r)
        return (
          <g key={i} transform={`translate(${x} ${y})`} role="slider" tabIndex={disabled ? -1 : 0} aria-label={i ? 'Highest' : 'Lowest'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
            onPointerDown={disabled ? undefined : (e) => around(e, (by) => set(i, v + by))} onKeyDown={disabled ? undefined : byKey((by) => set(i, v + by))} className={disabled ? '' : 'cursor-grab touch-none active:cursor-grabbing'}>
            <circle r="8" fill="transparent" /><circle r={size === 'lg' ? 6 : size === 'xs' ? 4 : 5} fill={INK} stroke={GROUND} strokeWidth={STROKE[size]} />
          </g>
        )
      })}
    </>
  )
}
