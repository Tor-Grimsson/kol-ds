import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: atom — one control, the grip glyph */

/* the box's least height on the control ladder; the grip stretches to its row */
const MIN_H = {
  xs: 'min-h-[var(--kol-ctl-xs)]',
  sm: 'min-h-[var(--kol-ctl-sm)]',
  md: 'min-h-[var(--kol-ctl-md)]',
  lg: 'min-h-[var(--kol-ctl-lg)]',
}

/**
 * ButtonGrip — The handle a row is reordered by. The handle a row is reordered by (ButtonGripPart, kol-fxr 2026-12-03, his answer: the grip stands). A button
 * 20 wide by its row's height, your icons' `drag-handle` at 12, no ground; the host starts its drag from `onPointerDown`
 * (with `usePointerSort`, exported beside it) and ArrowUp and ArrowDown call `onMove(-1)` and `onMove(1)`. A press never
 * reaches the row (it would select it). StepList's rows draw it, so there is one grip.
 *
 * The ink a theme may set: `--kol-button-grip-ink` (unset oq-48; kolbox oq-64), the ink on hover, the accent's 1px focus line.
 *
 * @param {string} label  its name ("Reorder step 3")
 * @param {(e: PointerEvent) => void} [onPointerDown]  the host starts its drag
 * @param {(delta: -1|1) => void} [onMove]  ArrowUp and ArrowDown
 * @param {'xs'|'sm'|'md'|'lg'} [size]  the box's least height on the control ladder; unset, it is its row's height alone
 *   (so StepList's rows keep theirs); the glyph is 12 at every size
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
