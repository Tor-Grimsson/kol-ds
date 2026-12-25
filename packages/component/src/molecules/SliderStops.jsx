import { useRef, useState } from 'react'
import { gradientRamp } from '../hooks/gradient.js'

/* taxonomy-ok: molecule — a bar and its stop thumbs, each a keyboard slider */

const OFF = 32
const LOW = 32
const TALL = 240
const between = (h) => Math.min(TALL, Math.max(LOW, h))

/**
 * SliderStops — A gradient bar with flags for its stops. A gradient bar, with a flag over it for each stop.
 *
 * A press on the bar adds a stop; a stop dragged well off the bar is removed. Left and Right move a focused stop,
 * Delete removes it. It holds no state: the host keeps the stops.
 *
 * @param {Object[]} [stops]          `{ pos, color, opacity }` each, `pos` and `opacity` from 0 to 1
 * @param {string}   [background]     the bar's CSS background; unset, the ramp of the stops
 * @param {number}   [selected]       the selected stop's index
 * @param {Function} [onSelect]       `(i) => void`, a stop focused or pressed
 * @param {Function} [onChange]       `(stops) => void`, while a stop moves
 * @param {Function} [onAdd]          `(pos) => void`, a press on the bar
 * @param {Function} [onRemove]       `(i) => void`, a stop dragged off or deleted
 * @param {number}   [min=2]          stops that always stay
 * @param {boolean}  [resizable=false] the bar's lower edge drags down for a bigger view; a double press puts it back
 * @param {Function} [onCommit]       `() => void`, a drag or a run of keys ended
 * @param {string}   [aria-label='Gradient stops']  the bar's name
 * @param {string}   [className]      extra classes
 */
export default function SliderStops({ stops = [], background, selected, onSelect, onChange, onAdd, onRemove, min = 2, resizable = false, onCommit, 'aria-label': ariaLabel = 'Gradient stops', className = '' }) {
  const bar = useRef(null)
  const [drag, setDrag] = useState(null)
  const [height, setHeight] = useState(LOW)
  const grip = useRef(null)
  const canRemove = !!onRemove && stops.length > min
  const posAt = (x) => { const r = bar.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)) }
  const move = (i, pos) => onChange?.(stops.map((s, j) => (j === i ? { ...s, pos } : s)))
  const onKeyDown = (e, i) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); move(i, Math.min(1, Math.max(0, Math.round(stops[i].pos * 100 + d * (e.shiftKey ? 10 : 1)) / 100))); return }
    if ((e.key === 'Delete' || e.key === 'Backspace') && canRemove) { e.preventDefault(); onRemove(i) }
  }
  return (
    <div className={`pt-4 ${className}`.trim()}><div ref={bar} role="group" aria-label={ariaLabel} className="kol-slider-stops relative cursor-copy touch-none rounded" style={{ height, background: background ?? gradientRamp(stops) }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) onAdd?.(posAt(e.clientX)) }}>
      {stops.map((s, i) => {
        const off = drag?.i === i && drag.off
        return (
          <span key={i} role="slider" tabIndex={0} aria-label={`Stop ${i + 1}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.pos * 100)}
            data-selected={i === selected || undefined}
            className={`kol-slider-stops-thumb absolute size-6 -translate-x-1/2 cursor-grab rounded outline-none${off ? ' opacity-30' : ''}`}
            style={{ left: `${s.pos * 100}%`, '--kol-slider-stop': s.color }}
            onFocus={() => onSelect?.(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
            onKeyUp={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') onCommit?.() }}
            onPointerDown={(e) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); onSelect?.(i); setDrag({ i, y: e.clientY, off: false }) }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId) || drag?.i !== i) return
              move(i, posAt(e.clientX))
              const isOff = canRemove && Math.abs(e.clientY - drag.y) > OFF
              if (isOff !== drag.off) setDrag({ ...drag, off: isOff })
            }}
            onPointerUp={() => { const was = drag; setDrag(null); if (was?.off) onRemove(i); else onCommit?.() }} />
        )
      })}
      {resizable && (
        <span role="separator" tabIndex={0} aria-orientation="horizontal" aria-label="Height" aria-valuemin={LOW} aria-valuemax={TALL} aria-valuenow={height} className="kol-slider-stops-grip"
          onPointerDown={(e) => { e.stopPropagation(); if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); grip.current = e.clientY - height }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) setHeight(between(Math.round(e.clientY - grip.current))) }}
          onDoubleClick={() => setHeight(LOW)}
          onKeyDown={(e) => { const d = { ArrowDown: 8, ArrowUp: -8 }[e.key]; if (d) { e.preventDefault(); setHeight(between(height + d)) } }} />
      )}
    </div></div>
  )
}
