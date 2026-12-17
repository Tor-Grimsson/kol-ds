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

const HALO_SHADOW = '0 0 0 1px var(--kol-surface-primary), 0 0 0 2px var(--kol-fg-32)'

/**
 * Swatch — A square of one colour.
 *
 * @param {string}  [hex]                   the colour, any CSS colour
 * @param {boolean} [selected=false]        ringed as the current one
 * @param {number|'fill'|'stretch'|'control-sm'} [size=24]  a size in px; `fill` a square as wide as its cell, `stretch` the whole cell, `control-sm` 24
 * @param {'sm'|'tight'|'none'|'full'} [radius]  the corners; unset, the theme's
 * @param {boolean} [frame=true]            the theme's thin line inside it
 * @param {'default'|'halo'} [variant='default']  `halo` rings it in the ground and a line, for a swatch on a busy ground
 * @param {boolean} [showTransparent=false] no colour: white with a slash
 * @param {'warning'|'error'|'info'|'success'} [transparentTone='warning']  the slash's colour
 * @param {Function} [onClick]              makes it a button
 * @param {string}  [title]                 its tooltip
 * @param {string}  [className]             extra classes
 */
export default function Swatch({
  hex,
  selected = false,
  size = 24,
  radius,
  frame = true,
  variant = 'default',
  showTransparent = false,
  transparentTone = 'warning',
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
  const radiusCls = RADIUS_CLASSES[radius] ?? ''

  const showBorder = !isHalo && frame

  const cls = [
    'kol-color-swatch relative shrink-0 inline-flex overflow-hidden',
    radiusCls,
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

  const inner = showTransparent ? <TransparentX tone={transparentTone} /> : null

  if (interactive) {
    return (
      <Tooltip label={title} asChild>
      <ButtonBase
        hover={false}
        {...rest}
        onClick={onClick}
        aria-label={rest['aria-label'] ?? hex ?? 'transparent'}
        aria-pressed={selected}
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
