import { isValidElement, useContext, useEffect, useRef, useState } from 'react'
import { toneClass } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'
import Kbd from './Kbd.jsx'
import ButtonBase from './ButtonBase.jsx'
import { InTooltip, Tooltip } from '../utilities/Popover.jsx'
import Spinner from './Spinner.jsx'

/**
 * Button — Starts an action, or goes to a page when it has an address.
 *
 * @param {ReactNode}                                                                     children             the label
 * @param {'primary'|'secondary'|'outline'|'ghost'|'destructive'|'link'}                [variant]            the look: the ink fill, the grey fill, a line, no fill until hover, red, or a link; unset is the grey fill
 * @param {'xs'|'sm'|'md'|'lg'}                                                           [size='xs']          24, 28, 32 or 40 high
 * @param {string|ReactNode}                                                              [iconLeft]           an icon before the label, by name or your own, such as a Spinner
 * @param {string}                                                                        [iconRight]          an icon after the label
 * @param {string}                                                                        [iconOnly]           an icon in place of the label; give the button an `aria-label`
 * @param {string}                                                                        [iconLeftHover]      the icon to swap to on hover
 * @param {string}                                                                        [iconRightHover]     the icon to swap to on hover, or to show on hover with no `iconRight`
 * @param {string}                                                                        [iconOnlyHover]      the icon to swap to on hover
 * @param {number}                                                                        [iconSize]           the size of the icon, when its step does not fit
 * @param {ElementType|ReactNode}                                                         [iconComponent]      your own icon in place of the KOL one
 * @param {ReactNode}                                                                     [glyph]              a character after the label
 * @param {string}                                                                        [kbd]                a shortcut shown after the label
 * @param {string}                                                                        [href]               an address; the button becomes a link
 * @param {Function}                                                                      [onClick]            called on a press
 * @param {boolean}                                                                       [disabled=false]     cannot be pressed
 * @param {boolean}                                                                       [pressed]            on or off, for a button that toggles
 * @param {boolean}                                                                       [selected=false]     draws the pressed look
 * @param {boolean}                                                                       [quiet=false]        faded until hover
 * @param {boolean}                                                                       [narrow=false]       less space at the sides
 * @param {'sm'|'full'}                                                                   [radius='sm']        the corners, or fully round
 * @param {'nav'|'tab'|'tab-filled'|'bare'|'field'|'disclosure'|'plain'}                  [kind]               the special shapes other KOL parts are built from
 * @param {boolean}                                                                       [loading=false]      shows the Spinner in place of the label, keeps the width and takes no press
 * @param {boolean}                                                                       [focusableWhenDisabled=false]  a disabled button stays in the tab order
 * @param {string}                                                                        [confirmIcon]        the icon that shows for a moment after a press, such as `check`
 * @param {boolean}                                                                       [confirmed]          shows `confirmIcon` while true, when the caller holds the state
 * @param {boolean}                                                                       [muted=false]        the off look of a `field` button
 * @param {boolean}                                                                       [keepFocus=false]    a press leaves the focus where it was
 * @param {boolean}                                                                       [animateIcon=false]  leaves the hover to the icon
 * @param {string}                                                                        [type='button']      the button type in a form
 * @param {string}                                                                        [className]          extra classes
 */
