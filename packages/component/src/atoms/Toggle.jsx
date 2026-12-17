import { IconLoader, KOL_ICON_SET_INTERFACE_NAMES } from '@kolkrabbi/kol-icons'
import { SOLO } from '../hooks/glyphLadders.js'
import { Tooltip } from '../utilities/Popover.jsx'
import Button from './Button.jsx'

const GLYPH = { '2xs': 12, ...SOLO }
const SOLID = new Set(KOL_ICON_SET_INTERFACE_NAMES.filter((n) => n.endsWith('-solid')))

/**
 * Toggle — A button that stays on until you press it again.
 *
 * @param {boolean}                               [pressed=false]   on or off
 * @param {Function}                              onChange          `(next) => void`
 * @param {ReactNode}                             [children]        the label
 * @param {string}                                [icon]            the icon, before the label or on its own
 * @param {string}                                [iconOn]          the icon when it is on; unset, the icon's solid one when the set has it
 * @param {string}                                [label]           its name when it has only an icon, also the tooltip
 * @param {string}                                [title]           other words for the tooltip
 * @param {boolean}                               [filled=false]    a fill when it is off too
 * @param {boolean}                               [plain=false]     only the icon, no fill in any state
 * @param {'default'|'danger'|'accent'|'starred'} [tone='default']  the color of the icon when it is on
 * @param {'2xs'|'xs'|'sm'|'md'|'lg'}             [size='xs']       20, 24, 28, 32 or 40 high; 20 only when `plain`
 * @param {boolean}                               [disabled=false]  cannot be pressed
 * @param {ElementType}                           [iconComponent]   your own icon in place of the KOL one
 * @param {string}                                [className]       extra classes
 */
export default function Toggle({
  pressed = false,
  onChange,
  children,
  icon,
  iconOn,
  label,
  title,
  filled = false,
  plain = false,
  tone = 'default',
  size = 'xs',
  disabled = false,
  iconComponent,
  className = '',
  ...rest
}) {
  const name = pressed ? (iconOn ?? (SOLID.has(`${icon}-solid`) ? `${icon}-solid` : icon)) : icon
  const toggle = () => onChange?.(!pressed)
  if (plain) {
    const IconCmp = iconComponent ?? IconLoader
    return (
      <Tooltip label={title ?? label} triggerClassName="inline-flex shrink-0">
        <button
          type="button"
          className={`kol-icon-toggle kol-icon-toggle-${size}${tone === 'default' ? '' : ` kol-icon-toggle-${tone}`} ${className}`.trim()}
          aria-pressed={pressed}
          aria-label={label}
          disabled={disabled}
          onClick={toggle}
          {...rest}
        >
          <IconCmp name={name} size={GLYPH[size] ?? SOLO.sm} />
        </button>
      </Tooltip>
    )
  }
  const button = (
    <Button
      variant={filled ? 'tab-filled' : 'tab'}
      size={size}
      pressed={pressed}
      disabled={disabled}
      iconComponent={iconComponent}
      aria-label={label}
      onClick={toggle}
      className={`kol-toggle${tone === 'default' ? '' : ` kol-toggle-${tone}`} ${className}`.trim()}
      {...(children == null ? { iconOnly: name } : { iconLeft: name, children })}
      {...rest}
    />
  )
  return title ? <Tooltip asChild label={title}>{button}</Tooltip> : button
}
