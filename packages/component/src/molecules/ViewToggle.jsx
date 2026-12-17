import { Fragment } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { toneClass } from '../utilities/tone.js'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * ViewToggle — Switches between ways of seeing the same thing.
 *
 * @param {string}                                                      viewMode                the one that is on
 * @param {Function}                                                    onViewChange            `(value) => void`
 * @param {Array}                                                       [options]               `{ value, label, icon }` for each; grid and list when unset
 * @param {'text'|'icon'|'single'}                                      [variant='text']        words, icons, or one button that flips between two
 * @param {'xs'|'sm'|'md'}                                              [size='sm']             the height
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'sunken'} [tone]                  the fill, as on a Button
 * @param {'stroke'|'solid'}                                            [iconVariant='stroke']  lined or filled icons
 * @param {string}                                                      [className]             extra classes
 */
const ViewToggleBody = ({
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



let warned = false

/** ViewToggle — deprecated: use ToggleGroup. Kept for one release so the repos that still import it keep working; it warns once in development. */
export default function ViewToggle(props) {
  if (!warned && import.meta.env?.DEV) {
    warned = true
    console.warn('ViewToggle is deprecated and goes in the release after next: use ToggleGroup.')
  }
  return <ViewToggleBody {...props} />
}
