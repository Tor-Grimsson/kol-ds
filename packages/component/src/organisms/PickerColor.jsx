import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import InputGroup from '../molecules/InputGroup.jsx'
import { AlphaStrip, GreyStrip, HueStrip, SBSquare } from './SpectrumControls.jsx'
import { hexToHsva, hsvaToHex } from '../hooks/colorMath.js'
import { colorText, parseColor } from '../hooks/colorText.js'

/* taxonomy-ok: organism — composes the SpectrumControls family, MenuDropdown and InputGroup */
const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--kol-accent-primary').trim().toUpperCase()
const toHsv = (hex) => hexToHsva(hex) ?? { hue: 0, sat: 0, val: 0 }
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const hexOf = (rgb) => '#' + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase()
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const gam = (c) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)
const W = [0.95047, 1, 1.08883]
const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116)
const fi = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27))
function hexToLab(hex) {
  const [r, g, b] = rgbOf(hex).map(lin)
  const xyz = [0.4124 * r + 0.3576 * g + 0.1805 * b, 0.2126 * r + 0.7152 * g + 0.0722 * b, 0.0193 * r + 0.1192 * g + 0.9505 * b].map((v, i) => f(v / W[i]))
  return [116 * xyz[1] - 16, 500 * (xyz[0] - xyz[1]), 200 * (xyz[1] - xyz[2])]
}
function labToHex([L, a, bb]) {
  const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - bb / 200
  const [x, y, z] = [fi(fx) * W[0], fi(fy) * W[1], fi(fz) * W[2]]
  return hexOf([3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.2040 * y + 1.0570 * z].map(gam))
}
const CHANNELS = {
  rgb: [0, 1, 2].map((i) => ({ key: 'RGB'[i], min: 0, max: 255, read: (hex) => rgbOf(hex)[i], write: (hex, v) => { const c = rgbOf(hex); c[i] = v; return hexOf(c) } })),
  hsb: [
    { key: 'H', min: 0, max: 360, read: (_, h) => h.hue, write: null, hsva: (h, v) => ({ ...h, hue: v }) },
    { key: 'S', min: 0, max: 100, read: (_, h) => h.sat, write: null, hsva: (h, v) => ({ ...h, sat: v }) },
    { key: 'B', min: 0, max: 100, read: (_, h) => h.val, write: null, hsva: (h, v) => ({ ...h, val: v }) },
  ],
  lab: [
    { key: 'L', min: 0, max: 100, read: (hex) => hexToLab(hex)[0], write: (hex, v) => { const l = hexToLab(hex); l[0] = v; return labToHex(l) } },
    { key: 'a', min: -128, max: 127, read: (hex) => hexToLab(hex)[1], write: (hex, v) => { const l = hexToLab(hex); l[1] = v; return labToHex(l) } },
    { key: 'b', min: -128, max: 127, read: (hex) => hexToLab(hex)[2], write: (hex, v) => { const l = hexToLab(hex); l[2] = v; return labToHex(l) } },
  ],
}

const BRIGHTNESS = { key: 'B', label: 'Brightness', icon: 'brightness', min: 0, max: 100, read: (_, h) => h.val, write: null, hsva: (h, v) => ({ ...h, val: v }) }

