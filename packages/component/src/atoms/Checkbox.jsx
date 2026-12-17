/**
 * Checkbox — A box to tick.
 *
 * @param {ReactNode}         [label]              the words beside the box
 * @param {ReactNode}         [description]        a line under the label
 * @param {ReactNode}         [hint]               a small note after the label
 * @param {boolean}           [checked=false]      ticked or not
 * @param {Function}          onChange             `(next) => void`
 * @param {boolean}           [disabled=false]     cannot be ticked
 * @param {boolean}           [invalid=false]      the box in the error color, for a box that must be ticked
 * @param {string}            [id]                 the box's id, so a label elsewhere reaches it (Field sets it)
 * @param {'default'|'media'} [variant='default']  `media` is the box on top of a picture
 * @param {string}            [aria-label]         its name, when there is no label
 * @param {string}            [className]          extra classes
 */
export default function Checkbox({
  label,
  description,
  hint,
  checked = false,
  onChange,
  disabled = false,
  invalid = false,
  variant = 'default',
  className = '',
  'aria-label': ariaLabel,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}) {
  const bare = label == null && description == null && hint == null
  const cls = ['toggle-checkbox', variant === 'media' && 'toggle-checkbox--media', bare && 'toggle-checkbox--bare', checked && 'is-active', invalid && 'is-invalid', disabled && 'is-disabled', className].filter(Boolean).join(' ')
  return (
    <label className={cls} {...props}>
      <input type="checkbox" id={id} checked={checked} disabled={disabled} aria-invalid={invalid || ariaInvalid || undefined} aria-describedby={describedBy} aria-label={ariaLabel} onChange={(e) => onChange?.(e.target.checked)} />
      <span className="toggle-checkbox-indicator" aria-hidden="true">
        <svg viewBox="0 0 12 9" width="12" height="9">
          <polyline points="1 5 4 8 11 1" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </svg>
      </span>
      {!bare && (
        <span className="kol-field-words">
          <span className="kol-field-label select-none">
            {label}
            {hint != null && <span className="kol-field-hint">{hint}</span>}
          </span>
          {description != null && <span className="kol-field-description select-none">{description}</span>}
        </span>
      )}
    </label>
  )
}
