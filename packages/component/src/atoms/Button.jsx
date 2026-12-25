import { isValidElement, useContext, useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'
import ButtonBase from './ButtonBase.jsx'
import { InTooltip, Tooltip } from '../utilities/Popover.jsx'
import Spinner from './Spinner.jsx'
import { OldPart, fromOldNames, warnOnce } from './buttonOldNames.jsx'

/**
 * Button — Starts an action, or opens an address. Starts an action, or goes to a page when it has an address.
 *
 * @param {ReactNode}                                                             children             the label
 * @param {'primary'|'secondary'|'inverse'|'accent'|'outline'|'ghost'|'danger'|'text'} [variant]       the look: the grey fill, a stronger grey, the ink fill, the colored fill, a line, no fill until hover, red, or words alone; unset is the grey fill, and no fill on an icon alone
 * @param {'xs'|'sm'|'md'|'lg'}                                                   [size='xs']          24, 28, 32 or 40 high
 * @param {string|ReactNode}                                                      [iconLeft]           an icon before the label, by name or your own, such as a Spinner
 * @param {string}                                                                [iconRight]          an icon after the label
 * @param {string}                                                                [iconOnly]           an icon in place of the label; give the button an `aria-label`
 * @param {number}                                                                [iconSize]           the size of the icon, when its step does not fit
 * @param {ElementType|ReactNode}                                                 [iconComponent]      your own icon in place of the KOL one
 * @param {string}                                                                [href]               an address; the button becomes a link
 * @param {Function}                                                              [onClick]            called on a press
 * @param {boolean}                                                               [disabled=false]     cannot be pressed
 * @param {'sm'|'full'}                                                           [radius='sm']        the corners, or fully round
 * @param {boolean}                                                               [loading=false]      shows the Spinner in place of the label, keeps the width and takes no press
 * @param {boolean}                                                               [focusableWhenDisabled=false]  a disabled button stays in the tab order
 * @param {string}                                                                [confirmIcon]        the icon that shows for a moment after a press, such as `check`
 * @param {boolean}                                                               [confirmed]          shows `confirmIcon` while true, when the caller holds the state
 * @param {string}                                                                [type='button']      the button type in a form
 * @param {string}                                                                [className]          extra classes
 */
const LOOK = {
  primary: 'kol-tone-primary',
  secondary: 'kol-tone-primary kol-btn-strong',
  inverse: 'kol-tone-inverted',
  accent: 'kol-btn-accent',
  outline: 'kol-tone-outline',
  ghost: 'kol-tone-ghost',
  danger: 'kol-btn-danger',
  text: 'kol-btn-text',
}
const CONFIRM_HOLD = 2000
const Button = ({
  children,
  variant: askedVariant,
  size = 'xs',
  iconLeft,
  iconRight,
  iconOnly,
  iconSize,
  iconComponent,
  href,
  onClick,
  disabled = false,
  radius = 'sm',
  loading = false,
  focusableWhenDisabled = false,
  confirmIcon,
  confirmed,
  type = 'button',
  className: askedClass = '',
  style = {},
  ...rest
}) => {
  const inTip = useContext(InTooltip)
  const [confirmOwn, setConfirmOwn] = useState(false)
  const confirmTimer = useRef(null)
  useEffect(() => () => clearTimeout(confirmTimer.current), [])
  const { variant, pressed, className, props, part, muted } = fromOldNames({ variant: askedVariant, className: askedClass, rest })
  if (part) {
    return <OldPart part={part} muted={muted} size={size} icon={iconOnly ?? iconLeft ?? iconComponent} iconSize={iconSize ?? glyphSize(size, Boolean(iconOnly))}
      type={type} href={href} onClick={onClick} disabled={disabled} pressed={pressed} className={className} style={style} {...props}>{children}</OldPart>
  }
  const resolvedIconSize = iconSize ?? glyphSize(size, Boolean(iconOnly))
  const glyphBox = iconSize ?? `var(--kol-btn-icon, var(--kol-glyph-${iconOnly ? 'solo' : 'adj'}-${size}, ${resolvedIconSize}px))`

  if (variant && !LOOK[variant]) warnOnce(`variant:${variant}`, `Button: unknown variant "${variant}"`)
  if (iconOnly && !props['aria-label'] && !props['aria-labelledby'] && !props.title) warnOnce(`name:${iconOnly}`, `Button: iconOnly="${iconOnly}" has no aria-label`)
  if (Number(size) === 28) warnOnce('size:28', 'Button: size={28} is now size="sm"')
  const step = size === 'sm' || Number(size) === 28 ? 'sm' : size === 'xs' || size === 'lg' ? size : 'md'
  const isLink = Boolean(href) && !onClick
  const combinedClass = [
    'kol-btn', LOOK[variant], `kol-btn-${step}`,
    iconOnly && 'kol-btn-icon',
    !iconOnly && iconLeft && 'kol-btn--lead',
    !iconOnly && iconRight && 'kol-btn--tail',
    radius === 'full' && 'kol-btn-radius-full',
    variant === 'text' && isLink && !disabled && 'underline-offset-4 hover:underline',
    className,
  ].filter(Boolean).join(' ')

  const renderIcon = (iconName) => {
    if (!iconName) return null
    if (isValidElement(iconName)) return iconName
    if (isValidElement(iconComponent)) return iconComponent
    const IconCmp = iconComponent || IconLoader
    const own = !iconComponent
    const chev = own && iconSize == null && iconName.startsWith('chevron-')
    return <IconCmp name={iconName} size={!own ? resolvedIconSize : chev ? 'var(--kol-btn-chevron, 12px)' : glyphBox} className={own ? `kol-btn-svg${chev ? ' kol-btn-chevron' : ''}` : undefined} />
  }

  const isConfirmed = Boolean(confirmIcon) && (confirmed ?? confirmOwn)
  const withConfirm = (node) => confirmIcon ? (
    <span data-state={isConfirmed ? 'on' : 'off'} className="kol-action-glyph kol-motion-swap">
      <span>{node}</span>
      <span>{renderIcon(confirmIcon)}</span>
    </span>
  ) : node

  const body = iconOnly ? children ?? withConfirm(renderIcon(iconOnly))
    : iconLeft || iconRight ? (
      <span className="flex min-w-0 items-center" style={{ gap: 'var(--kol-btn-gap, 8px)' }}>
        {iconLeft && withConfirm(renderIcon(iconLeft))}
        {children}
        {renderIcon(iconRight)}
      </span>
    ) : children
  const content = loading ? (
    <span className="inline-grid place-items-center">
      <span className="invisible col-start-1 row-start-1 inline-flex items-center">{body}</span>
      <Spinner className="col-start-1 row-start-1" />
    </span>
  ) : body

  const inert = loading || (disabled && focusableWhenDisabled)
  const press = async (e) => {
    if (inert) { e.preventDefault(); return }
    const done = onClick?.(e)
    if (!confirmIcon || confirmed !== undefined) return
    if (done?.then) await done
    clearTimeout(confirmTimer.current)
    setConfirmOwn(true)
    confirmTimer.current = setTimeout(() => setConfirmOwn(false), CONFIRM_HOLD)
  }
  const own = isLink ? { href, disabled: disabled && !focusableWhenDisabled, onClick: inert || confirmIcon ? press : undefined } : {
    type,
    onClick: onClick || confirmIcon || inert ? press : undefined,
    disabled: disabled && !focusableWhenDisabled,
    'aria-pressed': pressed,
  }
  const el = (
    <ButtonBase hover={false} className={combinedClass} style={style} {...own}
      aria-label={iconOnly ? (isLink ? 'Link' : 'Button') : undefined}
      data-confirmed={isConfirmed ? '' : undefined} aria-busy={loading || undefined} aria-disabled={inert || undefined} {...props}>
      {content}
    </ButtonBase>
  )
  const tip = iconOnly && !inTip && props['aria-hidden'] == null ? props['aria-label'] : null
  return tip ? <Tooltip asChild label={tip}>{el}</Tooltip> : el
}

export default Button
