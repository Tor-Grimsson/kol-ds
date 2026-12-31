import { useLayoutEffect, useRef, useState } from 'react'

/* taxonomy-ok: utility, a card that floats over the work beside OverlayName and OverlayTag; no KOL part nested */
/**
 * PointReadout: The values under a finger or a pointer. A small card over a point on the screen, with a row for each
 * name and its value. It stays whole inside the screen: near an edge it moves in, and near the top it stops at the edge.
 * It never answers the pointer. kol-fxr's touch values on the phone stage, lifted 2026-12-31.
 *
 * @param {Object} [at]  the point, `{ x, y }` in screen pixels; unset, nothing is drawn
 * @param {Array<[string, string|number]>} [rows=[]]  each row's name and value
 * @param {number} [gap=32]  how far over the point the card ends
 * @param {number} [edge=8]  the least room between the card and the screen's edge
 * @param {string} [className]  extra classes
 */
export default function PointReadout({ at, rows = [], gap = 32, edge = 8, className = '', style, ...rest }) {
  const card = useRef(null)
  const [place, setPlace] = useState(null)
  const text = rows.map((r) => r.join(':')).join('|')
  useLayoutEffect(() => {
    if (!at || !card.current) return
    const { width, height } = card.current.getBoundingClientRect()
    const most = Math.max(edge, window.innerWidth - edge - width)
    setPlace({ left: Math.min(Math.max(at.x - width / 2, edge), most), top: Math.max(edge, at.y - gap - height) })
  }, [at?.x, at?.y, text, gap, edge]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!at) return null
  return (
    <div ref={card} role="status" data-point-readout {...rest}
      className={`kol-overlay-surface pointer-events-none fixed z-20 flex flex-col gap-0.5 rounded-[var(--kol-radius-12)] bg-surface-secondary px-3 py-2 text-[14px] leading-5 whitespace-nowrap text-surface-on-primary ${className}`.trim()}
      style={{ left: place?.left ?? 0, top: place?.top ?? 0, visibility: place ? undefined : 'hidden', ...style }}>
      {rows.map(([label, value]) => (
        <span key={label} className="flex justify-between gap-3"><span className="text-oq-64">{label}</span><span className="tabular-nums">{value}</span></span>
      ))}
    </div>
  )
}
