import { useState } from 'react'
import Swatch from '../molecules/Swatch.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import PopoverPaint, { PopoverSolid } from './PopoverPaint.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'

const two = (n) => Math.round(n).toString(16).padStart(2, '0').toUpperCase()
const split = (color) => /^#[0-9a-f]{8}$/i.test(color ?? '') ? { color: color.slice(0, 7), opacity: Math.round((parseInt(color.slice(7), 16) / 255) * 100) } : { color, opacity: 100 }
const join = (value, opacity) => (opacity < 100 ? value + two((opacity / 100) * 255) : value)

/**
 * ColorPickerPopover — PopoverPaint by its old name, with the colour as one hex.
 *
 * @param {string}   [color]          `#RRGGBB`, `#RRGGBBAA`, any CSS colour, or empty for none
 * @param {Function} [onChange]       `(hex) => void`, `#RRGGBBAA` while the opacity is under 100
 * @param {'default'|'swatches'|'panel'} [variant='default']  `swatches` a swatch that opens a grid of `swatches`; `panel` is PopoverSolid
 * @param {Array[]}  [swatches]       `swatches`: `[name, hex]` pairs
 */
export default function ColorPickerPopover({ variant, color, onChange, swatches, ...props }) {
  if (variant === 'swatches') return <ColorPickerPopoverSwatches color={color} swatches={swatches} onChange={onChange} label={props.label} />
  if (variant === 'panel') return <PopoverSolid color={color} onChange={onChange} {...props} />
  const s = split(color)
  return <PopoverPaint {...props} color={s.color} opacity={s.opacity} onChange={({ value, opacity }) => onChange?.(join(value, opacity))} />
}

function ColorPickerPopoverSwatches({ color, swatches = [], onChange, label }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen })
  return (
    <span ref={popover.refs.setReference} className="kol-color-picker--swatches relative inline-flex">
      <Swatch hex={color} aria-label={`${label} ${color}`} aria-pressed={undefined} {...popover.getReferenceProps()} />
      <PopoverPanel popover={popover} className="flex p-2" floatingProps={{ 'aria-label': label }}>
        <SwatchGrid aria-label={label}>
          {swatches.map(([name, hex]) => <Swatch key={name} frame hex={hex} title={`${name} ${hex}`} aria-label={`${name} ${hex}`} selected={color === hex} onClick={() => { setOpen(false); onChange?.(hex) }} />)}
        </SwatchGrid>
      </PopoverPanel>
    </span>
  )
}
