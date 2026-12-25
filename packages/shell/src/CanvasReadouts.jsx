import { ButtonBase } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: atom — readout lines on the canvas: a glyph and a float type role, no box */

const PRESS = 'inline-flex items-center border-0 bg-transparent p-0 text-oq-64 [--kol-press-hover-bg:transparent] [--kol-press-hover-fg:var(--kol-oq-96)]'

/**
 * SelectionMeasure — The outline around a selected object. With its name above and its size below.
 *
 * With a size it has eight handles; without one, four small corners, as on a selected row.
 *
 * @param {number|string} [width]  the width in the size under the outline
 * @param {number|string} [height]  the height in the size under the outline
 * @param {string} [label]  the object's name, above the outline
 * @param {ReactNode} children  the selected thing
 * @param {string} [className]  on the wrapper
 */
export function SelectionMeasure({ width, height, label, children, className = '' }) {
  const measure = width != null || height != null
  const handle = `absolute ${measure ? 'size-1.5 -m-[3px]' : 'size-1 -m-0.5'} bg-[var(--kol-surface-on-primary)]`
  const spots = measure
    ? ['top-0 left-0', 'top-0 left-full', 'top-full left-0', 'top-full left-full', 'top-0 left-1/2', 'top-full left-1/2', 'top-1/2 left-0', 'top-1/2 left-full']
    : ['top-0 left-0', 'top-0 left-full', 'top-full left-0', 'top-full left-full']
  return (
    <div className={`kol-selection-measure relative inline-block ${className}`.trim()}>
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[0_0_0_1px_var(--kol-oq-64)]">
        {spots.map((at) => <span key={at} className={`${handle} ${at}`} />)}
      </div>
      {label && <span className="kol-app-label text-oq-64 absolute left-0 bottom-full mb-2 whitespace-nowrap">{label}</span>}
      {(width != null || height != null) && <span className="kol-app-ruler text-emphasis absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap px-2 py-1 rounded-[var(--kol-app-list-r)] bg-oq-08">{width} × {height}</span>}
    </div>
  )
}
