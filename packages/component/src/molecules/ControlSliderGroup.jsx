import { useRef, useState } from 'react'
import { BODY, FAINT, GROUND, INK, Lights, STROKE, byKey, hold, within } from '../utilities/Lights.jsx'

/** The track is as long at every size. */
const LONG = 128
const CAP_W = { sm: 28, lg: 40 }
const CAP_H = { sm: 12, lg: 16 }
const CAP_H_TEXT = { sm: 20, lg: 28 }
const FADER_TRACK = { sm: 2, lg: 4 }
const FADER_GAP = { sm: 6, lg: 8 }
/** The handle of `simple` at each size, with a ring of the ground around it. */
const HANDLE = { sm: 12, lg: 16 }

/**
 * ControlSliderGroup — A ControlSlider with marks beside its track.
 *
 * Drawn, not a native range: `fader` has a wide cap, `simple` a round handle. Two values give two handles, and the part between
 * them is lit and drags both. Arrow keys move it one step, and Alt and a press put it back. `<ControlSlider variant="fader">` is this
 * with no marks.
 *
 * @param {number|[number, number]}   [value=0]               the value; two values give two handles
 * @param {Function}                  onChange                `(next) => void`, a number or `[low, high]`
 * @param {number}                    [min=0]                 the low end
 * @param {number}                    [max=100]               the high end
 * @param {number}                    [step]                  rounds what it hands out; unset, whole steps of the track's 100
 * @param {number}                    [defaultValue]          where Alt and a press put it back; unset, `min`
 * @param {'fader'|'simple'}          [variant='fader']       a wide cap, or the round handle of a simple slider
 * @param {'lines'|'stops'}           [scale]                 the marks: lines every 5, or a stop every 10
 * @param {boolean}                   [numbers=false]         on `lines`: a number every 20
 * @param {'dots'|'led'}              [type='dots']           on `stops`: dots, or lights that are on up to the value
 * @param {'one'|'both'|'track'}      [side='one']            on `stops`: one side, both, or lights in the track itself
 * @param {boolean}                   [snap=false]            on `stops`: it lands only on them
 * @param {'horizontal'|'vertical'}   [direction='horizontal']
 * @param {number}                    [length=128]            the track's length in px
 * @param {'sm'|'lg'}                 [size='sm']
 * @param {boolean}                   [valueOnCap=false]      `fader`: the value on its cap, and a press on the cap types in it
 * @param {boolean}                   [disabled=false]
 * @param {string}                    [aria-label='Level']
 * @param {string}                    [className]
 */
