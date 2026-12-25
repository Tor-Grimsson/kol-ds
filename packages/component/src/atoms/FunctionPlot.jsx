import { useEffect, useRef, useState } from 'react'

const PAD = 6
const fmt = (v) => (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2))

/**
 * FunctionPlot — A function drawn over one loop. With a dot where the loop is now.
 *
 * Pass `fn` and it is drawn across 0 to 1, or pass the values as `samples`. The range is the values' own unless set.
 *
 * @param {(u: number) => number} [fn]  the function over 0 to 1
 * @param {number[]} [samples]  values spaced evenly over the loop, in place of `fn`
 * @param {number} [min]  the bottom of the range
 * @param {number} [max]  the top of the range
 * @param {number} [cursor]  where the loop is now, 0 to 1; the curve is solid behind it. Unset, no cursor
 * @param {number} [height=64]  its height in px; it fills its width
 * @param {boolean} [labels=true]  the top and bottom of the range at the left
 * @param {string} [ariaLabel='Function plot']  its name for a screen reader
 * @param {string} [className]  on the plot
 */
export default function FunctionPlot({
  fn,
  samples,
  min,
  max,
  cursor,
  height = 64,
  labels = true,
  ariaLabel = 'Function plot',
  className = '',
}) {
  const ref = useRef(null)
  const [w, setW] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const innerW = Math.max(1, w - PAD * 2)
  const innerH = Math.max(1, height - PAD * 2)
  const vs = samples?.length
    ? samples
    : fn ? Array.from({ length: Math.round(innerW) + 1 }, (_, i) => fn(i / Math.round(innerW))) : []
  const finite = vs.filter(Number.isFinite)
  let lo = min ?? (finite.length ? Math.min(...finite) : 0)
  let hi = max ?? (finite.length ? Math.max(...finite) : 1)
  if (hi === lo) { lo -= 0.5; hi += 0.5 }
  const toX = (u) => PAD + u * innerW
  const toY = (v) => PAD + innerH * (1 - (v - lo) / (hi - lo))

  const n = vs.length - 1
  const pts = vs.map((v, i) => [toX(n > 0 ? i / n : 0), toY(Number.isFinite(v) ? v : lo)])
  const line = (list) => list.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
  const u = cursor == null ? null : Math.min(1, Math.max(0, cursor))
  const at = u == null || n < 1 ? -1 : Math.round(u * n)
  const cy = at < 0 ? 0 : (fn && !samples?.length ? toY(fn(u)) : pts[at][1])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      className={`kol-function-plot relative w-full overflow-hidden rounded-[var(--kol-radius-2)] bg-[var(--kol-oq-04)] ${className}`.trim()}
      style={{ height }}
    >
      {w > 0 && (
        <svg className="absolute inset-0" width={w} height={height} viewBox={`0 0 ${w} ${height}`} aria-hidden="true">
          {lo < 0 && hi > 0 && (
            <line x1={PAD} x2={w - PAD} y1={toY(0)} y2={toY(0)} stroke="var(--kol-oq-24)" strokeWidth="1" />
          )}
          {pts.length > 1 && (
            <>
              <path d={line(pts)} fill="none" stroke="var(--kol-accent-primary)" strokeOpacity={at < 0 ? 1 : 0.25} strokeWidth={at < 0 ? 1.5 : 1} />
              {at > 0 && <path d={line(pts.slice(0, at + 1))} fill="none" stroke="var(--kol-accent-primary)" strokeWidth="1.5" />}
            </>
          )}
          {at >= 0 && (
            <>
              <line x1={toX(u)} x2={toX(u)} y1={PAD} y2={height - PAD} stroke="var(--kol-accent-primary)" strokeOpacity="0.4" strokeWidth="1" />
              <circle cx={toX(u)} cy={cy} r="2.5" fill="var(--kol-accent-primary)" />
            </>
          )}
        </svg>
      )}
      {labels && (
        <>
          <span className="kol-mono-10 absolute left-2 top-0.5 text-[var(--kol-oq-48)] pointer-events-none">{fmt(hi)}</span>
          <span className="kol-mono-10 absolute left-2 bottom-0.5 text-[var(--kol-oq-48)] pointer-events-none">{fmt(lo)}</span>
        </>
      )}
    </div>
  )
}
