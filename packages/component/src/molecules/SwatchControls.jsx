import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Eyedropper from './Eyedropper.jsx'
import Swatch from './Swatch.jsx'

const isNone = (c) => c == null || c === 'none' || c === 'transparent'
const STACK = {
  default: { box: 'size-11', size: 22, fill: 'top-[6px] left-[5px]', stroke: 'top-[16px] left-[15px]', none: 'top-8 left-px', noneSize: 10, swap: 'top-0 left-7', swapSize: 16 },
  compact: { box: 'size-8', size: 16, fill: 'top-1 left-1', stroke: 'top-3 left-[11px]', none: 'bottom-0 left-0', noneSize: 8, swap: '-top-0.5 -right-0.5', swapSize: 12 },
  square: { box: 'size-8', size: 20, fill: 'top-0 left-0', stroke: 'top-3 left-3', none: 'bottom-0 left-0', noneSize: 8, swap: '-top-0.5 -right-0.5', swapSize: 12 },
}

/**
 * SwatchStack — The fill and stroke chips, one over the other.
 *
 * @param {string}   [fillColor='#FFFFFF']   the fill chip's colour
 * @param {string}   [strokeColor='#000000'] the stroke chip's colour
 * @param {'fill'|'stroke'} [activePaint='fill']  the chip on top
 * @param {Function} [onSwap]                `() => void`, the swap arrow, and either chip when there is no `onPick`
 * @param {Function} [onClear]               `() => void`, the small none marker
 * @param {Function} [onPick]                `(paint) => void`; with it a chip picks its paint instead of swapping
 * @param {'default'|'compact'|'square'} [variant='default']  `compact` round chips in a 32 cell, `square` square chips in a 32 cell with the stroke as a ring
 * @param {string}   [fillLabel='Fill color']    the fill chip's name
 * @param {string}   [strokeLabel='Stroke color'] the stroke chip's name
 * @param {string}   [swapLabel='Swap colors']   the swap arrow's name
 * @param {string}   [clearLabel='Clear color']  the none marker's name
 * @param {string}   [className]             extra classes
 */
export function SwatchStack({
  fillColor = '#FFFFFF',
  strokeColor = '#000000',
  activePaint = 'fill',
  onSwap,
  onClear,
  onPick,
  variant = 'default',
  className = '',
  fillLabel = 'Fill color',
  strokeLabel = 'Stroke color',
  swapLabel = 'Swap colors',
  clearLabel = 'Clear color',
}) {
  const look = STACK[variant] ?? STACK.default
  const square = variant === 'square'
  const round = square ? { radius: 'none' } : { radius: 'full', variant: 'halo' }
  const chip = (key, label, color) => {
    const none = isNone(color)
    const ring = square && key === 'stroke' && !none
    return (
      <span key={key} className={`absolute flex ${look[key]}`}>
        <Swatch {...round} size={look.size} hex={ring ? 'var(--kol-surface-primary)' : color} showTransparent={none} data-id={key} data-paint={label} aria-label={label}
          aria-pressed={onPick ? activePaint === key : undefined} onClick={onPick ? () => onPick(key) : onSwap}
          className="kol-swatch-stack-chip" />
        {ring && <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-4" style={{ borderColor: color }} />}
      </span>
    )
  }
  const fill = chip('fill', fillLabel, fillColor)
  const stroke = chip('stroke', strokeLabel, strokeColor)
  return (
    <div className={`kol-swatch-stack--${variant} relative shrink-0 ${look.box} ${className}`.trim()} data-swatch-stack={activePaint}>
      {activePaint === 'fill' ? [stroke, fill] : [fill, stroke]}
      <ButtonBase onClick={onSwap} aria-label={swapLabel} className={`kol-swatch-stack-swap absolute inline-flex text-fg ${look.swap}`}>
        <IconLoader name="swap" size={look.swapSize} className={look.swapSize === 12 ? 'kol-icon-hairline shrink-0' : undefined} />
      </ButtonBase>
      <span className={`absolute flex ${look.none}`}>
        <Swatch showTransparent radius="full" variant="halo" size={look.noneSize} aria-label={clearLabel} aria-pressed={undefined} onClick={onClear} />
      </span>
    </div>
  )
}

/**
 * SwatchControls — Fill and stroke chips with an eyedropper.
 *
 * @param {string}   [fillColor]        the fill chip's colour
 * @param {string}   [strokeColor]      the stroke chip's colour
 * @param {'fill'|'stroke'} [activePaint='fill']  the chip on top
 * @param {Function} [onSwap]           `() => void`, swap fill and stroke
 * @param {Function} [onClear]          `() => void`, no colour for the chip on top
 * @param {string}   [sampleColor]      the eyedropper's last colour
 * @param {Function} [onPick]           `() => void`, the eyedropper pressed
 * @param {boolean}  [eyedropDisabled=false]  the eyedropper cannot be pressed
 * @param {string}   [className]        extra classes
 */
export default function SwatchControls({
  fillColor,
  strokeColor,
  activePaint = 'fill',
  onSwap,
  onClear,
  sampleColor,
  onPick,
  eyedropDisabled = false,
  className = '',
}) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <SwatchStack
        fillColor={fillColor}
        strokeColor={strokeColor}
        activePaint={activePaint}
        onSwap={onSwap}
        onClear={onClear}
      />
      <Eyedropper sampleColor={sampleColor} onPick={onPick} disabled={eyedropDisabled} />
    </div>
  )
}
