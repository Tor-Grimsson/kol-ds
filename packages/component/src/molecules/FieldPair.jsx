import Input from '../atoms/Input.jsx'

/**
 * FieldPair — Two fields on one line. `X 1471 · Y 516` (float-everything W3 row 38, 2026-11-04 — the exploration's
 * two-up position fields). Two `Input`s 8 apart, each led by its letter (`prefix`), sharing one `variant` and `size`;
 * the pair fills its row, each field half. A position, a size, a range — any two values that are read together.
 *
 * ONE PAIR (plan-2026-11-29-one-set-fold W2, slots adopted for everyone; kolbox's PropertyRow, Figma 70:12121): two slots,
 * `first` and `second`, then `trailing` (icons or a tag); `fields` fills the two slots with Inputs. THE RAIL'S ONE GRID
 * (plan-2026-11-19-kolbox-whats-left R3.1): the row is a grid on `--kol-field-pair-cols`, the tracks
 * LabeledControlSection kolbox sets for every row it holds: two field columns and two 16 icon columns, 8 apart (in the
 * 240 rail: 76, 76, 16, 16, his design's Stroke row, 149:26890). `first` takes column 1 (`span`: columns 1 and 2, a
 * row of one field), `second` column 2, `trailing` the icon columns from the right, so a lone icon sits on the last and
 * a pair on both. Outside a section the tracks are the theme's `--kol-field-pair-cols` (unset: two equal columns, and
 * the trailing's own width after them when there is one; kolbox always keeps that third column). Each control fills its
 * cell. It draws nothing of its own; the wrapper carries `data-property-row`. `variant="kolbox"` and `variant="folio"`
 * are accepted and do nothing (their branches are in `_tmp/2026-11-29-one-set-fold/`; folio's own fields are two Inputs).
 *
 * @param {Array}  fields   two Input prop sets — `[{ prefix: 'X', value, onChange, ... }, { prefix: 'Y', ... }]`
 * @param {'filled'|'outline'} [variant]  passed to both `fields` Inputs
 * @param {'sm'|'md'|'lg'} [size]  passed to both
 * @param {ReactNode} [first]  the left cell (in place of `fields[0]`)
 * @param {ReactNode} [second]  the right cell (in place of `fields[1]`)
 * @param {ReactNode} [trailing]  the icon columns
 * @param {boolean} [span]  `first` spans both field columns
 * @param {string} [className]
 */
/* retirement alias (plan-2026-11-29-one-set-fold W6; drop `--kol-kolbox-row-cols` after 2026-12-29): a host that still sets
   the old row-columns name on its own element (kol-fxr's LabeledControlSection) is read first, as before */
export default function FieldPair({ fields = [], variant, size, first, second, trailing, span = false, className = '', ...rest }) {
  const field = (f, i) => f && <Input key={f.key ?? f.prefix ?? i} variant={variant} size={size} width="100%" className="flex-1 min-w-0" {...f} />
  const one = first ?? field(fields[0], 0)
  const two = second ?? field(fields[1], 1)
  const cols = trailing ? 'minmax(0,1fr) minmax(0,1fr) auto' : 'minmax(0,1fr) minmax(0,1fr)'
  return (
    <div {...rest} className={`grid min-w-0 items-center gap-2 ${className}`.trim()} style={{ gridTemplateColumns: `var(--kol-kolbox-row-cols, var(--kol-field-pair-cols, ${cols}))`, ...rest.style }} data-property-row>
      <div className={`flex min-w-0 ${span ? 'col-span-2' : ''}`}>{one}</div>
      {!span && <div className="flex min-w-0">{two}</div>}
      {trailing && <div className="col-start-3 -col-end-1 flex items-center justify-end gap-2">{trailing}</div>}
    </div>
  )
}
