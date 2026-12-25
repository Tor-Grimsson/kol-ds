import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: atom — one control, the grip glyph */

const MIN_H = {
  xs: 'min-h-[var(--kol-size-xs)]',
  sm: 'min-h-[var(--kol-size-sm)]',
  md: 'min-h-[var(--kol-size-md)]',
  lg: 'min-h-[var(--kol-size-lg)]',
}

/**
 * ButtonGrip — The handle a row is dragged by. The handle a row is dragged by to put it in order.
 *
 * Start the drag from `onPointerDown`, with `usePointerSort`. The arrow keys move the row one place.
 *
 * @param {string} label  its name, "Reorder step 3"
 * @param {(e: PointerEvent) => void} [onPointerDown]  start your drag here
 * @param {(delta: -1|1) => void} [onMove]  Arrow Up and Arrow Down
 * @param {'xs'|'sm'|'md'|'lg'} [size]  the least height; unset, the row's height
 */
export default function ButtonGrip({ label, onPointerDown, onMove, size, className = '', ...rest }) {
  const onKeyDown = (e) => {
    const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (!d || !onMove) return
    e.preventDefault()
    e.stopPropagation()
    onMove(d)
  }
  return (
    <button type="button" aria-label={label} onPointerDown={onPointerDown} onKeyDown={onKeyDown} onClick={(e) => e.stopPropagation()}
      className={`kol-button-grip inline-flex w-5 shrink-0 self-stretch ${MIN_H[size] ?? ''} cursor-grab touch-none items-center justify-center border-0 bg-transparent p-0 text-[var(--kol-button-grip-ink,var(--kol-oq-48))] outline-none hover:text-[var(--kol-surface-on-primary)] focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-[var(--kol-accent-primary)] active:cursor-grabbing ${className}`.trim()}
      {...rest}>
      <IconLoader name="drag-handle" size={12} />
    </button>
  )
}
