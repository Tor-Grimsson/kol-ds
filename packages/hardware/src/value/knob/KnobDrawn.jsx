import { byKey, hold, within } from '@kolkrabbi/kol-component/utilities/Lights'
import { KNOB_PX, KnobOutline, KnobShape } from './KnobShape.jsx'
import { KnobPoints, KnobScale, TICKS } from './KnobScale.jsx'
import { WHEEL_IN, WheelWith } from './KnobWheel.jsx'

/** ControlKnob and ControlKnobGroup as drawn on `/demo/button`, line for line; the two components are this with their own props. */

/** The value a knob stands at when its whole turn runs from `low` to `high`. */
export const amountIn = ([low, high], share) => { const v = low + share * (high - low); return high - low >= 100 ? Math.round(v) : Math.round(v * 10) / 10 }
export default function KnobDrawn({ variant = 'flat', finish = 'dark', scale, marks, ends, side, ring, pointer, color, glow, size = 'md', value, onChange, range, onRange, limits, max = 100, sweep = 270, endless, words, start = 0, disabled, id, 'aria-label': label = 'Amount' }) {
  const px = KNOB_PX[size]
  const wheel = variant === 'wheel'
  const onCircle = range && scale === 'ticks' ? TICKS[variant]?.circle : undefined
  const pad = scale === 'ticks' && !marks && !wheel ? Math.ceil((px / 2) * ((TICKS[variant].circle ?? TICKS[variant].long) - 1)) : (range || scale) && !wheel ? { xs: 15, sm: 17, md: 20, lg: 24 }[size] + ((scale || range) && !words && TICKS[variant].from > 1.5 ? Math.ceil((px / 2) * 0.4) : 0) : 0
  const [low, high] = [0, max]
  const step = (v, by) => {
    if (!range) return v + by
    const [from, to] = range
    const fine = max / (to - from)
    const hand = by + (v < from ? v - from : v > to ? max + v - to : (v - from) * fine)
    return hand < 0 ? from + hand : hand > max ? to + hand - max : from + hand / fine
  }
  const shown = limits ? amountIn(limits, value / max) : value
  const [least, most] = limits ?? [0, max]
  const tidy = (v) => (wheel ? Math.round(v * 10) / 10 : Math.round(v))
  const fix = (v) => (endless ? ((tidy(v) % max) + max) % max : wheel ? Math.max(low, Math.min(high, tidy(v))) : range || limits ? Math.max(low, Math.min(high, Math.round(v * 10) / 10)) : within(v, low, high))
  const down = (e) => {
    if (e.altKey) { onChange(fix(start)); return }
    if (variant === 'bar' || variant === 'chickenhead') { turnBy(e); return }
    const perPx = wheel ? (max / (endless ? 360 : 150)) * (180 / Math.PI / (KNOB_PX[size] - WHEEL_IN[size][0])) : max / (max < 10 ? 80 : 200)
    hold(e, (dx, dy) => onChange(fix(step(value, (wheel ? dx : -dy) * perPx))))
  }
  const turnBy = (e) => {
    const area = e.currentTarget.ownerSVGElement.getBoundingClientRect()
    const from = (ev) => [ev.clientX - area.x - area.width / 2, area.y + area.height / 2 - ev.clientY]
    const toward = ([dx, dy]) => (Math.atan2(dx, dy) * 180) / Math.PI
    const perDegree = max / (endless ? 360 : sweep)
    let last = toward(from(e))
    let next = value
    hold(e, (dx, dy, ev) => {
      const spot = from(ev)
      if (Math.hypot(...spot) < 4) return
      const now = toward(spot)
      next = step(next, (((now - last + 540) % 360) - 180) * perDegree)
      if (!endless) next = Math.max(low, Math.min(high, next))
      last = now
      onChange(fix(next))
    })
  }
  const turn = endless ? value : -sweep / 2 + (value / max) * sweep
  const box = px + pad * 2
  const press = { onPointerDown: disabled ? undefined : down, className: `touch-none ${disabled ? '' : 'cursor-pointer'}` }
  return (
    <div id={id} role="slider" aria-label={label} tabIndex={disabled ? -1 : 0} aria-valuemin={least} aria-valuemax={most} aria-valuenow={shown} aria-disabled={disabled || undefined} onKeyDown={disabled ? undefined : byKey((by) => onChange(fix(step(value, by))))} className={`w-max select-none ${disabled ? 'opacity-50' : ''}`}>
      {wheel ? <div {...press}><WheelWith endless={endless} tone={finish} size={size} value={value} max={max} scale={scale} side={side} color={color} /></div> : (
        <svg width={box} height={box} viewBox={`${-box / 2} ${-box / 2} ${box} ${box}`} className="block overflow-visible">
          {(!range || onCircle) && <KnobScale px={px} variant={variant} scale={scale} marks={marks} ends={ends} ring={ring} endless={endless} size={size} sweep={sweep} share={value / max} words={words} color={color} at={value / max} />}
          {range && <KnobPoints px={px} variant={variant} circle={onCircle} color={color} ring={ring} size={size} sweep={sweep} range={range} onRange={onRange} disabled={disabled} at={value / max} />}
          <g {...press}><circle r={px / 2} fill="transparent" />{finish === 'outline' ? <KnobOutline variant={variant} size={size} pointer={pointer} turn={turn} /> : <KnobShape variant={variant} size={size} pointer={pointer} tone={finish} turn={turn} color={color} glow={glow} />}</g>
        </svg>
      )}
    </div>
  )
}
