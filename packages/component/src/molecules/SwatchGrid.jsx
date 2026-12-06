/* taxonomy-ok: molecule — a listbox of swatches, the current one ringed */

/**
 * SwatchGrid — A grid of swatches to pick one color. Pick one color from a grid of swatches (plan-2026-11-18-kolbox-system W31.2 batch 4, 2026-11-18;
 * kolbox's, the swatches under "On this page" in its color popover). Squares at radius 2, 8 across, 8 apart; each ringed
 * by a 1px oq-24 line inside it, the current one by a 2px accent ring 1 off the secondary surface. A listbox of options,
 * each named by its color. Its one look. Input.
 *
 * @param {string[]} colors     any CSS colors
 * @param {string}   [value]    the current one
 * @param {Function} [onChange] `(color)`
 * @param {string}   [className]
 * @param {React.ReactNode} [children] the caller's own swatches (`ColorSwatch`) instead of `colors`: a row of them, 8 apart,
 *   wrapping, a group named by `aria-label`; `colors`, `value` and `onChange` are not read. Was `variant="kolbox"` with
 *   children and `variant="folio"`; one row now (plan-2026-11-29-one-set-fold W2 run 3, the branches in
 *   _tmp/2026-11-29-one-set-fold/). `variant` is accepted and does nothing.
 */
export default function SwatchGrid({ colors = [], value, onChange, className = '', children, ...rest }) {
  if (children) return <div role="group" aria-label={rest['aria-label']} className={`flex flex-wrap gap-2 ${className}`.trim()}>{children}</div>
  return (
    <div role="listbox" aria-label="Swatches" className={`grid grid-cols-8 gap-2 ${className}`}>
      {colors.map((c, i) => (
        <button
          key={`${i}-${c}`} /* a page's tokens can resolve to the same color twice */
          type="button"
          role="option"
          aria-label={c}
          aria-selected={c === value}
          onClick={() => onChange?.(c)}
          className={`kol-swatch-grid-cell${c === value ? ' is-current ring-2 ring-offset-1' : ' ring-1 ring-inset'} aspect-square outline-none`}
          style={{ background: c }}
        />
      ))}
    </div>
  )
}