function ChannelStrip({ ch, hex, hsva, onHsva }) {
  const ref = useRef(null)
  const value = ch.read(hex, hsva)
  const at = (v) => (ch.hsva ? hsvaToHex({ ...ch.hsva(hsva, v), alpha: 1 }) : ch.write(hex, v))
  const stops = Array.from({ length: 9 }, (_, i) => at(ch.min + ((ch.max - ch.min) * i) / 8).slice(0, 7))
  const set = (v) => {
    const n = Math.min(ch.max, Math.max(ch.min, v))
    onHsva(ch.hsva ? ch.hsva(hsva, n) : { ...hexToHsva(ch.write(hex, n)), alpha: hsva.alpha })
  }
  const fromPointer = (e) => { const r = ref.current.getBoundingClientRect(); set(ch.min + ((e.clientX - r.left) / r.width) * (ch.max - ch.min)) }
  const pct = ((value - ch.min) / (ch.max - ch.min)) * 100
  return (
    <div className="flex items-center gap-2">
      <span className="flex w-4 shrink-0 items-center kol-mono-12 text-meta">{ch.icon ? <IconLoader name={ch.icon} size={16} className="text-oq-64" /> : ch.key}</span>
      <div ref={ref} role="slider" aria-label={ch.label ?? ch.key} aria-valuemin={ch.min} aria-valuemax={ch.max} aria-valuenow={Math.round(value)} tabIndex={0}
        className="relative h-4 flex-1 cursor-pointer rounded-full touch-none" style={{ background: `linear-gradient(to right, ${stops.join(', ')})` }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e) }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e) }}
        onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); set(value + d * (e.shiftKey ? 10 : 1)) } }}>
        <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${pct}%`, boxShadow: '0 0 0 2px var(--kol-color-white), 0 0 0 3px color-mix(in srgb, var(--kol-color-black) 35%, transparent)', background: hex.slice(0, 7) }} />
      </div>
      <Input size="xs" type="number" chars={3} width="56px" value={Math.round(value)} aria-label={`${ch.label ?? ch.key} value`} onChange={(e) => { const v = Number(e.target.value); if (!Number.isNaN(v)) set(v) }} />
    </div>
  )
}

const FORMATS = [['hex', 'Hex'], ['rgb', 'RGB'], ['css', 'CSS'], ['hsl', 'HSL'], ['hsb', 'HSB'], ['grs', 'GRS']].map(([value, label]) => ({ value, label }))
const NUMBERS = {
  rgb: [['Red', 255], ['Green', 255], ['Blue', 255]],
  hsl: [['Hue', 360], ['Saturation', 100], ['Lightness', 100]],
  hsb: [['Hue', 360], ['Saturation', 100], ['Brightness', 100]],
}

const hslOf = (hsv) => {
  const v = hsv.val / 100, l = v * (1 - hsv.sat / 200)
  return { s: l <= 0 || l >= 1 ? hsv.across ?? 0 : ((v - l) / Math.min(l, 1 - l)) * 100, l: l * 100 }
}
const fromHsl = (hue, s, l) => {
  const L = l / 100, v = L + (s / 100) * Math.min(L, 1 - L)
  return { hue, sat: v === 0 ? 0 : 200 * (1 - L / v), val: v * 100, across: s }
}
const toGrey = (hsv) => {
  const [r, g, b] = rgbOf(hsvaToHex({ ...hsv, alpha: 1 }))
  return { hue: hsv.hue, sat: 0, val: (0.299 * r + 0.587 * g + 0.114 * b) / 2.55 }
}
const greyAt = (x, y, corner) => ({ hue: 0, sat: 0, val: (y * (100 - (x * (100 - corner)) / 100)) / 100, x, y })
const spotOf = ({ val, x, y }, corner) => x != null ? { x, y }
  : val >= corner ? { x: corner >= 100 ? 0 : ((100 - val) / (100 - corner)) * 100, y: 100 } : { x: 100, y: (val / corner) * 100 }
const cssOf = (hex, opacity, alpha) => `${alpha ? 'rgba' : 'rgb'}(${rgbOf(hex).join(', ')}${alpha ? `, ${opacity / 100}` : ''})`
function readCss(text) {
  if (!CSS.supports('color', text)) return null
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.fillStyle = text
  const n = String(ctx.fillStyle).match(/^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/)
  if (n) return { hsv: toHsv(hexOf(n.slice(1, 4).map(Number))), opacity: Math.round(n[4] * 100) }
  return /^#[0-9a-f]{6}$/i.test(ctx.fillStyle) ? { hsv: toHsv(ctx.fillStyle), opacity: 100 } : null
}

/**
 * PickerColor — Picks one color: the square, the hue, the opacity and its value.
 *
 * @param {string}    [color]             the hex; unset, the accent
 * @param {number}    [opacity=100]       0 to 100
 * @param {Function}  [onChange]          `({ value, opacity }) => void`, on every drag and every color typed
 * @param {'hex'|'rgb'|'css'|'hsl'|'hsb'|'grs'} [format='hex']  how the value is written when it opens; the MenuDropdown beside it changes it. `hsl` has its own square, `grs` is the same square in grey, and the strip sets how dark its right side is
 * @param {boolean}   [alpha=true]        the opacity strip and field
 * @param {'hex'|'rgb'|'hsb'|'lab'} [mode]  sliders for that color model, in place of the choice beside the value
 * @param {boolean}   [brightness=false]  a brightness slider, with `mode` at `hex` or `rgb`
 * @param {ReactNode} [hexEnd]            a control at the end of the hex
 * @param {string}    [className]         extra classes
 */
export default function PickerColor({ color, opacity: opacityIn = 100, onChange, format: formatIn = 'hex', alpha = true, mode, brightness = false, hexEnd, className = '' }) {
  const [format, setFormat] = useState(formatIn)
  const [hsv, setHsv] = useState(() => { const c = toHsv(color ?? accent()); return formatIn === 'grs' ? toGrey(c) : c })
  const [opacity, setOpacity] = useState(opacityIn)
  useEffect(() => setOpacity(opacityIn), [opacityIn])
  const hex = hsvaToHex({ ...hsv, alpha: 1 })
  const grey = !mode && format === 'grs'
  const [corner, setCorner] = useState(20)
  const spot = grey ? spotOf(hsv, corner) : null
  useEffect(() => { if (color && color.toUpperCase() !== hex) setHsv(grey ? toGrey(toHsv(color)) : toHsv(color)) }, [color]) // eslint-disable-line react-hooks/exhaustive-deps
  const set = (next = hsv, o = opacity) => {
    const c = grey && next.sat ? toGrey(next) : next
    setHsv(c); setOpacity(o); onChange?.({ value: hsvaToHex({ ...c, alpha: 1 }), opacity: o })
  }
  const pickFormat = (f) => { setFormat(f); if (f === 'grs' && hsv.sat) set(toGrey(hsv)) }
  const eyedrop = async () => {
    if (!window.EyeDropper) return
    try { const { sRGBHex } = await new window.EyeDropper().open(); set(toHsv(sRGBHex)) } catch { return }
  }
  const hsl = !mode && format === 'hsl' ? hslOf(hsv) : null

  const type = (text) => {
    if (format === 'css') { const c = readCss(text); if (c) set(c.hsv, alpha ? c.opacity : opacity); return }
    const next = parseColor('Hex', text.replace(/^#/, ''))
    if (next) set(next)
  }
  const typeNumber = (i, text, max) => {
    const n = parseFloat(text)
    if (!Number.isFinite(n)) return
    const all = colorText(format.toUpperCase(), hex, hsv).split(', ').map(Number)
    if (format === 'hsl') { all[1] = Math.round(hsl.s); all[2] = Math.round(hsl.l) }
    all[i] = Math.max(0, Math.min(max, n))
    if (format === 'rgb') set(toHsv(hexOf(all)))
    else if (format === 'hsl') set(fromHsl(...all))
    else set({ hue: all[0], sat: all[1], val: all[2] })
  }
  const numbers = format === 'rgb' ? rgbOf(hex) : format === 'hsl' ? [hsv.hue, hsl?.s, hsl?.l] : [hsv.hue, hsv.sat, hsv.val]
  const opacityField = alpha && (mode || format !== 'css') && (
    <Input key="opacity" size="xs" aria-label="Opacity" suffix="%" value={String(opacity)}
      onCommit={(t) => { const o = parseInt(t, 10); if (o >= 0 && o <= 100) set(hsv, o) }} width={45} className="shrink-0" inputClassName="min-w-[18px] flex-none [field-sizing:content]" />
  )
  const fields = !mode && NUMBERS[format]
    ? NUMBERS[format].map(([name, max], i) => (
      <Input key={name} size="xs" aria-label={name} value={String(Math.round(numbers[i]))} onCommit={(t) => typeNumber(i, t, max)} className="kol-picker-number min-w-0 flex-1" inputClassName="text-center" />
    ))
    : grey
      ? [<Input key="grey" size="xs" aria-label="Grey" value={String(Math.round(hsv.val))} onCommit={(t) => { const n = parseFloat(t); if (n >= 0 && n <= 100) set({ hue: hsv.hue, sat: 0, val: n }) }} className="min-w-0 flex-1" />]
      : !mode || mode === 'hex'
        ? [<Input key="value" size="xs" aria-label={format === 'css' ? 'CSS' : 'Hex'} value={!mode && format === 'css' ? cssOf(hex, opacity, alpha) : hex.slice(1)} onCommit={type}
          slotRight={mode || format === 'hex' ? hexEnd : undefined} className="min-w-0 flex-1" inputClassName={!mode && format === 'css' ? 'text-center' : undefined} />]
        : []

  return (
    <div className={`kol-picker-color flex w-full flex-col gap-3 ${className}`.trim()}>
      <SBSquare hue={hsv.hue} sat={grey ? spot.x : hsl ? hsl.s : hsv.sat} val={grey ? spot.y : hsl ? hsl.l : hsv.val} lightness={!!hsl} grey={grey ? corner : undefined}
        onChange={(x, y) => set(grey ? greyAt(x, y, corner) : hsl ? fromHsl(hsv.hue, x, y) : { hue: hsv.hue, sat: x, val: y })} className="rounded-sm" />
      <div className="flex items-center gap-2">
        <Button iconOnly="eyedropper" aria-label="Eyedropper" onClick={eyedrop} />
        <div className="flex flex-1 flex-col gap-2">
          {grey
            ? <GreyStrip value={corner / 100} onChange={(v) => { setCorner(v * 100); set(greyAt(spot.x, spot.y, v * 100)) }} />
            : <HueStrip hue={hsv.hue} onChange={(h) => set({ ...hsv, hue: h })} />}
          {alpha && <AlphaStrip alpha={opacity / 100} color={hex} onChange={(a) => set(hsv, Math.round(a * 100))} />}
        </div>
      </div>
      {mode && mode !== 'hex' && CHANNELS[mode].map((ch) => <ChannelStrip key={ch.key} ch={ch} hex={hex} hsva={hsv} onHsva={(h) => set({ hue: h.hue, sat: h.sat, val: h.val })} />)}
      {mode && brightness && (mode === 'hex' || mode === 'rgb') && <ChannelStrip ch={BRIGHTNESS} hex={hex} hsva={hsv} onHsva={(h) => set({ hue: h.hue, sat: h.sat, val: h.val })} />}
      <div className="kol-picker-value flex gap-2">
        {!mode && <MenuDropdown value={format} onChange={pickFormat} options={FORMATS} ariaLabel="Format" className="shrink-0" />}
        <InputGroup size="xs" aria-label="Color" className="min-w-0 flex-1">{fields}{opacityField}</InputGroup>
      </div>
    </div>
  )
}
