import { Button, Tooltip } from '@kolkrabbi/kol-component'

/* THE SLOT'S MOVE KEYS, from kol-fxr's `src/monitor/rack/RackView.jsx` (`ArrowOverlay`, `ChevronButton`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.3). Where a module may go (the neighbours, the free room above and below) stays the
 * consumer's: a key shows only when its handler is given. Lay it inside a `RackSlot` with `overflow`. */

function SlotKey({ icon, onClick, title }) {
  return (
    <Tooltip label={title} triggerClassName="inline-flex shrink-0">
      <Button tone="outline" size="xs" iconOnly={icon} iconSize={10} aria-label={title} onClick={onClick} />
    </Tooltip>
  )
}

/**
 * RackSlotArrows — The four move keys on a rack slot's edges. Each key sits on its edge, a quarter of it outside the
 * panel; a key without a handler is not drawn, and with none the part draws nothing.
 *
 * @param {Function} onLeft   move the module left
 * @param {Function} onRight  move it right
 * @param {Function} onUp     move it up a row
 * @param {Function} onDown   move it down a row
 * @param {{left:string, right:string, up:string, down:string}} labels  each key's name, for its tooltip and screen readers
 */
export default function RackSlotArrows({ onLeft, onRight, onUp, onDown, labels = {} }) {
  if (!onLeft && !onRight && !onUp && !onDown) return null
  const base = { position: 'absolute', zIndex: 3, pointerEvents: 'auto' }
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
      {onLeft && (
        <div style={{ ...base, left: 0, top: '50%', transform: 'translate(-25%, -50%)' }}>
          <SlotKey icon="chevron-left" onClick={onLeft} title={labels.left} />
        </div>
      )}
      {onRight && (
        <div style={{ ...base, right: 0, top: '50%', transform: 'translate(25%, -50%)' }}>
          <SlotKey icon="chevron-right" onClick={onRight} title={labels.right} />
        </div>
      )}
      {onUp && (
        <div style={{ ...base, top: 0, left: '50%', transform: 'translate(-50%, -25%)' }}>
          <SlotKey icon="chevron-up" onClick={onUp} title={labels.up} />
        </div>
      )}
      {onDown && (
        <div style={{ ...base, bottom: 0, left: '50%', transform: 'translate(-50%, 25%)' }}>
          <SlotKey icon="chevron-down" onClick={onDown} title={labels.down} />
        </div>
      )}
    </div>
  )
}
