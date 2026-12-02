import React from 'react'

/* `variant="media"` (ContentFiltersCollection, kol-r2b2 2026-08-27): inside a
 * media frame the unchecked hairline vanished over a photo; this variant's
 * UNCHECKED box carries the media control's solid plate (`--kol-oq-12`) so it
 * reads over any image. Checked stays the white plate + black check.
 * ONE CHECKBOX, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2 run 2): the box, its line and fill, the check and,
 * with no label, the hit box are `--kol-check-*` (kol-theme kol-components-atoms.css, Toggle Checkbox); the default theme
 * leaves them unset, `data-theme-variant="kolbox"` sets kolbox's (a 16 box at radius 4 in a 24 hit box, unchecked the
 * field with the oq-24 line, checked the accent with the check in the on-accent ink). `variant="kolbox"` is accepted and
 * draws the default checkbox (its branch is in `_tmp/2026-11-29-one-set-fold/`); with no `label`, name it with
 * `aria-label`. */
const VARIANT_CLASS = { media: 'toggle-checkbox--media' }
const ToggleCheckbox = ({
  label,
  checked = false,
  onChange,
  variant = 'default',
  className = '',
  hint,
  accent,
  'aria-label': ariaLabel,
  ...props
}) => {
  if (accent === 'secondary') props['data-accent'] = accent
  const handleChange = (event) => {
    const next = event.target.checked
    if (onChange) onChange(next)
  }

  return (
    <label
      className={`toggle-checkbox ${VARIANT_CLASS[variant] ?? ''} ${checked ? 'is-active' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      {...props}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        aria-label={ariaLabel}
      />
      <span className="toggle-checkbox-indicator" aria-hidden="true">
        <svg viewBox="0 0 12 9" width="12" height="9">
          <polyline points="1 5 4 8 11 1" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`toggle-checkbox-label kol-helper-12 tracking-[0.08em]`}>
        {label}
        {hint ? <span className={`ml-2 opacity-60 tracking-normal kol-helper-10`}>{hint}</span> : null}
      </span>
    </label>
  )
}

export default ToggleCheckbox
