import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Input from '../atoms/Input.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import Slider from '../molecules/Slider.jsx'
import SliderStops from '../molecules/SliderStops.jsx'
import Swatch from '../molecules/Swatch.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel, Tooltip, usePopover } from '../utilities/Popover.jsx'
import { AlphaStrip, HueStrip, SBSquare } from './SpectrumControls.jsx'
import { hexToHsva, hsvaToHex } from '../hooks/colorMath.js'
import { colorText, parseColor } from '../hooks/colorText.js'
import { resolveCssColor } from '../hooks/cssVar.js'

/* taxonomy-ok: organism — composes the SpectrumControls family, SliderStops, SwatchGrid, TabsRow and OptionRow in a popover */
const PAINTS = [
  { value: 'Solid', icon: 'square' },
  { value: 'Gradient', icon: 'contrast' },
  { value: 'Pattern', icon: 'ptrn-dot' },
  { value: 'Image', icon: 'image' },
  { value: 'Video', icon: 'video' },
]
const PAGE_TOKENS = ['--kol-surface-primary', '--kol-surface-secondary', '--kol-oq-08', '--kol-oq-16', '--kol-oq-24', '--kol-surface-on-primary', '--kol-oq-64', '--kol-accent-primary', '--ui-info', '--ui-success', '--ui-error', '--color-link']
const SWATCH = { xs: 16, sm: 24 }
const pageColor = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toUpperCase()
const toHsv = (hex) => hexToHsva(hex) ?? { hue: 0, sat: 0, val: 0 }
const isNone = (c) => !c || c === 'transparent'