export default function ControlSliderGroup({ variant = 'fader', size = 'sm', scale, numbers, type = 'dots', side = 'one', snap, direction, length = LONG, valueOnCap, value: outer = 0, onChange, min = 0, max = 100, step, defaultValue, disabled, className = '', 'aria-label': label = 'Level' }) {
  const [typing, setTyping] = useState(false)
  const moved = useRef(false)
  const span = max - min || 1
  const inner = (v) => ((v - min) / span) * 100
  const decimals = step ? String(step).split('.')[1]?.length ?? 0 : 0
  const outward = (v) => { const n = min + (v / 100) * span; return step ? Number((Math.round((n - min) / step) * step + min).toFixed(decimals)) : Math.round(n * 1000) / 1000 }
  const value = Array.isArray(outer) ? outer.map(inner) : inner(outer)
  const setValue = (v) => onChange?.(Array.isArray(v) ? v.map(outward) : outward(v))
  const up = direction === 'vertical'
  const wide = CAP_W[size]
  const thick = CAP_H[size]
  const simple = variant === 'simple'
  const two = Array.isArray(value)
  const [low, high] = two ? value : [0, value]
  const lit = (v) => v <= high && (!two || v >= low)
  const [capW, capH] = simple ? [HANDLE[size], HANDLE[size]] : valueOnCap ? [wide, CAP_H_TEXT[size]] : up ? [wide, thick] : [thick, wide]
  const edge = (up ? capW : capH) / 2
  const track = simple ? 2 : FADER_TRACK[size]
  const ring = STROKE[size]
  const stops = scale === 'stops'
  const led = type === 'led'
  const inTrack = stops && side === 'track'
  const bar = { sm: 4, lg: 8 }[size]
  const reach = edge + (stops ? FADER_GAP[size] + (led ? 4 : 0) : { sm: 4, lg: 8 }[size])
  const travel = length - 2
  const half = inTrack || !scale ? edge : numbers ? reach + 16 : reach + 6
  const along = (v) => (up ? 1 + travel * (1 - v / 100) : 1 + (travel * v) / 100)
  const at = (v, side) => (up ? [side, along(v)] : [along(v), side])
  const across = (v, from, to, props) => { const [x1, y1] = at(v, from); const [x2, y2] = at(v, to); return <line key={`${v} ${from}`} x1={x1} y1={y1} x2={x2} y2={y2} {...props} /> }
  const marks = Array.from({ length: 21 }, (_, i) => i * 5)
  const steps = Math.round(travel / 6)
  const bars = Array.from({ length: steps + 1 }, (_, i) => (i / steps) * 100)
  const row = (from, to) => ({ at: (two ? value : [value]).map((v) => v / 100), width: 2, reach: length, lights: bars.map((v) => { const [x1, y1] = at(v, from); const [x2, y2] = at(v, to); return [v / 100, lit(v), { x1, y1, x2, y2 }] }) })
  const text = { sm: 11, lg: 16 }[size]
  const fix = (v, least = 0, most = 100) => Math.max(least, Math.min(most, snap ? Math.round(v / 10) * 10 : Math.round(v)))
  const apart = snap ? 10 : 1
  const put = (v, knob) => setValue(!two ? fix(v) : knob ? [low, fix(v, low + apart)] : [fix(v, 0, high - apart), high])
  const both = (by) => { const d = Math.max(-low, Math.min(100 - high, snap ? Math.round(by / 10) * 10 : Math.round(by))); setValue([low + d, high + d]) }
  const drag = (e, move) => {
    moved.current = false
    hold(e, (dx, dy) => { const by = up ? -dy : dx; if (Math.abs(by) > 2) moved.current = true; if (moved.current) move((by * 100) / travel) })
  }
  const down = (e, from, knob) => {
    if (e.altKey && !two) { moved.current = true; onChange?.(defaultValue ?? min); return }
    drag(e, (by) => put(from + by, knob))
  }
  const keys = (from, knob) => (disabled || typing ? undefined : byKey((by) => put(from + by * (snap ? 10 : 1), knob)))
  const done = (e) => { const n = parseFloat(e.target.value); if (Number.isFinite(n)) setValue(within(inner(n), 0, 100)); setTyping(false) }
  const [w, h] = up ? [half * 2, length] : [length, half * 2]
  const run = (from, to) => { const [a, b] = [along(from), along(to)].sort((m, n) => m - n); return up ? { x: -track / 2, y: a, width: track, height: b - a } : { x: a, y: -track / 2, width: b - a, height: track } }
  return (
    <div {...(two ? { role: 'group' } : { role: 'slider', 'aria-orientation': up ? 'vertical' : 'horizontal', tabIndex: disabled ? -1 : 0, 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': outer, onKeyDown: keys(value, 1) })} aria-label={label} aria-disabled={disabled || undefined} data-slider-group="" className={`w-max flex-none select-none ${disabled ? 'opacity-50' : ''} ${className}`.trim()}>
      <svg width={w} height={h} viewBox={up ? `${-half} 0 ${w} ${h}` : `0 ${-half} ${w} ${h}`} className="block overflow-visible">
        {scale === 'lines' && marks.map((v) => [-1, 1].map((s) => across(v, s * (track / 2 + 3), s * (v % 10 ? reach - 4 : reach), { stroke: v % 10 ? 'var(--kol-fg-08)' : 'var(--kol-fg-16)', strokeWidth: 1 })))}
        {scale === 'lines' && numbers && marks.filter((v) => v % 20 === 0).map((v) => [-1, 1].map((s) => { const [x, y] = at(v, s * (reach + 9)); return <text key={v * s + s} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="10" fill="var(--kol-fg-64)">{v / 10}</text> }))}
        {stops && !inTrack && (side === 'both' ? [-1, 1] : [1]).map((s) => led
          ? <Lights key={s} {...row(s * reach, s * (reach + 5))} />
          : marks.filter((v) => v % 10 === 0).map((v) => { const [x, y] = at(v, s * (reach + 1)); return <circle key={v * s + s} cx={x} cy={y} r={size === 'lg' ? 2 : 1.5} fill={lit(v) ? INK : FAINT} /> }))}
        {inTrack
          ? <Lights {...row(-bar / 2, bar / 2)} />
          : <rect {...(up ? { x: -track / 2, y: 0, width: track, height: length } : { x: 0, y: -track / 2, width: length, height: track })} rx={track / 2} fill={simple ? BODY : FAINT} />}
        {simple && !inTrack && <rect {...run(two ? low : 0, high)} fill={INK} />}
        {two && !disabled && <rect data-between {...(up ? { x: -6, width: 12 } : { y: -6, height: 12 })} {...(up ? { y: run(low, high).y, height: run(low, high).height } : { x: run(low, high).x, width: run(low, high).width })} fill="transparent" onPointerDown={(e) => drag(e, both)} className="cursor-grab touch-none active:cursor-grabbing" />}
        {(two ? value : [value]).map((v, knob) => (
        <g key={knob} data-cap transform={`translate(${at(v, 0).join(' ')})`} {...(two && { role: 'slider', tabIndex: disabled ? -1 : 0, 'aria-label': knob ? 'Highest' : 'Lowest', 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': outer[knob], onKeyDown: keys(v, knob) })} onPointerDown={disabled || typing ? undefined : (e) => down(e, v, knob)} onClick={() => { if (valueOnCap && !moved.current && !disabled) setTyping(true) }} className={`touch-none ${disabled ? '' : up ? 'cursor-ns-resize' : 'cursor-ew-resize'}`}>
          {simple ? <><circle r={capW / 2 + ring} fill={GROUND} /><circle r={capW / 2} fill={INK} /></> : <>
          <rect x={-capW / 2 - ring} y={-capH / 2 - ring} width={capW + ring * 2} height={capH + ring * 2} rx={(size === 'lg' ? 4 : 3) + ring} fill={GROUND} />
          <rect x={-capW / 2} y={-capH / 2} width={capW} height={capH} rx={size === 'lg' ? 4 : 3} fill={BODY} />
          {!valueOnCap && <line {...(up ? { x1: -capW / 2 + 4, x2: capW / 2 - 4 } : { y1: -capH / 2 + 4, y2: capH / 2 - 4 })} stroke={INK} strokeWidth={size === 'lg' ? 2 : 1.5} strokeLinecap="round" />}
          {valueOnCap && (typing
            ? <foreignObject x={-capW / 2} y={-capH / 2} width={capW} height={capH}><input autoFocus aria-label={label} defaultValue={outer} onFocus={(e) => e.target.select()} onBlur={done} onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') setTyping(false) }} className="block size-full rounded-(--kol-radius-3) border-0 bg-transparent p-0 text-center tabular-nums outline-1 -outline-offset-1 outline-(--kol-accent-primary)" style={{ fontSize: text, color: INK }} /></foreignObject>
            : <text textAnchor="middle" dominantBaseline="central" fontSize={text} fill={INK} className="tabular-nums">{outer}</text>)}
          </>}
        </g>))}
      </svg>
    </div>
  )
}
ControlSliderGroup.kolControl = 'slider-group'
