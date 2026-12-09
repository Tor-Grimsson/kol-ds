import React from 'react'

/**
 * ToggleSwitch — An on/off switch. bare by default (2026-07-08 chrome law rewrite).
 *
 *   variant="bare" (default) — label + track, no box
 *   variant="primary"        — filled shell (surface-secondary), button geometry
 *   variant="outline"        — bordered shell (border-ui-line), button geometry
 *   ONE SWITCH, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2 run 2): the track, the knob, its travel and
 *                              colours, the bare switch's hit box and the focus line are `--kol-switch-*` (kol-theme
 *                              kol-components-atoms.css, Toggle Switch); the default theme leaves them unset and draws what
 *                              it always drew, `data-theme-variant="kolbox"` sets kolbox's (a 28 × 16 track, a 12 knob 2 in,
 *                              a 24 hit box 4 in at radius 4, off oq-24 and the ink, on the accent and the on-accent, one
 *                              size). `variant="kolbox"` and `"folio"` are accepted and draw the bare switch (their branches
 *                              are in `_tmp/2026-11-29-one-set-fold/`). Every switch is role="switch" with aria-checked.

 *   size="touch" — the phone's switch (kol-fxr's MobileSwitch, 2026-12-09): 51 × 31, a 27 knob, a 44 hit band, on the accent; bare only
 *   size="xs" / "sm" / "md" (default) / "lg" — shells match button heights
 *     (22/24/32/40); the track scales with size in all variants. xs is the
 *     panel step (2026-09-01).
 *
 * `label` (and its `hint`) is DEPRECATED 2026-11-12 (plan-2026-11-12-one-header W6.1, LAW 17 — the user: *"illegal
 * toggleswitch that has LABEL!! no toggle with label is LABELEDCONTROL"*): a switch is the bare control; its words are a
 * `LabeledControl` (`horizontal`) around it. It still draws, and warns once in dev.
 *
 * Legacy aliases: 'plain' → bare · 'default' (the old boxed look) → outline.
 * Type via kol-mono-{12,14,16}; no auto-uppercase — casing is authored at
 * the call site (KOL no-auto-casing rule).
 */

const SIZE_TYPE = { xs: 'kol-mono-8', sm: 'kol-mono-12', md: 'kol-mono-14', lg: 'kol-mono-16' }
const LEGACY_VARIANTS = { plain: 'bare', default: 'outline' }
/* the old theme words in `variant`: accepted, drawn as the bare switch (W2 run 2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']
let warnedLabel = false

const ToggleSwitch = ({
  label,
  checked = false,
  onChange,
  onToggle,
  variant = 'bare',
  size = 'md',
  className = '',
  hint,
  accent,
  ...props
}) => {
  if (accent === 'secondary') props['data-accent'] = accent
  const handleClick = () => {
    if (onToggle) onToggle(!checked)
    if (onChange) onChange(!checked)
  }

  if (import.meta.env?.DEV && (label != null || hint != null) && !warnedLabel) {
    warnedLabel = true
    console.warn('ToggleSwitch: `label` is deprecated — wrap the switch in <LabeledControl horizontal label="…">')
  }

  const resolvedVariant = THEME_WORDS.includes(variant) ? 'bare' : LEGACY_VARIANTS[variant] || variant

  const cls = [
    'toggle-switch',
    `toggle-switch--${resolvedVariant}`,
    `toggle-switch--${size}`,
    SIZE_TYPE[size],
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={cls}
      data-state={checked ? 'on' : 'off'}
      onClick={handleClick}
      role="switch"
      aria-checked={checked}
      {...props}
    >
      <span className="toggle-switch-label">
        {label}
        {hint ? (
          <span className="ml-2 opacity-60 kol-helper-10">
            {hint}
          </span>
        ) : null}
      </span>
      <span className="toggle-switch-indicator" aria-hidden="true" />
    </button>
  )
}

export default ToggleSwitch
