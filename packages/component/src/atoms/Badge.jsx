import { isValidElement } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from './ButtonBase.jsx'

/**
 * Badge — A small label for a status or a count.
 *
 * @param {ReactNode}                                                          children             the label
 * @param {'default'|'secondary'|'outline'|'success'|'warning'|'error'|'info'} [variant='default']  the text color as fill, a quiet fill, a line, or the color of a status
 * @param {'blue'|'teal'|'green'|'yellow'|'red'|'orange'|'purple'|'neutral'}   [color]              a color fill; it wins over `variant`
 * @param {'xs'|'sm'|'md'|'lg'}                                                [size='md']          16, 20, 24 or 28 high
 * @param {string|ReactNode}                                                   [icon]               an icon before the label, by name or your own, such as a Spinner
 * @param {string}                                                             [href]               an address; the badge becomes a link
 * @param {ElementType}                                                        [linkComponent]      a router's Link, given `to` in place of `href`
 * @param {string}                                                             [className]          extra classes
 */

const VARIANT_MAP = {
  default: 'kol-badge-default',
  secondary: 'kol-badge-secondary',
  error: 'kol-badge-error',
  destructive: 'kol-badge-error',
  critical: 'kol-badge-error',
  outline: 'kol-badge-outline',
  success: 'kol-badge-success',
  warning: 'kol-badge-warning',
  info: 'kol-badge-info'
}

const SIZE_MAP = {
  xs: 'kol-badge-xs',
  sm: 'kol-badge-sm',
  md: 'kol-badge-md',
  lg: 'kol-badge-lg'
}

const ICON_SIZES = { xs: 10, sm: 12, md: 14, lg: 16 }
const PALETTE = new Set(['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple', 'neutral'])

const Badge = ({
  children,
  variant = 'default',
  color,
  size = 'md',
  icon,
  href,
  className = '',
  style,
  ...props
}) => {
  const hue = PALETTE.has(color) ? color : null
  const variantClass = hue ? 'kol-badge--color' : VARIANT_MAP[variant] || VARIANT_MAP.default
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md
  const cls = `kol-badge ${variantClass} ${sizeClass} ${className}`.trim()
  const look = hue ? { '--kol-badge-hue': `var(--kol-palette-${hue})`, ...style } : style
  const glyph = isValidElement(icon) ? icon : icon && <IconLoader name={icon} size={ICON_SIZES[size] ?? ICON_SIZES.md} />

  if (href != null) {
    return <ButtonBase href={href} className={cls} style={look} {...props}>{glyph}{children}</ButtonBase>
  }
  return (
    <span className={cls} style={look} {...props}>
      {glyph}
      {children}
    </span>
  )
}

const PILL = { primary: 'secondary', subtle: 'secondary', secondary: 'outline', outline: 'outline', inverse: 'default' }

/** @deprecated → Badge */
export const Pill = ({ variant = 'primary', size = 'sm', ...props }) => <Badge variant={PILL[variant] ?? 'secondary'} size={size} {...props} />

export default Badge
