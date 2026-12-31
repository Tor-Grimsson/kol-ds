import { IconLoader, KOL_ICON_SET_INTERFACE_NAMES } from '@kolkrabbi/kol-icons'
import { SOLO, insetGlyph } from '../hooks/glyphLadders.js'
import { Tooltip } from '../utilities/Popover.jsx'
import Button from './Button.jsx'
import ButtonBase from './ButtonBase.jsx'
import { warnOnce } from './buttonOldNames.jsx'

const GLYPH = { '2xs': 12, ...SOLO }
const LOOK = { primary: 'kol-btn-tab-filled', ghost: 'kol-btn-tab' }
const SOLID = new Set(KOL_ICON_SET_INTERFACE_NAMES.filter((n) => n.endsWith('-solid')))

/**
 * Toggle: A button that stays on. A button that stays on until you press it again.
 *
 * @param {boolean}                               [pressed=false]   on or off
 * @param {Function}                              onChange          `(next, event) => void`
 * @param {ReactNode}                             [children]        the label
 * @param {string}                                [icon]            the icon, before the label or on its own
 * @param {string}                                [iconOn]          the icon when it is on; unset, the icon's solid one when the set has it
 * @param {string}                                [label]           its name when it has only an icon, also the tooltip
 * @param {string}                                [title]           other words for the tooltip
 * @param {'primary'|'ghost'|'plain'|'boxed'}     [variant='ghost'] the grey fill, no fill until hover, no fill in any state, or an icon alone in a small square with a line round it
 * @param {'default'|'danger'|'accent'|'starred'} [color='default'] the color of the icon when it is on
 * @param {'2xs'|'xs'|'sm'|'md'|'lg'}             [size='xs']       20, 24, 28, 32 or 40 high; 20 only for a plain icon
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
  variant = 'ghost',
  filled,
  plain,
  color = 'default',
  size = 'xs',
  disabled = false,
  iconComponent,
  className = '',
  ...rest
}) {
  if (filled != null) warnOnce('Toggle:filled', 'Toggle: filled is now variant="primary"')
  if (plain != null) warnOnce('Toggle:plain', 'Toggle: plain is now variant="plain"')
  const look = plain ? 'plain' : filled ? 'primary' : variant
  const name = pressed ? (iconOn ?? (SOLID.has(`${icon}-solid`) ? `${icon}-solid` : icon)) : icon
  const toggle = (e) => onChange?.(!pressed, e)
  const boxed = look === 'boxed'
  if ((look === 'plain' || boxed) && children == null) {
    const IconCmp = iconComponent ?? IconLoader
    return (
      <Tooltip label={title ?? label} triggerClassName="inline-flex shrink-0">
        <ButtonBase
          hover={false}
          className={`kol-icon-toggle kol-icon-toggle-${size}${boxed ? ' kol-icon-toggle--boxed' : ''}${color === 'default' ? '' : ` kol-icon-toggle-${color}`} ${className}`.trim()}
          aria-pressed={pressed}
          aria-label={label}
          disabled={disabled}
          onClick={toggle}
          {...rest}
        >
          <IconCmp name={name} size={boxed ? insetGlyph(size) : GLYPH[size] ?? SOLO.sm} />
        </ButtonBase>
      </Tooltip>
    )
  }
  const button = (
    <Button
      variant={look === 'plain' ? 'text' : undefined}
      size={size}
      aria-pressed={pressed}
      disabled={disabled}
      iconComponent={iconComponent}
      aria-label={label}
      onClick={toggle}
      className={`${LOOK[look] ?? ''} kol-toggle${color === 'default' ? '' : ` kol-toggle-${color}`}${pressed && look !== 'plain' ? ' kol-btn-pressed' : ''} ${className}`.trim()}
      {...(children == null ? { iconOnly: name } : { iconLeft: name, children })}
      {...rest}
    />
  )
  return title ? <Tooltip asChild label={title}>{button}</Tooltip> : button
}
