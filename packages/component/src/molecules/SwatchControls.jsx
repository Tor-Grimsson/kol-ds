import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Eyedropper from './Eyedropper.jsx'
import Swatch from './Swatch.jsx'

const FILL_SLOT   = 'left-[5px] top-[6px]'
const STROKE_SLOT = 'left-[15px] top-[16px]'

function PaintChip({ id, label, color, slot, onSwap, onPick, active }) {
  return (
    <span className={`absolute ${slot}`}>
      <Swatch
        hex={color}
        size={22}
        radius="full"
        variant="halo"
        onClick={onPick ? () => onPick(id) : onSwap}
        selected={Boolean(onPick && active)}
        data-id={id}
        aria-label={label}
      />
    </span>
  )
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
 * @param {string}   [className]             compact and square: extra classes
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
  if (variant === 'square') {
    const none = (c) => c == null || c === 'none' || c === 'transparent'
    const chip = (key, label, pos) => {
      const c = key === 'fill' ? fillColor : strokeColor
      return (
        <ButtonBase key={key} hover={false} aria-label={label} onClick={onPick ? () => onPick(key) : onSwap} aria-pressed={onPick ? activePaint === key : undefined} data-paint={label}
          className={`kol-swatch-stack-chip kol-swatch-stack-chip--${key}${none(c) ? ' is-none' : ''} absolute size-5 ${pos}`}
          style={none(c) ? undefined : { '--kol-swatch-paint': c }} />
      )
    }
    const fill = chip('fill', fillLabel, 'top-0 left-0')
    const stroke = chip('stroke', strokeLabel, 'top-3 left-3')
    return (
      <div className={`kol-swatch-stack--square relative size-8 shrink-0 ${className}`.trim()} data-swatch-stack={activePaint}>
        {activePaint === 'fill' ? [stroke, fill] : [fill, stroke]}
        <ButtonBase aria-label={swapLabel} onClick={onSwap} className="kol-swatch-stack-swap absolute top-0 right-0 inline-flex">
          <IconLoader name="swap" size={12} className="kol-icon-hairline shrink-0" />
        </ButtonBase>
        <ButtonBase hover={false} aria-label={clearLabel} onClick={onClear} className="kol-swatch-stack-none absolute bottom-0 left-0 size-2 overflow-hidden rounded-full" />
      </div>
    )
  }
  if (variant === 'compact') {
    const chip = (key, label, pos) => (
      <ButtonBase key={key} hover={false} aria-label={label} onClick={onPick ? () => onPick(key) : onSwap} aria-pressed={onPick ? activePaint === key : undefined} data-paint={label}
        className={`kol-swatch-stack-chip absolute size-4 rounded-full ${pos}`}
        style={{ background: key === 'fill' ? fillColor : strokeColor }} />
    )
    const fill = chip('fill', fillLabel, 'top-1 left-1')
    const stroke = chip('stroke', strokeLabel, 'top-3 left-[11px]')
    return (
      <div className={`kol-swatch-stack--compact relative size-8 shrink-0 ${className}`.trim()} data-swatch-stack={activePaint}>
        {activePaint === 'fill' ? [stroke, fill] : [fill, stroke]}
        <ButtonBase aria-label={swapLabel} onClick={onSwap} className="kol-swatch-stack-swap absolute top-0 right-0 inline-flex">
          <IconLoader name="swap" size={12} className="kol-icon-hairline shrink-0" />
        </ButtonBase>
        <ButtonBase hover={false} aria-label={clearLabel} onClick={onClear} className="kol-swatch-stack-none absolute bottom-0 left-0 size-2 overflow-hidden rounded-full" />
      </div>
    )
  }

  const fill   = <PaintChip key="fill"   id="fill"   label={fillLabel}   color={fillColor}   slot={FILL_SLOT}   onSwap={onSwap} onPick={onPick} active={activePaint === 'fill'} />
  const stroke = <PaintChip key="stroke" id="stroke" label={strokeLabel} color={strokeColor} slot={STROKE_SLOT} onSwap={onSwap} onPick={onPick} active={activePaint === 'stroke'} />

  const chips = activePaint === 'fill' ? [stroke, fill] : [fill, stroke]

  return (
    <div className="relative shrink-0 w-11 h-11">
      {chips}
      <SwapButton onSwap={onSwap} label={swapLabel} />
      <NoneMarker onClear={onClear} label={clearLabel} />
    </div>
  )
}

function SwapButton({ onSwap, label = 'Swap colors' }) {
  return (
    <ButtonBase onClick={onSwap} aria-label={label} className="kol-swatch-stack-swap absolute left-[28px] top-0 inline-flex text-fg">
      <IconLoader name="swap" size={16} />
    </ButtonBase>
  )
}

function NoneMarker({ onClear, label = 'Clear color' }) {
  return (
    <ButtonBase hover={false} onClick={onClear} aria-label={label} className="kol-swatch-none-marker absolute left-[1px] top-[32px] w-2.5 h-2.5 rounded-full overflow-hidden" />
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
