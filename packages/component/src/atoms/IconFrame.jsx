import { IconLoader } from '@kolkrabbi/kol-icons'
import { SOLO } from '../hooks/glyphLadders.js'
import { toneClass } from '../utilities/tone.js'

/**
 * IconFrame — An icon in a square, without hover or pressed states.
 *
 * @param {string}                                                                 name           the icon
 * @param {'primary'|'secondary'|'accent'|'outline'|'ghost'|'nav'|'grey'|'danger'} [variant]      the look of the square
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'sunken'}            [tone]         the fill, as on a Button
 * @param {'blue'|'teal'|'green'|'yellow'|'red'|'orange'|'purple'|'neutral'}       [color]        a color fill; it wins over `variant` and `tone`
 * @param {'3xs'|'xs'|'sm'|'md'|'lg'}                                              [size='sm']    16, 22, 24, 32 or 40 across
 * @param {'sm'|'full'}                                                            [radius='sm']  the corners, or fully round
 * @param {number}                                                                 [iconSize]     the size of the icon alone
 * @param {Function}                                                               [onClick]      makes it a button
 * @param {string}                                                                 [href]         makes it a link
 * @param {string}                                                                 [className]    extra classes
 */
const GLYPH = { '3xs': 12, ...SOLO }
const PALETTE = new Set(['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple', 'neutral'])

export default function IconFrame({
  name,
  variant,
  size = 'sm',
  radius = 'sm',
  iconSize = null,
  onClick,
  href,
  tone = 'default',
  className = '',
  color,
  style,
  ...rest
}) {
  if (!name) return null
  const radiusCls = radius === 'full' ? ' kol-icon-frame-radius-full' : ''
  const resolvedIconSize = iconSize ?? GLYPH[size] ?? GLYPH.md
  const hue = PALETTE.has(color) ? color : null
  const cls = `kol-icon-frame${variant && !hue ? ` kol-icon-frame-${variant}` : ''}${hue ? ' kol-icon-frame--color' : ''} kol-icon-frame-${size}${radiusCls} ${hue ? '' : toneClass(tone)} ${className}`.replace(/\s+/g, ' ').trim()
  if (hue || style) rest.style = hue ? { '--kol-icon-frame-fill': `var(--kol-palette-${hue})`, ...style } : style
  const glyph = <IconLoader name={name} size={resolvedIconSize} />

  if (href) {
    return (
      <a className={cls} href={href} {...rest}>
        {glyph}
      </a>
    )
  }
  if (onClick) {
    return (
      <button type="button" className={cls} onClick={onClick} {...rest}>
        {glyph}
      </button>
    )
  }
  return (
    <span className={cls} {...rest}>
      {glyph}
    </span>
  )
}
