/* THE PATCH CABLES, from kol-fxr's `src/monitor/modules/utility/PatchCableOverlay.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3). The drawing came: the catenary, the cable's two strokes and shadow, the fat hit
 * stroke, the dashed cable still in the hand. The routing, the jack measuring, the pointer and the Shift key stay the
 * consumer's: it hands in each cable's two ends in the container's own coordinates. */

function catenaryPath(x1, y1, x2, y2) {
  const dx = x2 - x1
  const dy = y2 - y1
  const dist = Math.sqrt(dx * dx + dy * dy)
  const sag = 30 + dist * 0.12
  const cp1x = x1 + dx * 0.3
  const cp1y = Math.max(y1, y2) + sag
  const cp2x = x2 - dx * 0.3
  const cp2y = Math.max(y1, y2) + sag
  return `M${x1},${y1} C${cp1x},${cp1y} ${cp2x},${cp2y} ${x2},${y2}`
}

/**
 * PatchCableOverlay — The patch cables over a rack. Each cable hangs between its two jacks; the one still in the hand
 * is dashed. With `interactive` (the consumer's Shift) the cables take the pointer: hover lights one, a click or a
 * double click reports it.
 *
 * @param {Array<{from:{x:number,y:number}, to:{x:number,y:number}}>} cables  the cables' ends, in the container's coordinates
 * @param {{from:{x:number,y:number}, to:{x:number,y:number}}} pending  the cable in the hand, or null
 * @param {number|string} width   the layer's width (default 100%)
 * @param {number|string} height  the layer's height (default 100%)
 * @param {'on'|'trans'|'off'} visibility  how the cables show (default on)
 * @param {boolean}  interactive   the cables take the pointer
 * @param {number}   hovered       the lit cable's index, or null
 * @param {Function} onCableEnter  (index) the pointer is on a cable
 * @param {Function} onCableLeave  the pointer left a cable
 * @param {Function} onCableClick  (index, event)
 * @param {Function} onCableDoubleClick  (index, event)
 */
export default function PatchCableOverlay({
  cables = [], pending = null, width = '100%', height = '100%', visibility = 'on', interactive = false, hovered = null,
  onCableEnter, onCableLeave, onCableClick, onCableDoubleClick,
}) {
  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        pointerEvents: interactive ? 'auto' : 'none',
        overflow: 'visible',
        zIndex: interactive ? 50 : 10,
      }}
    >
      <defs>
        <filter id="vm-cable-shadow">
          <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="rgba(0,0,0,0.4)" />
        </filter>
      </defs>

      {cables.map((cable, i) => {
        const path = catenaryPath(cable.from.x, cable.from.y, cable.to.x, cable.to.y)
        const isHovered = hovered === i
        const visible = visibility !== 'off' || isHovered
        const opacity = isHovered ? 1 : visibility === 'trans' ? 0.2 : visibility === 'off' ? 0 : 1
        return (
          <g key={i} opacity={visible ? opacity : 0}>
            {/* Hit area — fat invisible stroke */}
            <path
              d={path}
              fill="none"
              stroke="transparent"
              strokeWidth="20"
              strokeLinecap="round"
              style={{ cursor: interactive ? 'pointer' : 'default', pointerEvents: interactive ? 'stroke' : 'none' }}
              onMouseEnter={interactive ? () => onCableEnter?.(i) : undefined}
              onMouseLeave={() => onCableLeave?.()}
              onClick={interactive ? (e) => onCableClick?.(i, e) : undefined}
              onDoubleClick={interactive ? (e) => onCableDoubleClick?.(i, e) : undefined}
            />
            {/* Visible cable */}
            <path d={path} fill="none" style={{ stroke: 'var(--kol-ctl-hw-shade)' }} strokeWidth="4" strokeLinecap="round" />
            <path d={path} fill="none" style={{ stroke: isHovered ? 'var(--kol-color-ab-white)' : 'var(--kol-ctl-cable)' }} strokeWidth="2.5" strokeLinecap="round" filter="url(#vm-cable-shadow)" />
          </g>
        )
      })}

      {pending && (
        <path d={catenaryPath(pending.from.x, pending.from.y, pending.to.x, pending.to.y)} fill="none" style={{ stroke: 'color-mix(in srgb, var(--kol-ctl-led-red) 40%, transparent)' }} strokeWidth="2" strokeLinecap="round" strokeDasharray="6,4" />
      )}
    </svg>
  )
}
