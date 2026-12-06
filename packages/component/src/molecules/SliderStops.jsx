import { useRef, useState } from 'react'

/* taxonomy-ok: molecule — a bar and its stop thumbs, each a keyboard slider */

/* a stop dragged this far off the bar (px, up or down) is let go on release */
const OFF = 32

/**
 * SliderStops — A gradient bar with draggable color stops. The stops of a gradient over the bar they make (SliderStopsGradient, kol-fxr 2026-12-03, his answer: the
 * gradient bar stands; Figma's stop row in the paint popover). Each stop is a keyboard slider; a press on the bar adds one,
 * a stop dragged more than 32 off the bar (with more than `min` stops) fades and is let go on release. Holds no state:
 * the host passes `stops` and answers the callbacks (the drag is live through `onChange`, `onCommit` ends a run).
 *
 * Keys on a focused stop: Left and Right move it 1 % (Shift 10 %), Delete or Backspace remove it (above `min`).
 * The bar is 16 high and fully round; a stop 14 square at radius 2 in its own colour, ringed 2 in white then 1 in the
 * line (`--kol-slider-stops-line`, unset black at 32 %), the accent when selected (kol-theme `.kol-slider-stops-thumb`).
 *
 * @param {{ pos: number, color: string }[]} stops  the thumbs, `pos` 0 to 1
 * @param {string} background  the bar's CSS background (the host builds the gradient)
 * @param {number} [selected]  the selected stop's index
 * @param {(i: number) => void} [onSelect]  a stop focused or pressed
 * @param {(stops: object[]) => void} [onChange]  positions moved (live)
 * @param {(pos: number) => void} [onAdd]  a press on the bar, at its position
 * @param {(i: number) => void} [onRemove]  a stop dragged off or Delete; not offered at `min` stops
 * @param {number} [min=2]  stops that always stay
 * @param {() => void} [onCommit]  a drag or a key run ended (the host's undo step)
 * @param {string} [aria-label='Gradient stops']  names the bar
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
