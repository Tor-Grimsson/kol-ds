import Input from '../atoms/Input.jsx'
import { InputBridge } from './InputGroup.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
import { RowMarks, rowPick } from '../utilities/rowPick.jsx'

/**
 * FieldPair: Two fields on one line. `X 1471 · Y 516` (float-everything W3 row 38, 2026-11-04: the exploration's
 * two-up position fields). Two `Input`s 8 apart, each led by its letter (`prefix`), sharing one `variant` and `size`;
 * the pair fills its row, each field half. A position, a size, a range: any two values that are read together.
 *
 * ONE PAIR (plan-2026-11-29-one-set-fold W2, slots adopted for everyone; kolbox's PropertyRow, Figma 70:12121): two slots,
 * `first` and `second`, then `trailing` (icons or a tag); `fields` fills the two slots with Inputs. THE RAIL'S ONE GRID
 * (plan-2026-11-19-kolbox-whats-left R3.1): the row is a grid on `--kol-field-pair-cols`, the tracks
 * LabeledControlSection kolbox sets for every row it holds: two field columns and two 16 icon columns, 8 apart (in the
 * 240 rail: 76, 76, 16, 16, his design's Stroke row, 149:26890). `first` takes column 1 (`span`: columns 1 and 2, a
 * row of one field), `second` column 2, `trailing` the icon columns from the right, so a lone icon sits on the last and
 * a pair on both. Outside a section the tracks are the theme's `--kol-field-pair-cols` (unset: two equal columns, and
 * the trailing's own width after them when there is one; kolbox always keeps that third column). Each control fills its
 * cell. It draws nothing of its own; the wrapper carries `data-property-row`.
 * Their old theme branches are in `_tmp/2026-11-29-one-set-fold/`.
 *
 * @param {Array}  fields   deprecated: two fields alone are an `InputGroup variant="linked" link={false}`
 * @param {'filled'|'outline'} [variant]  passed to both `fields` Inputs
 * @param {'xs'|'sm'|'md'|'lg'} [size]  passed to both
 * @param {ReactNode} [first]  the left cell (in place of `fields[0]`)
 * @param {ReactNode} [second]  the right cell (in place of `fields[1]`)
 * @param {ReactNode} [trailing]  the icon columns
 * @param {boolean} [span]  `first` spans both field columns
 * @param {'center'|'start'} [align]  `start`: the cells stand at the row's top and `trailing` centres on a control of this `size`, for a row whose first cell is taller than a field (Figma's auto layout row: the nine-dot box, the gap and its settings icon level with the box's top)
 * @param {'own'} [columns]  `own`: two equal columns, and with `trailing` a third as wide as what is in it, in place of the rail's grid
 * @param {boolean} [link]  a bridge between the two fields, as width and height while the ratio is kept
 * @param {boolean} [selected]  the row is picked: a wash behind it, out to the rail section's edges
 * @param {Function} [onSelect]  a press anywhere on the row
 * @param {Object} [grip]  a grip at the row's left, seen while the pointer is on it: `{ label, onPointerDown, onMove }` as ButtonGrip's, `dragging` while this row is dragged, `drop` (`'before'` or `'after'`) where the dragged row would land; with `usePointerSort`
 * @param {string} [className]
 */
export default function FieldPair({ fields = [], variant, size, first, second, trailing, span = false, columns, align = 'center', link = false, selected, onSelect, grip, className = '', ...rest }) {
  if (fields.length) warnOnce('FieldPair:fields', 'FieldPair: two `fields` are now <InputGroup variant="linked" link={false}> with two Inputs')
  const field = (f, i) => f && <Input key={f.key ?? f.prefix ?? i} variant={variant} size={size} width="100%" className="flex-1 min-w-0" {...f} />
  const one = first ?? field(fields[0], 0)
  const two = second ?? field(fields[1], 1)
  const cols = trailing ? 'minmax(0,1fr) minmax(0,1fr) auto' : 'minmax(0,1fr) minmax(0,1fr)'
  const pick = rowPick({ selected, onSelect, grip })
  const top = align === 'start'
  return (
    <div {...rest} {...pick.props} className={`grid min-w-0 ${top ? 'items-start' : 'items-center'} gap-2 ${pick.className} ${className}`.trim()} style={{ gridTemplateColumns: columns === 'own' ? cols : `var(--kol-kolbox-row-cols, var(--kol-field-pair-cols, ${cols}))`, ...rest.style }} data-property-row>
      <RowMarks grip={grip} />
      <div className={`relative flex min-w-0 ${span ? 'col-span-2' : ''}`}>{one}{link && !span && <InputBridge className="absolute top-1/2 left-full -translate-y-1/2" />}</div>
      {!span && <div className="flex min-w-0">{two}</div>}
      {trailing && <div className="col-start-3 -col-end-1 flex items-center justify-end gap-2" style={top ? { height: `var(--kol-ctl-${size || 'md'})` } : undefined}>{trailing}</div>}
    </div>
  )
}
