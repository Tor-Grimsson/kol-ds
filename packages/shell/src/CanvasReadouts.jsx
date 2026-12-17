import { ButtonBase } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: atom — readout lines on the canvas: a glyph and a float type role, no box */

const PRESS = 'inline-flex items-center border-0 bg-transparent p-0 text-oq-64 [--kol-press-hover-bg:transparent] [--kol-press-hover-fg:var(--kol-oq-96)]'

/**
 * ZoomReadout — The canvas zoom, with a menu to pick one and a button to fit.
 *
 * @param {string} value  the zoom as it reads, "58.3%"
 * @param {Function} [onMenu]  the value pressed; you open the menu. Unset, no arrow
 * @param {Function} [onFit]  the fit button pressed. Unset, no button
 * @param {string} [className]  on the wrapper
 */
export function ZoomReadout({ value, onMenu, onFit, className = '' }) {
  return (
    <div className={`kol-zoom-readout inline-flex items-center gap-3 ${className}`.trim()}>
      <ButtonBase onClick={onMenu} aria-haspopup={onMenu ? 'menu' : undefined} className={`${PRESS} kol-app-timecode gap-3`}>
        {value}
        {onMenu && <IconLoader name="chevron-down" size="var(--kol-app-chev-sm)" />}
      </ButtonBase>
      {onFit && <ButtonBase icon="maximize" onClick={onFit} aria-label="Fit" className={PRESS} />}
    </div>
  )
}

/**
 * SceneBreadcrumb — The scene's name and meta on the canvas. The scene's line on the canvas (float-everything W5 row 74, 2026-11-04): the scene glyph, its name
 * (`kol-app-label`, oq-64), a slash and the technical meta in `kol-app-ruler` (oq-48). The exploration's
 * `Scene breadcrumb` (style-float--kol-ds-ui 9:8983).
 *
 * @param {string} icon  the glyph (default `video`)
 * @param {string} name  the scene ("Scene 01")
 * @param {string} meta  the readout ("1920 × 1080 · 30 fps · 12 s")
 * @param {string} className
 */
export function SceneBreadcrumb({ icon = 'video', name, meta, className = '' }) {
  return (
    <div className={`kol-scene-breadcrumb inline-flex items-center gap-3 ${className}`.trim()}>
      <IconLoader name={icon} size={16} className="text-oq-64" />
      <span className="kol-app-label text-oq-64">{name}</span>
      {meta && <span className="kol-app-label text-oq-48">/</span>}
      {meta && <span className="kol-app-ruler text-oq-48">{meta}</span>}
    </div>
  )
}

/**
 * SelectionMeasure — The outline around a selected object, with its name above and its size below.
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
