import { useEffect, useState } from 'react'
import { ControlGroupField, readNumber } from '@kolkrabbi/kol-component/molecules/ControlGroup'
import { polar } from '@kolkrabbi/kol-component/utilities/Lights'
import { KnobAt } from './ControlKnob.jsx'
import { amountIn } from './knob/KnobDrawn.jsx'
import { KNOB_PX } from './knob/KnobShape.jsx'
import { TICKS } from './knob/KnobScale.jsx'
import { WHEEL_IN } from './knob/KnobWheel.jsx'

/** Beside a point, so the field never lies over it. */
const TIP = 'w-9! px-0! [&_.kol-input-value]:text-center!'
const NARROW = 'w-7! px-0! [&_.kol-input-value]:text-center!'
const UNDER = 'px-0! [&_.kol-input-value]:text-center!'

/**
 * ControlKnobGroup — A ControlKnob with marks around it, or a ring that shows its value or a range.
 *
 * Takes every prop of ControlKnob, and these. With `range`, the part between the points drags both, and between the points a full
 * turn goes from one to the other; the knob still turns past them. In a ControlGroup, a ControlKnobGroup with a `scale` has its
 * fields on its marks.
 *
 * @param {'ticks'|'numbers'|'led'} [scale]     the marks around it
 * @param {'even'|'dots'}   [marks]             on `ticks`: even lines or dots; left out, each look has its own
 * @param {boolean}         [ends=false]        on `ticks`: MIN and MAX
 * @param {'one'|'both'|'inside'} [side='one']  on `wheel`: the marks under it, on both sides, or inside its plate
 * @param {'steps'|'solid'} [ring='steps']      on `led`: a ring of steps, or one line
 * @param {[number, number]} [range]            two points on the ring, in the knob's numbers
 * @param {Function}        [onRangeChange]     `([low, high]) => void`, from the points and the part between them
 * @param {boolean}         [endless=false]     on `led`: a closed ring
 * @param {[number, number]} [limits]           in a ControlGroup: the numbers the whole turn runs between, typed in a field at each end
 * @param {Function}        [onLimitsChange]    `([low, high]) => void`, from those fields
 */
export default function ControlKnobGroup({ group, limits, onLimitsChange, ...props }) {
  if (!group) return <KnobAt {...props} limits={limits} />
  return <OnTheMarks group={group} limits={limits} onLimitsChange={onLimitsChange} {...props} />
}
ControlKnobGroup.kolControl = 'knob-group'

/** In a ControlGroup: one field at each end, or one by each point, following it. The value is a field under the knob, or shows in a tooltip while you turn it and for ten seconds after, and you can type in it. */
function OnTheMarks({ group: { label = 'Amount', ghost = true }, variant = 'flat', limits, onLimitsChange, range, onRangeChange, value = 0, onChange, min = 0, max = 100, step, sweep = 270, size = 'lg', ...props }) {
  const [held, setHeld] = useState(false)
  const span = limits ?? [0, 100]
  const wheel = variant === 'wheel'
  const total = max - min || 1
  const share = (v) => (v - min) / total
  const read = (v) => readNumber(v, { step: step ?? 0.1, formatValue: (n) => String(Math.round(n * 10) / 10) })
  useEffect(() => {
    if (!held) return undefined
    if (held === 'typing') return undefined
    if (held === 'after') { const timer = setTimeout(() => setHeld(false), 10000); return () => clearTimeout(timer) }
    const stop = () => setHeld('after')
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => { window.removeEventListener('pointerup', stop); window.removeEventListener('pointercancel', stop) }
  }, [held])
  const field = (name, v, set, low, high, align, shown = read) => <ControlGroupField aria-label={name} value={v} set={set} low={low} high={high} step={step ?? 1} read={shown} size="xs" ghost={ghost} align={align} disabled={props.disabled} />
  const amount = (align) => field(label, value, onChange, min, max, align)
  const spot = (angle, r, child) => { const [x, y] = polar(angle, r); return <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}>{child}</div> }
  const half = KNOB_PX.lg / 2
  const near = range && range.map((v) => -sweep / 2 + share(v) * sweep)
  const push = near ? Math.max(0, 34 - (near[1] - near[0])) / 2 : 0
  const line = wheel ? (half * 2 - WHEEL_IN.lg[0]) * Math.sin(((share(value) - 0.5) * 150 * Math.PI) / 180) : 0
  const apart = total * 0.05
  return (
    <div className="flex w-40 flex-col">
      <div className="flex h-[172px] items-center justify-center">
        <div className="relative">
          <div onPointerDownCapture={(e) => e.button === 0 && setHeld(true)}><KnobAt variant={variant} size={size} aria-label={label} value={value} onChange={onChange} min={min} max={max} step={step} sweep={sweep} range={range} onRangeChange={onRangeChange} limits={limits} {...props} /></div>
          {limits && spot(-135, half * TICKS[variant].long + 10, field('Lowest', limits[0], (v) => onLimitsChange?.([v, limits[1]]), -99, limits[1] - 1))}
          {limits && spot(135, half * TICKS[variant].long + 10, field('Highest', limits[1], (v) => onLimitsChange?.([limits[0], v]), limits[0] + 1, 999))}
          {range && spot(near[0] - push, 79, field('Lowest', range[0], (v) => onRangeChange?.([v, range[1]]), min, range[1] - apart, NARROW))}
          {range && spot(near[1] + push, 79, field('Highest', range[1], (v) => onRangeChange?.([range[0], v]), range[0] + apart, max, NARROW))}
          {wheel && <div className="absolute bottom-full left-0 pb-2 whitespace-nowrap text-(length:--kol-ramp-size-l6)">{label}</div>}
          {!wheel && !limits && !range && spot(180, 62, amount(UNDER))}
          {(wheel || limits) && held && <div className={`absolute bottom-full ${wheel ? 'pb-8' : 'pb-2'}`} style={{ left: `calc(50% + ${line}px)` }}><div data-side="top" className="kol-tooltip pointer-events-auto! relative -translate-x-1/2 [--kol-tooltip-px:0px] [--kol-tooltip-py:0px]"
            onFocus={() => setHeld('typing')} onBlur={() => setHeld((now) => (now === 'typing' ? 'after' : now))} onKeyDown={(e) => setHeld(e.key === 'Enter' || e.key === 'Escape' ? 'after' : 'typing')}>
            {wheel ? field(label, share(value) * 10, (v) => onChange?.(min + (v / 10) * total), 0, 10, TIP, (n) => n.toFixed(1)) : field(label, amountIn(span, share(value)), (v) => onChange?.(min + ((v - span[0]) / (span[1] - span[0])) * total), span[0], span[1], TIP)}
          </div></div>}
        </div>
      </div>
      {range && <div className="-mt-3 flex justify-center">{amount(UNDER)}</div>}
    </div>
  )
}