const warned = new Set()
const warnOnce = (key, text) => {
  if (!import.meta.env.DEV || warned.has(key)) return
  warned.add(key)
  console.warn(text)
}
const LOOK = {
  primary: 'kol-tone-inverted',
  secondary: 'kol-tone-primary',
  outline: 'kol-tone-outline',
  ghost: 'kol-tone-ghost',
  destructive: 'kol-btn-danger',
  link: 'kol-btn-link',
  accent: 'kol-btn-accent',
}
const SHAPES = ['nav', 'tab', 'tab-filled', 'field', 'bare', 'control', 'disclosure', 'plain']
const TONE_WORD = { primary: 'secondary', grey: 'secondary', faint: 'secondary', inverted: 'primary', danger: 'destructive', outline: 'outline', ghost: 'ghost', accent: 'accent' }
const CONFIRM_HOLD = 2000
const Button = ({
  children,
  variant,
  size = 'xs',
  iconLeft,
  iconRight,
  iconLeftHover,
  iconRightHover,
  iconOnly,
  iconOnlyHover,
  radius = 'sm',
  narrow = false,
  animateIcon = false,
  quiet = false,
  iconSize,
  iconGap,
  href,
  onClick,
  className = '',
  style = {},
  type = 'button',
  disabled = false,
  selected = false,
  iconComponent,
  pressed,
  tone = 'default',
  kbd,
  glyph,
  keepFocus = false,
  muted = false,
  kind: kindProp,
  loading = false,
  focusableWhenDisabled = false,
  confirmIcon,
  confirmed,
  ...props
}) => {
  const inTip = useContext(InTooltip)
  const [confirmOwn, setConfirmOwn] = useState(false)
  const confirmTimer = useRef(null)
  useEffect(() => () => clearTimeout(confirmTimer.current), [])
  const kind = kindProp ?? (SHAPES.includes(variant) ? variant : undefined)
  if (kind === 'bare') {
    return <ButtonBase hover={false} type={type} onClick={onClick} disabled={disabled} className={`kol-menu-btn kol-menu-btn--bare ${className}`.trim()} style={style} {...props}>{children}</ButtonBase>
  }
  const resolvedIconSize = iconSize ?? glyphSize(size, Boolean(iconOnly))
  const themeIcon = `var(--kol-btn-icon, var(--kol-glyph-${iconOnly ? 'solo' : 'adj'}-${size}, ${resolvedIconSize}px))`
  const glyphBox = iconSize != null ? iconSize : themeIcon

  const look = LOOK[variant] ? variant : variant === 'danger' ? 'destructive' : undefined
  if (variant === 'danger') warnOnce('variant:danger', 'Button: variant="danger" is now variant="destructive"')
  if (variant && !look && !SHAPES.includes(variant)) warnOnce(`variant:${variant}`, `Button: unknown variant "${variant}"`)
  if (tone !== 'default' && tone != null) {
    warnOnce(`tone:${tone}`, TONE_WORD[tone]
      ? `Button: tone="${tone}" is now variant="${TONE_WORD[tone]}"`
      : `Button: tone="${tone}" is kept as it was; Button's looks are set with variant`)
  }
  if (iconOnly && !props['aria-label'] && !props['aria-labelledby'] && !props.title) warnOnce(`name:${iconOnly}`, `Button: iconOnly="${iconOnly}" has no aria-label`)
  const shapeClass = kind === 'control' ? 'kol-btn-ghost' : kind && kind !== 'plain' ? `kol-btn-${kind}` : ''
  const variantClass = look ? LOOK[look] : shapeClass

  if (Number(size) === 28) warnOnce('size:28', 'Button: size={28} is now size="sm"')
  const sizeClass = size === 'sm' || Number(size) === 28 ? 'kol-btn-sm' : size === 'xs' ? 'kol-btn-xs' : size === 'lg' ? 'kol-btn-lg' : 'kol-btn-md'

  const animateClass = animateIcon ? 'kol-btn-animate' : ''
  const isPressed     = pressed !== undefined ? pressed : selected
  const quietClass    = quiet && !isPressed ? 'kol-btn-quiet' : ''
  const pressedClass  = isPressed ? 'kol-btn-pressed' : ''

  const iconOnlyClass = iconOnly ? 'kol-btn-icon' : ''
  const sideClass = iconOnly ? '' : `${iconLeft || iconLeftHover ? 'kol-btn--lead' : ''} ${iconRight || iconRightHover ? 'kol-btn--tail' : ''}`

  const radiusClass   = radius === 'full' ? 'kol-btn-radius-full' : ''
  const toneCls       = look ? '' : tone === 'danger' || tone === 'accent' ? `kol-btn-${tone}` : toneClass(tone)
  const isField = kind === 'field'
  const mutedClass = isField && muted ? 'kol-btn-muted' : ''
  const combinedClass = kind === 'plain' ? className : `kol-btn ${variantClass} ${mutedClass} ${sizeClass} ${animateClass} ${quietClass} ${pressedClass} ${iconOnlyClass} ${sideClass} ${radiusClass} ${narrow ? 'kol-btn-narrow' : ''} ${toneCls} ${look === 'link' ? 'underline-offset-4 hover:underline' : ''} ${className}`.trim().replace(/\s+/g, ' ')

  const renderIcon = (iconName, iconHoverName) => {
    if (!iconName && !iconHoverName) return null
    if (isValidElement(iconName)) return iconName

    if (isValidElement(iconComponent)) return iconComponent
    const IconCmp = iconComponent || IconLoader
    const own = !iconComponent
    const chev = own && iconSize == null && iconName?.startsWith('chevron-')
    const s = !own ? resolvedIconSize : chev ? 'var(--kol-btn-chevron, 12px)' : glyphBox
    const cls = own ? `kol-btn-svg${chev ? ' kol-btn-chevron' : ''}` : undefined

    if (!iconHoverName) {
      return <IconCmp name={iconName} size={s} className={cls} />
    }

    return (
      <span className="kol-icon-swap-container" style={{ position: 'relative', display: 'inline-flex', width: s, height: s, overflow: 'hidden' }}>
        {iconName && (
          <IconCmp
            name={iconName}
            size={s}
            className={`kol-icon-default ${cls ?? ''}`.trim()}
            style={{ position: 'absolute' }}
          />
        )}
        <IconCmp
          name={iconHoverName}
          size={s}
          className={`kol-icon-hover ${cls ?? ''}`.trim()}
          style={{ position: 'absolute' }}
        />
      </span>
    )
  }

  const cap = kbd != null && (
    typeof kbd === 'string' && kbd.startsWith('⌘')
      ? <Kbd size="sm" icon="command" className="kol-btn-kbd">{kbd.slice(1)}</Kbd>
      : <Kbd size="sm" className="kol-btn-kbd">{kbd}</Kbd>
  )

  const isConfirmed = Boolean(confirmIcon) && (confirmed ?? confirmOwn)
  const withConfirm = (node) => confirmIcon ? (
    <span className="kol-action-glyph relative inline-grid place-items-center">
      <span className={`col-start-1 row-start-1 inline-flex transition-opacity duration-200 motion-reduce:transition-none ${isConfirmed ? 'opacity-0' : ''}`}>{node}</span>
      <span className={`col-start-1 row-start-1 inline-flex transition-opacity duration-200 motion-reduce:transition-none ${isConfirmed ? '' : 'opacity-0'}`}>{renderIcon(confirmIcon)}</span>
    </span>
  ) : node

  const renderContent = () => {
    if (iconOnly) {
      return children ?? withConfirm(renderIcon(iconOnly, iconOnlyHover))
    }

    const tail = glyph != null && <span className="kol-btn-glyph">{glyph}</span>

    const fieldLead = isField && !iconLeft && !iconLeftHover && isValidElement(iconComponent)
    if (iconLeft || iconRight || iconLeftHover || iconRightHover || tail || fieldLead) {
      return (
        <span className="flex min-w-0 items-center" style={{ gap: iconGap ?? 'var(--kol-btn-gap, 8px)' }}>
          {fieldLead ? <span className="inline-flex shrink-0">{iconComponent}</span> : (iconLeft || iconLeftHover) && withConfirm(renderIcon(iconLeft, iconLeftHover))}
          {isField ? <span className="min-w-0 truncate">{children}</span> : children}
          {(iconRight || iconRightHover) && renderIcon(iconRight, iconRightHover)}
          {tail}
          {cap}
        </span>
      )
    }

    if (isField) return <span className="min-w-0 truncate">{children}</span>
    return cap ? <span className="flex min-w-0 items-center gap-2">{children}{cap}</span> : children
  }

  const content = loading ? (
    <span className="inline-grid place-items-center">
      <span className="invisible col-start-1 row-start-1 inline-flex items-center">{renderContent()}</span>
      <Spinner className="col-start-1 row-start-1" />
    </span>
  ) : renderContent()
  const inert = loading || (disabled && focusableWhenDisabled)
  const press = (e) => {
    if (inert) { e.preventDefault(); return }
    if (confirmIcon && confirmed === undefined) {
      clearTimeout(confirmTimer.current)
      setConfirmOwn(true)
      confirmTimer.current = setTimeout(() => setConfirmOwn(false), CONFIRM_HOLD)
    }
    onClick?.(e)
  }
  const states = {
    'aria-busy': loading || undefined,
    'aria-disabled': inert || undefined,
  }

  const mergedStyle = style
  const onMouseDown = keepFocus ? (e) => { e.preventDefault(); props.onMouseDown?.(e) } : props.onMouseDown
  const tip = iconOnly && !inTip && props['aria-label'] && props['aria-hidden'] == null ? props['aria-label'] : null

  const el = onClick || !href ? (
    <ButtonBase
      hover={false}
      onClick={onClick || confirmIcon || inert ? press : undefined}
      type={type}
      className={combinedClass}
      style={mergedStyle}
      disabled={disabled && !focusableWhenDisabled}
      aria-pressed={pressed !== undefined ? pressed : (selected ? true : undefined)}
      aria-label={iconOnly ? (props['aria-label'] || 'Button') : undefined}
      {...states}
      {...props}
      onMouseDown={onMouseDown}
    >
      {content}
    </ButtonBase>
  ) : (
    <ButtonBase
      hover={false}
      href={href}
      className={combinedClass}
      style={mergedStyle}
      aria-label={iconOnly ? (props['aria-label'] || 'Link') : undefined}
      {...states}
      {...props}
      onMouseDown={onMouseDown}
    >
      {content}
    </ButtonBase>
  )
  return tip ? <Tooltip asChild label={tip}>{el}</Tooltip> : el
}

/**
 * ButtonDisclosure — Opens and closes what stands under it: a chevron and the words, 24 high, never a fill or a line.
 *
 * @param {boolean}   [open=false]  open; the chevron turns
 * @param {ReactNode} children      the words
 * @param {Function}  [onClick]     called on a press
 * @param {string}    [className]   extra classes
 */
export function ButtonDisclosure({ open = false, children, className = '', ...rest }) {
  return <Button kind="disclosure" size="xs" iconLeft="chevron-down" aria-expanded={open} className={className} {...rest}>{children}</Button>
}

export default Button
