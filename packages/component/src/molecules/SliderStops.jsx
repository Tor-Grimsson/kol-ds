import { useRef, useState } from 'react'

/* taxonomy-ok: molecule — a bar and its stop thumbs, each a keyboard slider */

const OFF = 32

/**
 * SliderStops — A gradient bar with stops you drag.
 *
 * A press on the bar adds a stop; a stop dragged well off the bar is removed. Left and Right move a focused stop,
 * Delete removes it. It holds no state: the host keeps the stops.
 *
 * @param {Object[]} [stops]          `{ pos, color }` each, `pos` from 0 to 1
 * @param {string}   [background]     the bar's CSS background, the gradient the host builds
 * @param {number}   [selected]       the selected stop's index
 * @param {Function} [onSelect]       `(i) => void`, a stop focused or pressed
 * @param {Function} [onChange]       `(stops) => void`, while a stop moves
 * @param {Function} [onAdd]          `(pos) => void`, a press on the bar
 * @param {Function} [onRemove]       `(i) => void`, a stop dragged off or deleted
 * @param {number}   [min=2]          stops that always stay
 * @param {Function} [onCommit]       `() => void`, a drag or a run of keys ended
 * @param {string}   [aria-label='Gradient stops']  the bar's name
 * @param {string}   [className]      extra classes
 */
export default function SliderStops({ stops = [], background, selected, onSelect, onChange, onAdd, onRemove, min = 2, onCommit, 'aria-label': ariaLabel = 'Gradient stops', className = '' }) {
  const bar = useRef(null)
  const [drag, setDrag] = useState(null)
  const canRemove = !!onRemove && stops.length > min
  const posAt = (x) => { const r = bar.current.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)) }
  const move = (i, pos) => onChange?.(stops.map((s, j) => (j === i ? { ...s, pos } : s)))
  const onKeyDown = (e, i) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); move(i, Math.min(1, Math.max(0, Math.round(stops[i].pos * 100 + d * (e.shiftKey ? 10 : 1)) / 100))); return }
    if ((e.key === 'Delete' || e.key === 'Backspace') && canRemove) { e.preventDefault(); onRemove(i) }
  }
  return (
    <div ref={bar} role="group" aria-label={ariaLabel} className={`kol-slider-stops relative h-4 cursor-copy touch-none rounded-full ${className}`.trim()} style={{ background }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) onAdd?.(posAt(e.clientX)) }}>
      {stops.map((s, i) => {
        const off = drag?.i === i && drag.off
        return (
          <span key={i} role="slider" tabIndex={0} aria-label={`Stop ${i + 1}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.pos * 100)}
            data-selected={i === selected || undefined}
            className={`kol-slider-stops-thumb absolute top-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-[var(--kol-radius-2)] outline-none${off ? ' opacity-30' : ''}`}
            style={{ left: `${s.pos * 100}%`, background: s.color }}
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
    </div>
  )
}
