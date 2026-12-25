import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import SwatchStack from '../molecules/SwatchStack.jsx'
import { HueStrip, SBSquare, WheelTriangle } from './SpectrumControls.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'
import { hexToHsva, hsvaToHex } from '../hooks/colorMath.js'

/* taxonomy-ok: organism — composes PopoverPanel, SwatchStack, the SpectrumControls family, MenuDropdown, ControlSlider rows and Input */
/**
 * WindowColor — The editor's Color window. the editor's Color window beside its left rail, from kol-fxr's `editor/shell/windows/WindowColor.jsx`
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.16). In its order: the top row (the fill and stroke swatches with the
 * focused one in front, swap and None; the eyedropper; Opacity), the view picker (Hue, Wheel, HSL, RGB), then the view:
 * Hue is the hue strip over the saturation and brightness square, HSL and RGB three slider rows, Wheel the wheel and
 * triangle; then Add style. It holds no colour: every change is the host's (kol-fxr writes its colour target).
 *
 * @param {string}   hex  the colour in front (`#RRGGBB`), or null
 * @param {string}   fillHex  the fill swatch; `strokeHex` the stroke swatch
 * @param {'fill'|'stroke'} activePaint  the one in front; `onActivePaint(paint)`
 * @param {Function} onSwap  swap fill and stroke
 * @param {Function} onChange  (hex upper case, or null for None)
 * @param {Function} onEyedrop  the eyedropper
 * @param {number}   opacity  0 to 100; `onOpacity(value)`
 * @param {Function} onAddStyle  (hex): keep the colour in front as a colour style
 * @param {Function} onClose
 */
const hexToHsv = (hex) => { const c = hexToHsva(hex) ?? { hue: 0, sat: 0, val: 0 }; return { h: c.hue, s: c.sat / 100, v: c.val / 100 } }
const hsvToHex = ({ h, s, v }) => hsvaToHex({ hue: h, sat: s * 100, val: v * 100 })

const MODES = [{ value: 'hue', label: 'Hue' }, { value: 'wheel', label: 'Wheel' }, { value: 'hsl', label: 'HSL' }, { value: 'rgb', label: 'RGB' }]

const rgbOf = (hex) => { const n = parseInt(hex.replace('#', '').slice(0, 6), 16); return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 } }
const hexOfRgb = ({ r, g, b }) => '#' + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('').toUpperCase()
function hslOf(hex) {
  const { r, g, b } = rgbOf(hex), R = r / 255, G = g / 255, B = b / 255
  const max = Math.max(R, G, B), min = Math.min(R, G, B), l = (max + min) / 2, d = max - min
  if (!d) return { h: 0, s: 0, l: l * 100 }
  const s = d / (1 - Math.abs(2 * l - 1))
  const h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4
  return { h: (h * 60 + 360) % 360, s: s * 100, l: l * 100 }
}
function hexOfHsl({ h, s, l }) {
  const S = s / 100, L = l / 100, k = (n) => (n + h / 30) % 12, a = S * Math.min(L, 1 - L)
  const f = (n) => L - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))
  return hexOfRgb({ r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 })
}

function OpacityField({ value, onChange }) {
  return (
    <label className="ml-auto flex items-center gap-2">
      <span className="text-[11px] leading-[15px] text-oq-64">Opacity</span>
      <Input size="xs" key={value} aria-label="Opacity" defaultValue={`${value}%`} className="w-16"
        onBlur={(e) => { const v = Math.round(parseFloat(e.target.value)); if (Number.isFinite(v)) onChange?.(Math.max(0, Math.min(100, v))); else e.target.value = `${value}%` }}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
    </label>
  )
}

const Row = ({ label, value, max, unit = '', onChange }) => (
  <LabeledControl horizontal label={label}><ControlGroup className="min-w-0 flex-1" aria-label={label} min={0} max={max} value={Math.round(value)} formatValue={(v) => `${v}${unit}`} onChange={onChange} readout="text"><ControlSlider /></ControlGroup></LabeledControl>
)

export default function WindowColor({ hex, fillHex, strokeHex, activePaint, onActivePaint, onSwap, onChange, onEyedrop, opacity = 100, onOpacity, onAddStyle, onClose }) {
  const [mode, setMode] = useState('hue')
  const set = (next) => onChange?.(next.toUpperCase())
  const hsv = hexToHsv(hex)
  return (
    <PopoverPanel variant="window" title="Color" name="color" onClose={onClose}>
      <div className="flex items-center gap-1">
        <SwatchStack variant="square" fillColor={fillHex} strokeColor={strokeHex} activePaint={activePaint} onPick={onActivePaint}
          onSwap={onSwap} onClear={() => onChange?.(null)} fillLabel="Fill" strokeLabel="Stroke" swapLabel="Swap fill and stroke" clearLabel="None" />
        <Button iconOnly="eyedropper" aria-label="Eyedropper" onClick={onEyedrop}/>
        <OpacityField value={opacity} onChange={onOpacity} />
      </div>
      <MenuDropdown fused={false} ariaLabel="Color view" options={MODES} value={mode} onChange={setMode} className="w-full" />
      {mode === 'hue' && (
        <div className="flex flex-col gap-3" data-color-view="hue">
          <HueStrip hue={hsv.h} onChange={(h) => set(hsvToHex({ ...hsv, h }))} />
          <SBSquare hue={hsv.h} sat={hsv.s * 100} val={hsv.v * 100} onChange={(sat, val) => set(hsvToHex({ ...hsv, s: sat / 100, v: val / 100 }))} className="rounded-[var(--kol-radius-4)]" />
        </div>
      )}
      {mode === 'wheel' && (
        <div className="flex flex-col" data-color-view="wheel">
          <WheelTriangle hue={hsv.h} sat={hsv.s * 100} val={hsv.v * 100}
            onChangeHue={(h) => set(hsvToHex({ ...hsv, h }))}
            onChangeSV={(s, v) => set(hsvToHex({ h: hsv.h, s: s / 100, v: v / 100 }))} />
        </div>
      )}
      {mode === 'rgb' && (() => {
        const c = rgbOf(hex)
        return (
          <div className="flex flex-col gap-2" data-color-view="rgb">
            {['r', 'g', 'b'].map((k) => <Row key={k} label={k.toUpperCase()} value={c[k]} max={255} onChange={(v) => set(hexOfRgb({ ...c, [k]: v }))} />)}
          </div>
        )
      })()}
      {mode === 'hsl' && (() => {
        const c = hslOf(hex)
        return (
          <div className="flex flex-col gap-2" data-color-view="hsl">
            <Row label="H" value={c.h} max={360} unit="°" onChange={(v) => set(hexOfHsl({ ...c, h: v }))} />
            <Row label="S" value={c.s} max={100} unit="%" onChange={(v) => set(hexOfHsl({ ...c, s: v }))} />
            <Row label="L" value={c.l} max={100} unit="%" onChange={(v) => set(hexOfHsl({ ...c, l: v }))} />
          </div>
        )
      })()}
      {hex && <Button className="w-full" onClick={() => onAddStyle?.(hex)}>Add style</Button>}
    </PopoverPanel>
  )
}
