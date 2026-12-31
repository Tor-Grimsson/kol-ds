/**
 * Switch: Turns a setting on or off right away.
 *
 * @param {boolean}                     [checked=false]   on or off
 * @param {Function}                    onChange          `(next) => void`
 * @param {Function}                    [onToggle]        the same as `onChange`, kept for older code
 * @param {ReactNode}                   [label]           the words beside the switch
 * @param {ReactNode}                   [description]     a line under the label; the switch moves to the end of the row
 * @param {ReactNode}                   [hint]            a small note after the label
 * @param {boolean}                     [disabled=false]  cannot be changed
 * @param {'bare'|'primary'|'outline'}  [variant='bare']  the switch alone, in a filled box or in a border
 * @param {'xs'|'sm'|'md'|'lg'|'touch'} [size='md']       the size of the switch; `xs` is the small one, `touch` is the phone's
 * @param {string}                      [aria-label]      its name, when there is no label
 * @param {string}                      [className]       extra classes
 */

const LEGACY_VARIANTS = { plain: 'bare', default: 'outline' }

const Switch = ({
  label,
  description,
  hint,
  checked = false,
  onChange,
  onToggle,
  variant = 'bare',
  size = 'md',
  className = '',
  ...props
}) => {
  const handleClick = () => {
    if (onToggle) onToggle(!checked)
    if (onChange) onChange(!checked)
  }

  const resolvedVariant = LEGACY_VARIANTS[variant] || variant
  const bare = label == null && description == null && hint == null

  const button = (
    <button
      type="button"
      className={['toggle-switch', `toggle-switch--${resolvedVariant}`, `toggle-switch--${size}`, bare && className].filter(Boolean).join(' ')}
      data-state={checked ? 'on' : 'off'}
      onClick={handleClick}
      role="switch"
      aria-checked={checked}
      {...props}
    >
      <span className="toggle-switch-indicator" aria-hidden="true" />
    </button>
  )
  if (bare) return button

  const end = description != null
  return (
    <label className={['kol-switch-field', end && 'kol-switch-field--end', props.disabled && 'is-disabled', className].filter(Boolean).join(' ')}>
      {!end && button}
      <span className="kol-field-words">
        <span className="kol-field-label select-none">
          {label}
          {hint != null && <span className="kol-field-hint">{hint}</span>}
        </span>
        {end && <span className="kol-field-description select-none">{description}</span>}
      </span>
      {end && button}
    </label>
  )
}

export default Switch
