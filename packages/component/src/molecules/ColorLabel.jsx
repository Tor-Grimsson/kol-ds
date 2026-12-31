import { IconLoader } from '@kolkrabbi/kol-icons'
import { QUIET } from '../atoms/Rating.jsx'
import { Menu, MenuTrigger } from './Menu.jsx'
import Swatch from './Swatch.jsx'

const COLOR_LABELS = [
  { value: 'red', label: 'Red', color: 'var(--kol-palette-red)' },
  { value: 'yellow', label: 'Yellow', color: 'var(--kol-palette-yellow)' },
  { value: 'green', label: 'Green', color: 'var(--kol-palette-green)' },
  { value: 'blue', label: 'Blue', color: 'var(--kol-palette-blue)' },
  { value: 'purple', label: 'Purple', color: 'var(--kol-palette-purple)' },
]
const NONE = { value: null, label: 'None' }

const dot = (color) => (
  <span className="inline-flex size-4 shrink-0 items-center justify-center">
    {color ? <Swatch hex={color} size={8} radius="full" /> : <IconLoader name="circle" size={12} className="text-oq-32" />}
  </span>
)

/**
 * ColorLabel: One color of five on a file, or none. A dot that opens a menu of the colors.
 *
 * @param {'red'|'yellow'|'green'|'blue'|'purple'|null} [value=null]  the label
 * @param {Function} [onChange]                  `(value) => void`, null for none
 * @param {boolean}  [quiet=false]               with no label, hidden until the `group` round it is pointed at, focused or selected; pass `false` to force it shown
 * @param {boolean}  [readOnly=false]            shows the dot and opens nothing; draws nothing with no label
 * @param {boolean}  [disabled=false]            cannot be opened
 * @param {string}   [aria-label='Color label']  its name
 * @param {string}   [className]                 extra classes
 */
export default function ColorLabel({ value = null, onChange, quiet = false, readOnly = false, disabled = false, 'aria-label': label = 'Color label', className = '' }) {
  const on = COLOR_LABELS.find((l) => l.value === value) ?? NONE
  const name = `${label}, ${on.label}`
  if (readOnly) return on.color ? <span role="img" aria-label={name} className={`inline-flex h-6 shrink-0 items-center ${className}`.trim()}>{dot(on.color)}</span> : null
  return (
    <span className={`inline-flex shrink-0 ${quiet && !on.color ? `${QUIET} has-aria-expanded:opacity-100` : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      <Menu aria-label={label}
        items={[...COLOR_LABELS, NONE].map((l) => ({ key: l.label, label: l.label, icon: dot(l.color), type: 'radio', checked: l === on, closeOnSelect: true, onClick: () => onChange?.(l.value) }))}
        trigger={({ open, props }) => <MenuTrigger open={open} iconOnly="circle" iconComponent={dot(on.color)} aria-label={name} disabled={disabled} {...props} />} />
    </span>
  )
}
