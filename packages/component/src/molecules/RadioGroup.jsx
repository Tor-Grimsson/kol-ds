import { useId } from 'react'

/**
 * RadioGroup — A set of choices where only one can be picked.
 *
 * @param {Array}     options           strings, or `{ value, label, description, disabled }`
 * @param {string}    [value]           the picked value
 * @param {Function}  onChange          `(value) => void`
 * @param {string}    [name]            the form name of the group; one is made when it is left out
 * @param {boolean}   [disabled=false]  nothing can be picked
 * @param {boolean}   [invalid=false]   the marks in the error color, for a choice that must be made
 * @param {string}    [aria-label]      its name, when no label is around it
 * @param {string}    [className]       extra classes
 */
export default function RadioGroup({
  options = [],
  value,
  onChange,
  name,
  disabled = false,
  invalid = false,
  className = '',
  ...props
}) {
  const own = useId()
  const group = name ?? own
  return (
    <div role="radiogroup" aria-invalid={invalid || undefined} aria-disabled={disabled || undefined} className={`flex flex-col gap-3 ${className}`.trim()} {...props}>
      {options.map((opt) => {
        const o = typeof opt === 'object' ? opt : { value: opt, label: opt }
        const on = String(o.value) === String(value)
        const off = disabled || o.disabled
        return (
          <label key={o.value} className={['kol-radio', on && 'is-active', invalid && 'is-invalid', off && 'is-disabled'].filter(Boolean).join(' ')}>
            <input type="radio" name={group} value={o.value} checked={on} disabled={off} onChange={() => onChange?.(o.value)} />
            <span className="kol-radio-mark" aria-hidden="true" />
            <span className="kol-field-words">
              <span className="kol-field-label select-none">{o.label}</span>
              {o.description != null && <span className="kol-field-description select-none">{o.description}</span>}
            </span>
          </label>
        )
      })}
    </div>
  )
}
