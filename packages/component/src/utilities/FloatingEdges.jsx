/**
 * FloatingEdges: The edges and corners you drag to resize, with nothing drawn. It goes in a part that floats, with
 * `useFloating`'s `edges`: `<FloatingEdges {...edges} />`. The part it stands in needs a position of its own.
 *
 * @param {Function} onResize  `(event, handle) => void`, the press that starts the resize
 * @param {string[]} [handles]  which of `n e s w ne nw se sw` resize; all eight when unset
 * @param {number} [hit=6]  how far from an edge the resize pointer starts, in px, inside and outside
 */
const CURSOR = {
  n: 'cursor-ns-resize', s: 'cursor-ns-resize', e: 'cursor-ew-resize', w: 'cursor-ew-resize',
  ne: 'cursor-nesw-resize', sw: 'cursor-nesw-resize', nw: 'cursor-nwse-resize', se: 'cursor-nwse-resize',
}
const HANDLES = Object.keys(CURSOR)

const band = (handle, hit) => ({
  top: handle.includes('s') ? undefined : -hit,
  bottom: handle.includes('n') ? undefined : -hit,
  left: handle.includes('e') ? undefined : -hit,
  right: handle.includes('w') ? undefined : -hit,
  height: /[ns]/.test(handle) ? hit * 2 : undefined,
  width: /[ew]/.test(handle) ? hit * 2 : undefined,
})

export default function FloatingEdges({ onResize, handles = HANDLES, hit = 6 }) {
  return HANDLES.filter((handle) => handles.includes(handle)).map((handle) => (
    <span key={handle} aria-hidden data-floating-edge={handle} onPointerDown={(e) => onResize?.(e, handle)}
      style={band(handle, hit)} className={`absolute z-10 touch-none ${CURSOR[handle]}`} />
  ))
}
