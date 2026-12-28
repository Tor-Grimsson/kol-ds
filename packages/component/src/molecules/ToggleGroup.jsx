import ButtonBase from '../atoms/ButtonBase.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { warnOnce } from '../atoms/buttonOldNames.jsx'

const STEP = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }

/**
 * ToggleGroup: A choice that stays on: one, or several.
 *
 * @param {Array}                            options              `{ value, label, icon, ariaLabel, disabled }` for each; with no `label` the icon is alone and `ariaLabel` is its tooltip
 * @param {string|Array}                     value                the one that is on, or a list of them in `multiple`
 * @param {Function}                         onChange             `(value) => void`
 * @param {'primary'|'outline'|'joined'|'icons'|'multiple'|'segmented'} [variant='primary']  one on, lighter than the bar; one on, darker with a line; one on, as joined buttons; the same with only its icon lit; several on, as joined buttons; or one on, a raised chip in a lined well, every option an equal share
 * @param {'xs'|'sm'|'md'|'lg'}              [size='xs']          24, 28, 32 or 40 high
 * @param {boolean}                          [vertical=false]     the buttons stand in a column
 * @param {boolean}                          [disabled=false]     none can be pressed
 * @param {string}                           ariaLabel            the name of the group
 * @param {string}                           [className]          extra classes; `w-full` shares the width between the buttons
 */
export default function ToggleGroup({ options = [], value, onChange, variant = 'primary', size = 'xs', vertical = false, disabled = false, ariaLabel, className = '', multiple, track, icons }) {
  if (multiple != null) warnOnce('ToggleGroup:multiple', 'ToggleGroup: multiple is now variant="multiple"')
  if (track != null) warnOnce('ToggleGroup:track', 'ToggleGroup: track is now the only look of a single choice; leave it out')
  if (icons != null) warnOnce('ToggleGroup:icons', 'ToggleGroup: icons is now variant="icons"')
  const look = multiple ? 'multiple' : icons ? 'icons' : variant
  const several = look === 'multiple'
  const segmented = look === 'segmented'
  const wide = /(^|\s)w-full(\s|$)/.test(className)
  const isOn = (v) => (several ? (value ?? []).includes(v) : v === value)
  const press = (v) => {
    if (!several) return onChange?.(v)
    return onChange?.(isOn(v) ? value.filter((x) => x !== v) : [...(value ?? []), v])
  }
  const onKeyDown = (e) => {
    const step = STEP[e.key]
    if (!step) return
    const cells = [...e.currentTarget.querySelectorAll('button:not(:disabled)')]
    const at = cells.indexOf(document.activeElement)
    if (at < 0) return
    e.preventDefault()
    cells[(at + step + cells.length) % cells.length].focus()
  }
  return (
    <div role="group" aria-label={ariaLabel} onKeyDown={onKeyDown}
      className={`kol-toggle-group kol-toggle-group--${several ? 'joined' : look === 'icons' ? 'joined kol-toggle-group--icons' : look} kol-toggle-group-${size} ${vertical ? 'kol-toggle-group--vertical' : ''} ${segmented ? `${wide ? 'grid' : 'inline-grid'} ${vertical ? '' : 'grid-flow-col auto-cols-fr'}` : `${vertical ? 'flex-col' : ''} ${wide ? 'flex' : 'inline-flex'}`} ${className}`.replace(/\s+/g, ' ').trim()}>
      {options.map((o) => {
        const cell = (
          <ButtonBase key={o.value} hover={false} aria-pressed={isOn(o.value)} aria-label={o.ariaLabel} disabled={disabled || o.disabled} onClick={() => press(o.value)}
            className={`kol-toggle-group-cell ${o.label == null ? 'is-icon' : o.icon ? 'has-icon' : ''} ${wide && !vertical ? 'min-w-0 flex-1' : 'grow'}`}>
            {o.icon && <IconLoader name={o.icon} size={`var(--kol-glyph-${o.label == null ? 'solo' : 'adj'}-${size})`} />}{o.label}
          </ButtonBase>
        )
        return typeof o.label !== 'string' && o.ariaLabel ? <Tooltip asChild key={o.value} label={o.ariaLabel}>{cell}</Tooltip> : cell
      })}
    </div>
  )
}
