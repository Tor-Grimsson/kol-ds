import ButtonBase from '../atoms/ButtonBase.jsx'
import TransparentX from '../utilities/TransparentX.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

const SIZE_CLASSES = {
  fill:    'w-full aspect-square',
  stretch: 'w-full h-full',
}

const NAMED_PX = {
  'control-sm': 24,
}

const RADIUS_CLASSES = {
  none:  'rounded-none',
  tight: 'rounded-[var(--kol-radius-2)]',
  sm:    'rounded',
  full:  'rounded-full',
}

const HALO_SHADOW = '0 0 0 1px var(--kol-surface-primary), 0 0 0 2px var(--kol-oq-32)'

const cornerOf = (px) => (px < 16 ? '[--kol-swatch-r:var(--kol-radius-2)]' : px <= 24 ? '[--kol-swatch-r:var(--kol-radius-4)]' : '[--kol-swatch-r:var(--kol-radius-6)]')

/**
 * Swatch — A square of one colour.
 *
 * @param {string}  [hex]                   the colour, any CSS colour
 * @param {boolean} [selected=false]        ringed as the current one
 * @param {number|'fill'|'stretch'|'control-sm'} [size=24]  a size in px; `fill` a square as wide as its cell, `stretch` the whole cell, `control-sm` 24
 * @param {'sm'|'tight'|'none'|'full'} [radius]  the corners; unset, by size: 2 under 16, 4 up to 24, 6 above
 * @param {boolean} [frame=false]           a faint line inside it, so a color close to the ground still shows
 * @param {'default'|'halo'} [variant='default']  `halo` rings it in the ground and a line, for a swatch on a busy ground
 * @param {boolean} [showTransparent=false] no colour: white with a red line across, 2 px from 24 up
 * @param {Function} [onClick]              makes it a button
 * @param {string}  [title]                 its tooltip
 * @param {string}  [className]             extra classes
 */
export default function Swatch({
  hex,
  selected = false,
  size = 24,
  radius,
  frame = false,
  variant = 'default',
  showTransparent = false,
  onClick,
  title,
  className = '',
  ...rest
}) {
  const interactive = typeof onClick === 'function'
  const resolvedSize = NAMED_PX[size] ?? size
  const isNamed = typeof resolvedSize === 'string'
  const sizeCls   = isNamed ? (SIZE_CLASSES[resolvedSize] ?? '') : ''
  const sizeStyle = isNamed ? null : { width: resolvedSize, height: resolvedSize }

  const isHalo  = variant === 'halo'
  const radiusCls = RADIUS_CLASSES[radius] ?? (isNamed ? '' : cornerOf(resolvedSize))
  const lineCls = showTransparent && !isNamed && resolvedSize >= 24 ? '[&_line]:[stroke-width:2px]' : ''

  const showBorder = !isHalo && frame

  const cls = [
    'kol-color-swatch relative shrink-0 inline-flex overflow-hidden',
    radiusCls,
    lineCls,
    !isHalo && selected ? 'is-selected' : '',
    showBorder && !selected ? 'is-framed' : '',
    sizeCls,
    className,
  ].filter(Boolean).join(' ')

  const style = {
    background: showTransparent ? '#FFFFFF' : (hex || 'transparent'),
    ...(isHalo && { boxShadow: HALO_SHADOW }),
    ...sizeStyle,
  }

  const inner = showTransparent ? <TransparentX /> : null

  if (interactive) {
    return (
      <Tooltip label={title} asChild>
      <ButtonBase
        hover={false}
        {...rest}
        onClick={onClick}
        aria-label={rest['aria-label'] ?? hex ?? 'transparent'}
        aria-pressed={'aria-pressed' in rest ? rest['aria-pressed'] : rest['aria-expanded'] == null && !rest.role ? selected : undefined}
        className={cls}
        style={style}
      >
        {inner}
      </ButtonBase>
      </Tooltip>
    )
  }

  return (
    <Tooltip label={title} asChild>
    <span {...rest} aria-hidden="true" className={cls} style={style}>
      {inner}
    </span>
    </Tooltip>
  )
}
