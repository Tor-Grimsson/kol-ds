import { Fragment } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { toneClass } from '../utilities/tone.js'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * ViewToggle — control for switching between view modes.
 *
 *   variant="text"   — segmented bare buttons; active uses kol-control--filled,
 *                      inactive is bare text-meta with text-emphasis on hover.
 *   variant="icon"   — bordered chip-row container holding square icon
 *                      buttons. Active uses bg-fg-ab-24.
 *   variant="single" — single button binary toggle. Click flips between the
 *                      two `options` values. The button shows the *current*
 *                      option's label; active = on (kol-control--filled),
 *                      inactive = off (bare text). Use for compact on/off
 *                      where a segmented two-button toggle is overkill.
 *
 * Built on the .kol-control shell. Default options use grid / list-bullet
 * icons; consumers can pass `options` to override. `iconVariant` picks the
 * icon cut for variant="icon" ('stroke' default; 'solid' reads better at
 * 14px). For `variant="single"`, the FIRST option in `options` is the "off"
 * value; the SECOND is "on".
 *
 * `tone="sunken"` — `inverse` is its alias since 0.120.0 (ControlToneSunken,
 * 2026-08-28: the control does not invert, it sits BELOW its plane; the
 * active chip is `fg-08` now, down from `fg-16`). As first ruled:
 * (ControlToneInverse, kol-website 2026-08-27 — user: "a
 * flipped version of this color scheme, where the darker is background and grey
 * is the active … it would fit better on the light grey"): on a washed plane
 * (`pageWash`, `fg-04`) the default grey well reads as a second plate, so the
 * icon variant's two values swap — the well takes the dark chip
 * (`fg-ab-24`), the active chip the `fg-16` ink wash (user, on the live
 * page: "just use bg-ui-field-strong"), the inactive hover a lighter wash. Theme rules on `.kol-tone-inverse`
 * (kol-theme ≥0.78.0); the same prop on `Dropdown` and `Input`.
 */
const ViewToggle = ({
  size = 'sm',
  viewMode,
  onViewChange,
  variant = 'text',
  iconVariant = 'stroke',
  tone = 'default',
  options = [
    { value: 'grid', label: 'Grid view', icon: 'grid' },
    { value: 'list', label: 'List view', icon: 'list-bullet' }
  ],
  className = ''
}) => {
  const isIconVariant   = variant === 'icon'
  const isSingleVariant = variant === 'single'

  if (isSingleVariant) {
    const [offOpt, onOpt] = options
    const isOn = viewMode === onOpt.value
    const next = isOn ? offOpt.value : onOpt.value
    const cls  = isOn
      ? `kol-control kol-control--filled kol-control-sm kol-mono-12 ${className}`
      : `kol-control kol-control-sm kol-mono-12 text-meta hover:text-emphasis ${className}`
    return (
      <button
        type="button"
        onClick={() => onViewChange(next)}
        className={cls}
        aria-pressed={isOn}
      >
        <span className="grid">
          <span className={`col-start-1 row-start-1 ${isOn ? '' : 'invisible'}`}>{onOpt.label}</span>
          <span className={`col-start-1 row-start-1 ${isOn ? 'invisible' : ''}`}>{offOpt.label}</span>
        </span>
      </button>
    )
  }

  const containerClasses = isIconVariant
    ? `kol-view-toggle inline-flex items-center gap-[var(--kol-view-toggle-gap,0.25rem)] p-[var(--kol-view-toggle-pad,0.25rem)] mx-[calc(var(--kol-view-toggle-pad,0.25rem)*-1)] rounded-[var(--kol-view-toggle-radius,0.25rem)] overflow-hidden ${toneClass(tone)} ${className}`.replace(/\s+/g, ' ').trim()
    : `flex gap-2 ${className}`

  const buttonClasses = (isActive) => {
    if (isIconVariant) {
      return `inline-flex items-center justify-center p-[var(--kol-view-toggle-btn-pad,0.375rem)] rounded-[var(--kol-view-toggle-btn-radius,0.25rem)] transition-colors text-emphasis cursor-pointer ${
        isActive ? 'bg-fg-ab-24' : 'hover:bg-fg-ab-08'
      }`
    }
    return isActive
      ? `kol-control kol-control--filled kol-control-${size}`
      : `kol-control kol-control--plain kol-control-${size} text-meta hover:text-emphasis`
  }

  return (
    <div className={containerClasses}>
      {options.map((option) => {
        const active = option.onClick ? !!option.pressed : viewMode === option.value
        const button = (
          <button
            key={option.value}
            onClick={option.onClick ?? (() => onViewChange(option.value))}
            className={buttonClasses(active)}
            aria-label={option.label}
            aria-pressed={option.onClick && option.pressed == null ? undefined : active}
          >
            {isIconVariant && option.icon ? (
              <IconLoader name={option.icon} size="var(--kol-view-toggle-glyph, 14px)" variant={iconVariant} />
            ) : (
              option.label
            )}
          </button>
        )
        const item = isIconVariant && option.icon
          ? <Tooltip key={option.value} label={option.label}>{button}</Tooltip>
          : button
        return isIconVariant && option.dividerBefore
          ? <Fragment key={option.value}><span aria-hidden="true" className="w-[var(--kol-view-toggle-rule-w,1px)] h-4 shrink-0 bg-ui-field-strong" />{item}</Fragment>
          : item
      })}
    </div>
  )
}

export default ViewToggle
