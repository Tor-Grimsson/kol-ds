import MenuDropdown from './MenuDropdown.jsx'
import LabeledControl from './LabeledControl.jsx'

/**
 * ControlsCard — A preview with its controls. A preview with the controls that change it: a menu, then fields or sliders.
 *
 * @param {ReactNode} preview  what the controls change, drawn in its own box
 * @param {Array} [options]  the menu, `[{ value, label }]`; unset, no menu
 * @param {*} [value]  the picked option
 * @param {Function} [onChange]  `(value)` when an option is picked
 * @param {string} [label]  the words over the menu
 * @param {ReactNode} [children]  the fields or sliders under the menu
 * @param {'sm'|'md'} [size='sm']  the labels' and values' text: a tool's, or one step up with nothing under 12
 * @param {boolean} [stacked=false]  the controls in a row over the preview, in place of a column beside it
 * @param {string} [className]  on the card; it takes the width it is given
 */
export default function ControlsCard({ preview, options, value, onChange, label, children, size = 'sm', stacked = false, className = '' }) {
  const menu = options && <MenuDropdown size="xs" className="w-full [--kol-btn-tone-bg:var(--kol-input-bg)]" options={options} value={value} onChange={onChange} ariaLabel={label} />
  return (
    <div className={`flex min-w-0 gap-4 rounded-[var(--kol-radius-12)] bg-ui-field p-4 [--kol-input-bg:var(--kol-page-ground,var(--kol-surface-primary))] ${size === 'md' ? '[--kol-label-size:var(--kol-ramp-size-u6)] [--kol-label-lh:var(--kol-ramp-line-height-u6)] [--kol-ui-value-text:var(--kol-ramp-size-t6)] [--kol-ui-value-text-lh:var(--kol-ramp-line-height-t6)] [--kol-ui-text:var(--kol-ramp-size-t6)] [--kol-ui-text-lh:var(--kol-ramp-line-height-t6)] ' : ''}${stacked ? 'flex-col' : 'flex-col md:flex-row'} ${className}`.trim()}>
      <div className={stacked ? 'flex min-w-0 flex-wrap items-end gap-4' : 'flex min-w-0 shrink-0 flex-col gap-3 md:w-64'}>
        {menu && (label ? <LabeledControl label={label} className={stacked ? 'w-40' : ''}>{menu}</LabeledControl> : <div className={stacked ? 'w-40' : ''}>{menu}</div>)}
        {children}
      </div>
      <div className="flex min-h-40 min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[var(--kol-radius-8)] bg-surface-deep">
        {preview}
      </div>
    </div>
  )
}
