import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { TabsTrack } from './TabsRow.jsx'

const ICONS_H = { sm: 'var(--kol-ctl-28)', md: 'var(--kol-ctl-32)', lg: 'var(--kol-ctl-40)' }
const STEP = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }

/**
 * ToggleGroup — Joined buttons where one stays on, or several.
 *
 * @param {Array}                     options           `{ value, label, icon, ariaLabel, disabled }` for each; with no `label` the icon is alone and `ariaLabel` is its tooltip
 * @param {string|Array}              value             the one that is on, or a list of them when `multiple`
 * @param {Function}                  onChange          `(value) => void`
 * @param {boolean}                   [multiple=false]  several can be on at once
 * @param {'xs'|'sm'|'md'|'lg'}       [size='xs']       24, 28, 32 or 40 high
 * @param {boolean}                   [vertical=false]  the buttons stand in a column
 * @param {boolean}                   [track=false]     one bar with the one that is on lit inside it, as in a tool's rail
 * @param {boolean}                   [icons=false]     icon buttons joined in one outlined group, a line between them, as ButtonGroup's `joined` `icons`
 * @param {boolean}                   [disabled=false]  none can be pressed
 * @param {string}                    ariaLabel         the name of the group
 * @param {string}                    [className]       extra classes; `w-full` shares the width between the buttons
 */
export default function ToggleGroup({ options = [], value, onChange, multiple = false, size = 'xs', vertical = false, track = false, icons = false, disabled = false, ariaLabel, className = '' }) {
  const wide = /(^|\s)w-full(\s|$)/.test(className)
  if (track) {
    return (
      <TabsTrack choice fill={wide} size={size === 'md' || size === 'lg' ? 'md' : 'sm'} value={value} onChange={onChange} ariaLabel={ariaLabel} className={className}
        tabs={options.map((o) => ({ ...o, disabled: disabled || o.disabled, label: o.label ?? <IconLoader name={o.icon} size={16} /> }))} />
    )
  }
  const isOn = (v) => (multiple ? (value ?? []).includes(v) : v === value)
  const press = (v) => {
    if (!multiple) return onChange?.(v)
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
  if (icons) {
    return (
      <div role="group" aria-label={ariaLabel} onKeyDown={onKeyDown} style={ICONS_H[size] ? { '--kol-btn-group-h': ICONS_H[size] } : undefined}
        className={`kol-btn-group--icons inline-flex shrink-0 overflow-hidden ${className}`.trim()}>
        {options.map((o) => (
          <Button key={o.value} iconOnly={o.icon} size={size} pressed={isOn(o.value)} disabled={disabled || o.disabled} aria-label={o.ariaLabel} onClick={() => press(o.value)} />
        ))}
      </div>
    )
  }
  return (
    <div role="group" aria-label={ariaLabel} onKeyDown={onKeyDown}
      className={`kol-toggle-group ${vertical ? 'kol-toggle-group--vertical flex-col' : ''} ${wide ? 'flex' : 'inline-flex'} ${className}`.replace(/\s+/g, ' ').trim()}>
      {options.map((o) => (
        <Button key={o.value} variant="tab-filled" size={size} pressed={isOn(o.value)} disabled={disabled || o.disabled} aria-label={o.ariaLabel} onClick={() => press(o.value)}
          className={wide && !vertical ? 'min-w-0 flex-1!' : ''}
          {...(o.label == null ? { iconOnly: o.icon } : { iconLeft: o.icon, children: o.label })} />
      ))}
    </div>
  )
}
