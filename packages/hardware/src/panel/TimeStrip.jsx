import { useRef } from 'react'
import { seekToSeconds } from '../signal/transport.js'
import { useTransport, useTransportNow } from './useTransport.js'

function viewOf(t, now, mode = 'auto') {
  if (mode === 'loop') {
    const a = Math.min(t.loopIn, t.loopOut)
    return [a, Math.max(Math.max(t.loopIn, t.loopOut) - a, 1e-6)]
  }
  if (typeof mode === 'number' && mode > 0) return [0, mode]
  const far = Math.max(t.loopIn, t.loopOut, 4)
  const free = t.mode === 'forward' && !t.looping
  return [0, free && now > far ? Math.ceil(now / 4) * 4 : far]
}

function Bar({ transport, t, now, span, origin = 0, height = 14, marker = false }) {
  const ref = useRef(null)
  const drag = useRef(false)
  const at = (e) => {
    const box = ref.current.getBoundingClientRect()
    seekToSeconds(transport, origin + Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)) * span)
  }
  const a = Math.min(t.loopIn, t.loopOut)
  const b = Math.max(t.loopIn, t.loopOut)
  const pct = (x) => `${Math.max(0, Math.min(100, ((x - origin) / span) * 100))}%`
  return (
    <div
      ref={ref}
      className="relative w-full cursor-ew-resize select-none"
      style={{ height, background: 'var(--kol-fg-08)', borderRadius: 2, touchAction: 'none' }}
      onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); at(e) }}
      onPointerMove={(e) => { if (drag.current) at(e) }}
      onPointerUp={() => { drag.current = false }}
      title="Drag to move the head (↑ start · ↓ end)"
    >
      <div
        className="absolute top-0 bottom-0"
        style={{ left: pct(a), width: `${Math.max(0, Math.min(100, ((b - a) / span) * 100))}%`, background: t.looping || t.mode !== 'forward' ? 'var(--kol-fg-24)' : 'var(--kol-fg-12)' }}
      />
      {marker && (
        <div className="absolute top-0 bottom-0" style={{ left: pct(a), width: 1, background: 'var(--kol-accent-primary)' }}>
          <span className="absolute kol-hw-tip" style={{ left: 3, top: 0, lineHeight: `${height}px`, color: 'var(--kol-accent-primary)' }}>1</span>
        </div>
      )}
      <div className="absolute top-0 bottom-0" style={{ left: pct(b), width: 1, background: 'var(--kol-fg-24)' }} />
      <div className="absolute" style={{ left: pct(now), top: -2, bottom: -2, width: 2, marginLeft: -1, background: 'var(--kol-fg-96)' }} />
    </div>
  )
}

/** The Transport panel's strip: `|-->----------|`, IN to OUT, grab to move. */
export function Scrubber({ transport, width = 232 }) {
  const t = useTransport(transport)
  const now = useTransportNow(transport)
  return (
    <div style={{ width }}>
      <Bar transport={transport} t={t} now={now} span={viewOf(t, now)[1]} height={10} />
    </div>
  )
}

/**
 * TimeStrip — The clock as a line to scrub. The time, a ruler with the playhead, and the loop under it.
 *
 * Grabbing it moves the playhead and never starts or stops the clock. Lay your lanes under the bar as `children`;
 * as a function they get `{ now, span, origin, state }`.
 *
 * @param {Object} transport  the clock, from `createTransport()`
 * @param {Function} [onClose]  a close button on hover
 * @param {ReactNode|Function} [children]  lanes under the bar, on its span
 * @param {boolean} [framed=true]  pinned to the bottom of its box with its own ground; off, it sits in the flow and you frame it
 * @param {'auto'|'loop'|number} [span='auto']  what the ruler shows: the loop, a number of seconds, or as much as is in use
 * @param {number} [gutter]  a left column this wide for the time, so lanes with their own labels line up with the ruler
 */
export default function TimeStrip({ transport, onClose, children, framed = true, span: spanMode = 'auto', gutter }) {
  const t = useTransport(transport)
  const now = useTransportNow(transport)
  const [origin, span] = viewOf(t, now, spanMode)
  const first = Math.ceil(origin)
  const ticks = Array.from({ length: Math.max(0, Math.floor(origin + span) - first + 1) }, (_, i) => first + i)
  const x = (s) => ((s - origin) / span) * 100
  const loopOn = t.looping || t.mode !== 'forward'
  const lanes = typeof children === 'function' ? children({ now, span, origin, state: t }) : children
  const ruler = (
    <div className="relative w-full" style={{ height: 12 }}>
      {ticks.map((s) => (
        <span key={s} className="absolute text-fg-32" style={{ left: `${x(s)}%`, transform: s > origin ? 'translateX(-50%)' : undefined }}>
          {span <= 16 || s % 4 === 0 ? s : ''}
        </span>
      ))}
      <div className="absolute" style={{ left: `${Math.max(0, Math.min(100, x(now)))}%`, top: 0, bottom: -4, width: 1, background: 'var(--kol-fg-96)' }} />
    </div>
  )
  const bar = <Bar transport={transport} t={t} now={now} span={span} origin={origin} height={16} marker />
  const readout = <span>{now.toFixed(2)} / {span.toFixed(2)} s</span>
  const loopLabel = <span className="text-fg-96">Loop {loopOn ? 'on' : 'off'}</span>
  const frame = framed
    ? { className: 'absolute left-0 right-0 bottom-0 flex items-stretch gap-4 px-4 py-3 border-t border-fg-08 kol-hw-tip group', style: { background: 'var(--kol-surface-primary)', zIndex: 'var(--kol-z-overlay)' } }
    : { className: 'relative flex items-stretch gap-4 kol-hw-tip group', style: undefined }
  const close = onClose && <button
    type="button"
    onClick={onClose}
    className="self-start text-fg-32 hover:text-fg-96 opacity-0 group-hover:opacity-100 cursor-pointer"
    aria-label="Hide timeline"
    title="Hide timeline (B)"
  >
    ×
  </button>

  if (gutter != null) {
    const cell = { width: gutter, fontVariantNumeric: 'tabular-nums' }
    return (
      <div className={frame.className} style={frame.style}>
        <div className="flex flex-col flex-1 gap-2" style={{ minWidth: 0 }}>
          <div className="flex items-end">
            <div className="shrink-0 text-fg-64" style={cell}>{readout}</div>
            <div className="flex-1" style={{ minWidth: 0 }}>{ruler}</div>
          </div>
          <div className="flex items-center">
            <div className="shrink-0" style={cell}>{loopLabel}</div>
            <div className="flex-1" style={{ minWidth: 0 }}>{bar}</div>
          </div>
          {lanes}
        </div>
        {close}
      </div>
    )
  }

  return (
    <div className={frame.className} style={frame.style}>
      <div className="flex flex-col justify-between shrink-0 text-fg-64" style={{ width: 112, fontVariantNumeric: 'tabular-nums' }}>
        {readout}
        {loopLabel}
      </div>
      <div className="flex flex-col flex-1 gap-2" style={{ minWidth: 0 }}>
        {ruler}
        {bar}
        {lanes}
      </div>
      {close}
    </div>
  )
}