export const PICKER_MODES = [{ value: 'hex', label: 'HEX' }, { value: 'rgb', label: 'RGB' }, { value: 'hsb', label: 'HSB' }, { value: 'lab', label: 'Lab' }]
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
        <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${pct}%`, boxShadow: '0 0 0 2px #fff, 0 0 0 3px rgba(0,0,0,0.35)', background: hex.slice(0, 7) }} />
      </div>
      <Input size="xs" type="number" chars={3} width="56px" value={Math.round(value)} aria-label={`${ch.label ?? ch.key} value`} onChange={(e) => { const v = Number(e.target.value); if (!Number.isNaN(v)) set(v) }} />
    </div>
  )
}
function cssToHex(css) {
  const n = css.match(/[\d.]+/g)
  if (!n || n.length < 3) return '#000000'
  return hsvaToHex({ ...hexToHsva('#' + n.slice(0, 3).map((v) => Math.round(+v).toString(16).padStart(2, '0')).join('')), alpha: 1 })
}

/**
 * ColorPicker — Picks a colour: a solid, a gradient, a pattern, an image or a video.
 *
 * Alone it is a swatch that opens the picker. With `anchor` and `open` it opens beside your own button, and with
 * `inline` it sits in the page. It keeps no paint: every change goes to you.
 *
 * @param {string}   [color]          the solid's hex
 * @param {number}   [opacity=100]    the solid's opacity, 0 to 100
 * @param {Function} [onChange]       `({ value, opacity }) => void`, on every drag and every colour typed
 * @param {boolean}  [alpha=true]     the opacity strip and field
 * @param {string}   [label='Color']  its name
 * @param {'xs'|'sm'} [size='xs']     the swatch, 16 or 24
 * @param {ReactNode} [trigger]       opens the picker in place of the swatch
 * @param {string}   [defaultValue]   the colour Alt and a press on the swatch go back to
 * @param {Element}  [anchor]         your button it opens beside
 * @param {boolean}  [open]           with `anchor`: shown or not
 * @param {Function} [onClose]        with `anchor`: Escape or a press outside
 * @param {string}   [placement]      where it opens
 * @param {boolean}  [inline=false]   the picker in the page
 * @param {ReactNode} [title]         a title over the picker
 * @param {boolean}  [modes=false]    a choice of HEX, RGB, HSB and Lab over the picker, each with its own sliders
 * @param {string}   [kind='Solid']   the paint shown: Solid, Gradient, Pattern, Image or Video
 * @param {string[]} [kinds]          the paints offered; unset all five, `[]` a solid alone
 * @param {Function} [onKind]         `(kind) => void`
 * @param {Object}   [gradient]       `{ kind, kinds, onKind, stops, selected, onSelect, background, onMove, onCommit, onAdd, onRemove, onColor }`
 * @param {Object}   [media]          `{ src, preview, onFile, onLibrary, mode, modes, onMode, tile, onTile }`
 * @param {Object}   [pattern]        `{ source, sources, onSource, params }`
 * @param {Object}   [library]        `{ styles, colors, onPick, onAdd }`; with it, Custom and Libraries tabs on top
 * @param {string[]} [swatches]       the colours under "On this page"; unset, the theme's own
 * @param {ReactNode} [hexEnd]        a control at the end of the colour field
 * @param {ReactNode|Function} [footer]  more at the bottom, or `({ close }) => node`
 * @param {string}   [className]      extra classes on the swatch, or on the picker when `inline`
 */
export default function ColorPicker(props) {
  if (props.inline) return <ColorPickerInline {...props} />
  if (props.anchor !== undefined || props.open !== undefined) return <ColorPickerWindow {...props} />
  return <ColorPickerSwatch {...props} />
}

/**
 * PopoverSolid — ColorPicker with one solid colour, beside your own button.
 *
 * @param {string}   [color]          the hex
 * @param {number}   [opacity=100]    0 to 100
 * @param {Function} [onChange]       `({ value, opacity }) => void`
 * @param {Object}   [library]        `{ styles, colors, onAdd }`; with it, Custom and Libraries tabs on top
 */
export function PopoverSolid({ color, opacity = 100, onChange, library, ...props }) {
  const [shown, setShown] = useState({ hex: color, opacity })
  useEffect(() => setShown({ hex: color, opacity }), [color, opacity])
  const change = (v) => { setShown({ hex: v.value, opacity: v.opacity }); onChange?.(v) }
  return <ColorPicker {...props} open={props.open ?? false} kinds={[]} color={shown.hex} opacity={shown.opacity} onChange={change}
    library={library && { ...library, onPick: (hex, o) => change({ value: hex, opacity: o }) }} />
}

function ColorPickerWindow({ anchor, open, onClose, placement = 'left-start', ...body }) {
  return (
    <PopoverPanel anchor={anchor} open={open} onClose={onClose} placement={placement} header={false} aria-label="Color"
      width={body.kind === 'Pattern' ? 'var(--spacing-pane, 320px)' : undefined}>
      <Body {...body} onClose={onClose} />
    </PopoverPanel>
  )
}

function ColorPickerSwatch({ color, opacity, onChange, defaultValue, size = 'xs', label = 'Color', trigger, placement = 'bottom-end', className = '', ...body }) {
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState(null)
  const anchor = useRef(null)
  const none = isNone(color)
  const popover = usePopover({
    open,
    placement,
    offset: 4,
    onOpenChange: (next, event) => {
      if (next && event?.altKey) {
        if (defaultValue !== undefined) onChange?.({ value: defaultValue, opacity: 100 })
        return
      }
      if (next) setStart(none ? '#000000' : hexToHsva(color) ? color.slice(0, 7) : cssToHex(resolveCssColor(color, anchor.current)))
      setOpen(next)
    },
  })
  return (
    <>
      <span ref={(n) => { anchor.current = n; popover.refs.setReference(n) }} className="inline-flex shrink-0">
        <ButtonBase hover={false} {...popover.getReferenceProps()} aria-label={`${label}: ${none ? 'none' : color}`} aria-expanded={open}
          className={`inline-flex shrink-0 rounded ${className}`.trim()}>
          {trigger ?? <Swatch hex={none ? null : color} size={SWATCH[size] ?? SWATCH.xs} showTransparent={none} transparentTone="error" />}
        </ButtonBase>
      </span>
      {open && (
        <PopoverPanel popover={popover} panel={false} className="kol-panel-shell flex flex-col overflow-hidden" floatingProps={{ role: 'dialog', 'aria-label': label }}>
          <Body {...body} kinds={body.kinds ?? []} color={start} opacity={opacity} onChange={onChange} close={() => setOpen(false)} />
        </PopoverPanel>
      )}
    </>
  )
}

function ColorPickerInline({ className = '', ...body }) {
  return <div className={`flex w-full flex-col ${className}`.trim()}><Body {...body} kinds={body.kinds ?? []} flat /></div>
}

function Body({ kind = 'Solid', kinds, onKind, color, opacity = 100, onChange, alpha = true, gradient, media, pattern, library, swatches, slot,
  title, modes = false, hexEnd, footer, onClose, close, flat = false }) {
  const [tab, setTab] = useState('Custom')
  const [mode, setMode] = useState('hex')
  const stops = kind === 'Gradient' ? gradient?.stops : null
  const at = stops ? Math.min(gradient.selected ?? 0, stops.length - 1) : 0
  const current = stops ? { hex: stops[at]?.color, opacity: Math.round((stops[at]?.opacity ?? 1) * 100) } : kind === 'Solid' ? { hex: color, opacity } : null
  const closer = onClose && <Button size="xs" variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} />
  const head = !!(library || title || modes)
  const row = kinds?.length === 0 ? null : (
    <div className="flex items-center gap-1">
      {PAINTS.filter((p) => !kinds || kinds.includes(p.value)).map((p) => (
        <Button key={p.value} iconOnly={p.icon} aria-label={p.value} pressed={p.value === kind} onClick={() => p.value !== kind && onKind?.(p.value)} />
      ))}
      {!head && closer && <span className="ml-auto">{closer}</span>}
    </div>
  )
  const pad = flat ? '' : 'px-4 pb-4'
  const custom = tab !== 'Libraries' || !library
  const extras = typeof footer === 'function' ? footer({ close: close ?? onClose }) : footer
  return (
    <div className={`flex flex-col${head || flat ? '' : ' pt-4'}`} key={`${kind}:${pattern?.source ?? ''}`} data-paint-kind={kind} data-paint-slot={slot}>
      {head && (
        <header className={`flex shrink-0 items-center gap-1 ${flat ? 'pb-3' : 'py-2 pr-2 pl-4'}`}>
          {library && <TabsRow variant="track" tabs={['Custom', 'Libraries']} value={tab} onChange={setTab} className="mr-auto" />}
          {title && <h2 className="kol-panel-shell-title min-w-0 flex-1 truncate">{title}</h2>}
          {modes && <Dropdown size="xs" value={mode} onChange={setMode} options={PICKER_MODES} ariaLabel="Color mode" className={title ? '' : 'ml-auto'} />}
          {library && (
            <Tooltip label="Add style">
              <Button iconOnly="plus" aria-label="Add style" disabled={!/^#[0-9a-f]{6}$/i.test(current?.hex ?? '')}
                onClick={() => { library.onAdd?.(current); setTab('Libraries') }} />
            </Tooltip>
          )}
          {closer}
        </header>
      )}
      {!custom && <LibraryBody library={library} value={current?.hex} />}
      {custom && kind === 'Solid' && <ColorBlock pad={pad} head={row} color={color} opacity={opacity} alpha={alpha} hexEnd={hexEnd} onChange={onChange} swatches={swatches} mode={modes ? mode : null} flat={flat} />}
      {custom && kind === 'Gradient' && gradient && (
        <ColorBlock pad={pad} swatches={swatches} color={stops[at]?.color} opacity={current.opacity} alpha={alpha} hexEnd={hexEnd} onChange={gradient.onColor} head={(
          <>
            {row}
            <Dropdown fused={false} value={gradient.kind} options={gradient.kinds} data-gradient-kind={gradient.kind} className="w-full" onChange={gradient.onKind} />
            <SliderStops stops={stops} background={gradient.background} selected={at} onSelect={gradient.onSelect}
              onChange={gradient.onMove} onCommit={gradient.onCommit} onAdd={gradient.onAdd} onRemove={gradient.onRemove} />
          </>
        )} />
      )}
      {custom && (kind === 'Image' || kind === 'Video') && media && <div className={`flex flex-col gap-3 ${pad}`}>{row}<MediaBody {...media} video={kind === 'Video'} /></div>}
      {custom && kind === 'Pattern' && pattern && (
        <div className={`flex flex-col gap-3 ${pad}`}>
          {row}
          <Dropdown fused={false} value={pattern.source ?? ''} options={pattern.sources} data-paint-source={pattern.source ?? ''} className="w-full"
            onChange={(s) => s !== pattern.source && pattern.onSource?.(s)} />
          {pattern.params && <div className="-mx-4 flex flex-col">{pattern.params}</div>}
        </div>
      )}
      {extras && <div className={`flex flex-col gap-2 ${flat ? 'pt-3' : 'px-4 pb-4'}`}>{extras}</div>}
    </div>
  )
}

function LibraryBody({ library, value }) {
  const v = value?.toUpperCase()
  return (
    <div className="flex flex-col gap-3 px-4 pb-4" data-paint-library>
      {library.styles?.length > 0 && (
        <div className="-mx-2 flex flex-col">
          {library.styles.map((st) => {
            const on = String(st.hex).toUpperCase() === v
            return (
              <OptionRow as="button" size="xs" key={st.id} type="button" data-library-style={st.name} selected={on} aria-pressed={on}
                onClick={() => library.onPick?.(st.hex, Math.round((st.opacity ?? 1) * 100))}
                leading={<span className="size-4 shrink-0 rounded-xs ring-1 ring-ui-line" style={{ background: st.hex, opacity: st.opacity ?? 1 }} />}
                label={st.name} />
            )
          })}
        </div>
      )}
      {library.colors?.length > 0 && <SwatchGrid colors={library.colors} value={v} onChange={(c) => library.onPick?.(c, 100)} />}
    </div>
  )
}

function ColorBlock({ head, color, opacity: opacityIn = 100, alpha, hexEnd, onChange, swatches, pad, mode = null, flat = false }) {
  const [hsv, setHsv] = useState(() => toHsv(color ?? pageColor('--kol-accent-primary')))
  const [opacity, setOpacity] = useState(opacityIn)
  useEffect(() => setOpacity(opacityIn), [opacityIn])
  const [format, setFormat] = useState('Hex')
  const hex = hsvaToHex({ ...hsv, alpha: 1 })
  useEffect(() => { if (color && color.toUpperCase() !== hsvaToHex({ ...hsv, alpha: 1 })) setHsv(toHsv(color)) }, [color]) // eslint-disable-line react-hooks/exhaustive-deps
  const colors = swatches ?? PAGE_TOKENS.map(pageColor)
  const set = (next = hsv, o = opacity) => { setHsv(next); setOpacity(o); onChange?.({ value: hsvaToHex({ ...next, alpha: 1 }), opacity: o }) }
  const eyedrop = async () => {
    if (!window.EyeDropper) return
    try { const { sRGBHex } = await new window.EyeDropper().open(); set(toHsv(sRGBHex)) } catch { return }
  }
  return (
    <>
      <div className={`flex flex-col gap-3 ${pad}`}>
        {head}
        <SBSquare hue={hsv.hue} sat={hsv.sat} val={hsv.val} onChange={(sat, val) => set({ ...hsv, sat, val })} className="rounded-sm" />
        <div className="flex items-center gap-2">
          <Button iconOnly="eyedropper" aria-label="Eyedropper" onClick={eyedrop} />
          <div className="flex flex-1 flex-col gap-2">
            <HueStrip hue={hsv.hue} onChange={(h) => set({ ...hsv, hue: h })} />
            {alpha && <AlphaStrip alpha={opacity / 100} color={hex} onChange={(a) => set(hsv, Math.round(a * 100))} />}
          </div>
        </div>
        {mode && mode !== 'hex' && CHANNELS[mode].map((ch) => <ChannelStrip key={ch.key} ch={ch} hex={hex} hsva={hsv} onHsva={(h) => set({ hue: h.hue, sat: h.sat, val: h.val })} />)}
        {mode && flat && (mode === 'hex' || mode === 'rgb') && <ChannelStrip ch={BRIGHTNESS} hex={hex} hsva={hsv} onHsva={(h) => set({ hue: h.hue, sat: h.sat, val: h.val })} />}
        <div className="flex gap-1">
          {!mode && <Dropdown fused={false} value={format} onChange={setFormat} options={['Hex', 'RGB', 'HSL', 'HSB']} className="w-16 shrink-0" />}
          {(!mode || mode === 'hex') && <Input size="xs"
            key={`${format}${hex}`}
            aria-label={format}
            defaultValue={colorText(format, hex, hsv)}
            onBlur={(e) => { const next = parseColor(format, e.target.value); if (next) set(next) }}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            slotRight={hexEnd}
            className="flex-1"
          />}
          {alpha && (
            <Input size="xs"
              key={`o${opacity}`}
              aria-label="Opacity"
              defaultValue={`${opacity}%`}
              onBlur={(e) => { const o = parseInt(e.target.value, 10); if (o >= 0 && o <= 100) set(hsv, o) }}
              onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
              className="w-16 shrink-0"
            />
          )}
        </div>
      </div>
      <div role="separator" className="kol-color-popover-rule h-px shrink-0" />
      <div className={`flex flex-col gap-3 ${pad ? 'px-4 py-3' : 'py-3'}`}>
        <Dropdown fused={false} value="On this page" options={['On this page']} className="w-full" />
        <SwatchGrid colors={colors} value={hex} onChange={(c) => set(toHsv(c))} />
      </div>
    </>
  )
}

function MediaBody({ video, src, preview, onFile, onLibrary, mode, modes = [], onMode, tile, onTile }) {
  const [input, setInput] = useState(null)
  const type = video ? 'video' : 'image'
  return (
    <>
      <div data-paint-preview="" className="flex h-28 items-center justify-center overflow-hidden rounded-sm bg-[var(--kol-app-well)] bg-contain bg-center bg-no-repeat"
        style={!video && src ? preview : undefined}>
        {video && src
          ? <video src={src} muted autoPlay loop playsInline className="max-h-full max-w-full" />
          : !src && <IconLoader name={type} size={20} className="text-oq-64" />}
      </div>
      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => input?.click()}>Choose {type}…</Button>
        <Button className="flex-1" onClick={onLibrary}>Library…</Button>
      </div>
      <input ref={setInput} type="file" accept={`${type}/*`} className="hidden" data-paint-file=""
        onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onFile?.(f) }} />
      <Dropdown fused={false} value={mode} options={modes} onChange={onMode} data-paint-mode={mode} className="w-full" />
      {mode === 'tile' && (
        <Slider variant="minimal" readout="value" aria-label="Tile" value={tile ?? 25} min={2} max={100} step={1} formatValue={(v) => `${v}%`} onChange={onTile} />
      )}
    </>
  )
}
