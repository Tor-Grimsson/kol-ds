import { IconLoader } from '@kolkrabbi/kol-icons'
import { SOLO } from '../hooks/glyphLadders.js'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: atom — one control, Icon + the DS Tooltip */

const GLYPH = { '2xs': 12, ...SOLO }

/**
 * IconToggle — An icon you turn on and off.
 *
 * @param {boolean}                               [pressed=false]   on or off
 * @param {Function}                              onChange          `(next) => void`
 * @param {string}                                icon              the icon
 * @param {string}                                [iconOn]          the icon when it is on
 * @param {string}                                label             its name, for screen readers and the tooltip
 * @param {string}                                [title]           other words for the tooltip
 * @param {'default'|'danger'|'accent'|'starred'} [tone='default']  the color when it is on
 * @param {'2xs'|'xs'|'sm'|'md'}                  [size='sm']       20, 22, 24 or 32 across
 * @param {boolean}                               [disabled=false]  cannot be pressed
 * @param {ElementType}                           [iconComponent]   your own icon in place of the KOL one
 * @param {string}                                [className]       extra classes
 */
function IconToggleBody({
  pressed = false,
  onChange,
  icon,
  iconOn,
  label,
  title,
  tone = 'default',
  size = 'sm',
  disabled = false,
  iconComponent: IconCmp = IconLoader,
  className = '',
  ...rest
}) {
  const cls = `kol-icon-toggle kol-icon-toggle-${size}${tone === 'danger' || tone === 'accent' || tone === 'starred' ? ` kol-icon-toggle-${tone}` : ''} ${className}`.trim()
  return (
    <Tooltip label={title ?? label} triggerClassName="inline-flex shrink-0">
      <button
        type="button"
        className={cls}
        aria-pressed={pressed}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange?.(!pressed)}
        {...rest}
      >
        <IconCmp name={pressed && iconOn ? iconOn : icon} size={GLYPH[size] ?? SOLO.sm} />
      </button>
    </Tooltip>
  )
}

let warned = false

/** IconToggle — deprecated: use Toggle. Kept for one release so the repos that still import it keep working; it warns once in development. */
export default function IconToggle(props) {
  if (!warned && import.meta.env?.DEV) {
    warned = true
    console.warn('IconToggle is deprecated and goes in the release after next: use Toggle.')
  }
  return <IconToggleBody {...props} />
}
