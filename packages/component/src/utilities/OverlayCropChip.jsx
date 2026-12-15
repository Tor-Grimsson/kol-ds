/* taxonomy-ok: canvas chrome beside CropOverlay — one inline-styled chip, no KOL part nested */
/**
 * OverlayCropChip — The chip that names crop mode. the chip that names crop mode and its gestures, from kol-fxr's `editor/compose/CanvasArea.jsx`
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14; fxr's audit B4: a cover-fit photo fills its frame, so crop is invisible
 * without it). Sits on the photo's top-left corner, above it, screen-constant under zoom. Draws only; mount it beside
 * CropOverlay in the same stage px.
 *
 * @param {number} x  the photo's left, stage px
 * @param {number} y  the photo's top, stage px; the chip sits 28 stage px above, never above 0
 * @param {number} scale  screen px per stage px
 * @param {string} label  the chip's words
 */
export default function OverlayCropChip({ x, y, scale, label }) {
  return (
    <div
      style={{
        position: 'absolute', left: x, top: Math.max(0, y - 28), transform: `scale(${1 / scale})`, transformOrigin: 'left bottom', whiteSpace: 'nowrap',
        padding: '4px 8px', borderRadius: 'var(--kol-radius-4)', border: '1px solid var(--kol-oq-08)',
        background: 'var(--kol-surface-secondary)', color: 'var(--kol-fg-emphasis)',
        fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))', fontSize: 'var(--kol-ramp-size-u8)', lineHeight: 'var(--kol-ramp-line-height-u8)', fontWeight: 500, letterSpacing: '0.10em',
        pointerEvents: 'none', userSelect: 'none',
      }}
    >
      {label}
    </div>
  )
}
