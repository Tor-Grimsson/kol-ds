/**
 * ModuleUnit: Several modules closed into one card. A group of modules closed into one card on a canvas: its name over a
 * dashed outline. You lay the modules' shown parts over it, each in a `ModuleFrame variant="outline" compact`. A cable to a
 * part that is not shown ends at the anchor on that side (`data-unit-anchor` `in` or `out`). A phone's touch sizes leave it alone (`data-density="desk"`). From kol-monitor's open field.
 *
 * @param {string}   id        the unit's id, on the card as `data-unit-card`
 * @param {string}   label     the unit's name
 * @param {number}   count     how many modules are in it
 * @param {number}   x         the card's left, in the canvas (default 0)
 * @param {number}   y         the card's top (default 0)
 * @param {number}   width     the outline's width
 * @param {number}   height    the outline's height
 * @param {boolean}  selected  the outline is lit
 * @param {Function} onGrab    `(event) => void`, a press on the name, which is what the unit is dragged by
 * @param {Function} onEnter   a double press on the name opens the unit
 * @param {ReactNode} children inside the outline
 */
export default function ModuleUnit({ id, label, count, x = 0, y = 0, width, height, selected = false, onGrab, onEnter, children }) {
  return (
    <div data-unit-card={id} data-density="desk" className="absolute flex select-none flex-col gap-1.5" style={{ left: x, top: y }}>
      <div className="flex h-4 items-center gap-1.5 px-0.5">
        <span data-unit-handle onPointerDown={onGrab} onDoubleClick={onEnter} className="kol-hw-name kol-hw-name--unit flex-1 cursor-grab touch-none whitespace-nowrap">{label}</span>
        {count != null && <span className="kol-hw-word kol-hw-word--quiet tabular-nums">{count}</span>}
      </div>
      <div className={`kol-hw-outline kol-hw-outline--unit relative ${selected ? 'is-selected' : ''}`.trim()} style={{ width, height }}>
        <span data-unit-anchor="in" className="absolute top-1/2 left-0 size-px" />
        <span data-unit-anchor="out" className="absolute top-1/2 right-0 size-px" />
        {children}
      </div>
    </div>
  )
}
