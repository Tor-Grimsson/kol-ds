import ButtonGrip from '../atoms/ButtonGrip.jsx'

/** RowMarks: The grip and drop line of a row. `grip` is ButtonGrip's `{ label, onPointerDown, onMove }`, with `drop` (`'before'` or `'after'`) where a dragged row would land. The row it stands in carries `rowPick`'s classes. */
export function RowMarks({ grip }) {
  if (!grip) return null
  const { drop, dragging, ...rest } = grip // eslint-disable-line no-unused-vars
  return (
    <>
      {drop && <span aria-hidden="true" className={`absolute -right-2 -left-4 h-px bg-accent-primary ${drop === 'after' ? '-bottom-1' : '-top-1'}`} />}
      <ButtonGrip {...rest} className="absolute top-0 -left-4 h-full w-4! opacity-0 group-hover/pick:opacity-100 focus-visible:opacity-100" />
    </>
  )
}

/** rowPick: the classes and props of a row that can be picked and dragged; with none of `selected`, `onSelect` and `grip` it adds nothing. The wash reaches 16 to the left and 8 to the right, a rail section's own padding. */
export function rowPick({ selected, onSelect, grip }) {
  if (selected === undefined && !onSelect && !grip) return { className: '', props: {} }
  return {
    className: `group/pick relative isolate before:pointer-events-none before:absolute before:-inset-y-1 before:-right-2 before:-left-4 before:-z-10 data-picked:before:bg-accent-tint ${grip?.dragging ? 'opacity-40' : ''}`.trim(),
    props: { 'data-pick-row': '', 'data-picked': selected ? '' : undefined, onPointerDownCapture: onSelect ? () => onSelect() : undefined },
  }
}

/**
 * RowPickGroup: Several rows picked and dragged as one. One wash behind them all, and a press between them picks them too.
 *
 * The rows in it take no `selected`, `onSelect` or `grip` of their own.
 *
 * @param {ReactNode} children         the rows, 8 apart
 * @param {boolean}   [selected]       the group is picked: a wash behind it, out to the rail section's edges
 * @param {Function}  [onSelect]       a press anywhere in the group
 * @param {Object}    [grip]           one grip at the group's left, seen on hover and on focus: FieldPair's `{ label, onPointerDown, onMove, dragging, drop }`, with `usePointerSort`
 * @param {string}    [className]      extra classes
 */
export function RowPickGroup({ selected, onSelect, grip, className = '', children, ...rest }) {
  const pick = rowPick({ selected, onSelect, grip })
  return (
    <div {...rest} {...pick.props} className={`flex min-w-0 flex-col gap-2 ${pick.className} ${className}`.trim()}>
      <RowMarks grip={grip} />
      {children}
    </div>
  )
}
