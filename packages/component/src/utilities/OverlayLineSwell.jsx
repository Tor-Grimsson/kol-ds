/* taxonomy-ok: canvas chrome beside SelectionOverlay — fixed accent dots, no KOL part nested */
/**
 * OverlayLineSwell — Line Swell's drag handles on the canvas. Line Swell's drag handles over its canvas, from kol-fxr's `editor/labs/LineSwellHandles.jsx`
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): the solid cut's move and turn, pinch's pole, the gradient's two
 * stops, each a 12 px accent dot fixed to the screen point the host hands in. Draws only: the host maps the board onto
 * the canvas, follows the pointer and writes the controls.
 *
 * @param {Object[]} handles  { id, left, top } screen px, the dot's centre
 * @param {string}   [layerId]  set on each dot as `data-layer-id`, so a press there holds the layer's settings open
 * @param {Function} onPointerDown  (id, event)
 * @param {Function} onPointerMove  (id, event)
 * @param {Function} onPointerUp  (id, event)
 */
export default function OverlayLineSwell({ handles, layerId, onPointerDown, onPointerMove, onPointerUp }) {
  return handles.map((h) => (
    <span key={h.id} data-line-swell-handle={h.id} data-layer-id={layerId} role="slider" aria-label={h.id} tabIndex={-1}
      className="fixed z-30 size-3 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full bg-accent-primary shadow active:cursor-grabbing"
      style={{ left: h.left, top: h.top }}
      onPointerDown={(e) => onPointerDown(h.id, e)}
      onPointerMove={(e) => onPointerMove(h.id, e)}
      onPointerUp={(e) => onPointerUp(h.id, e)} />
  ))
}
