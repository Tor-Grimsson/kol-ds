import { useEffect, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import Slider from '../molecules/Slider.jsx'
import SliderStops from '../molecules/SliderStops.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel, Tooltip } from '../utilities/Popover.jsx'
import { AlphaStrip, HueStrip, SBSquare } from './SpectrumControls.jsx'
import { hexToHsva, hsvaToHex } from '../hooks/colorMath.js'
import { colorText, parseColor } from '../hooks/colorText.js'

/* taxonomy-ok: organism — composes PopoverPanel, TabsRow, the SpectrumControls family, SliderStops, SwatchGrid and OptionRow */
/**
 * PopoverPaint — the paint picker beside a rail, from kol-fxr's `editor/ui/PopoverPaint.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.2): Figma's paint picker. The header: Custom and Libraries with the plus (only when a
 * `library` is handed in). The paint row (Solid, Gradient, Pattern, Image, Video), then the kind's body: Solid the square,
 * the eyedropper with hue and opacity, the format with its text and the opacity, the rule and the page's colours;
 * Gradient its kind, the stops on the bar and the selected stop's colour; Image and Video the preview, Choose and Library,
 * the mode (and Tile's size); Pattern the source and the host's own parameters. It holds no paint: every change is the
 * host's (kol-fxr writes its layers).
 *
 * @param {string}   [kind='Solid']  the paint shown: Solid, Gradient, Pattern, Image or Video
 * @param {string[]} [kinds]  the paint row (absent: all five; `[]`: none, `PopoverSolid`)
 * @param {Function} [onKind]  (kind)
 * @param {string}   [color]  Solid: the hex; `opacity` 0 to 100; `onChange({ value, opacity })`
 * @param {Object}   [gradient]  { kind, kinds, onKind, stops, selected, onSelect, background, onMove, onCommit, onAdd, onRemove, onColor({ value, opacity }) }
 * @param {Object}   [media]  { video, src, preview (a style), onFile(file), onLibrary, mode, modes, onMode, tile, onTile }
 * @param {Object}   [pattern]  { source, sources [{ value, label }], onSource, params (a node) }
 * @param {Object}   [library]  { styles [{ id, name, hex, opacity }], colors [hex], onPick(hex, opacity), onAdd({ hex, opacity }) }
 * @param {string[]} [swatches]  "On this page" (absent: the page's own colours, read from the theme)
 */
const PAINTS = [
  { value: 'Solid', icon: 'square' },
  { value: 'Gradient', icon: 'contrast' },
  { value: 'Pattern', icon: 'ptrn-dot' },
  { value: 'Image', icon: 'image' },
  { value: 'Video', icon: 'video' },
]
const PAGE_TOKENS = ['--kol-surface-primary', '--kol-surface-secondary', '--kol-oq-08', '--kol-oq-16', '--kol-oq-24', '--kol-surface-on-primary', '--kol-oq-64', '--kol-accent-primary', '--ui-info', '--ui-success', '--ui-error', '--color-link']
const pageColor = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toUpperCase()
const toHsv = (hex) => hexToHsva(hex) ?? { hue: 0, sat: 0, val: 0 }

export default function PopoverPaint({ anchor, open, onClose, placement, kind = 'Solid', kinds, onKind, color, opacity = 100, onChange,
  gradient, media, pattern, library, swatches, slot }) {
  const [tab, setTab] = useState('Custom')
  const stops = kind === 'Gradient' ? gradient?.stops : null
  const at = stops ? Math.min(gradient.selected ?? 0, stops.length - 1) : 0
  const current = stops ? { hex: stops[at]?.color, opacity: Math.round((stops[at]?.opacity ?? 1) * 100) } : kind === 'Solid' ? { hex: color, opacity } : null
  const row = kinds?.length === 0 ? null : (
    <div className="flex gap-1">
      {PAINTS.filter((p) => !kinds || kinds.includes(p.value)).map((p) => (
        <Button variant="kolbox" key={p.value} iconOnly={p.icon} aria-label={p.value} pressed={p.value === kind} onClick={() => p.value !== kind && onKind?.(p.value)} />
      ))}
    </div>
  )
  const custom = tab !== 'Libraries' || !library
  return (
    /* keyed on the kind (and a pattern's source): the popover fits its height to the window when it opens, so a body
       that grows (Pattern) opens anew and scrolls inside the window instead of running past its foot */
    <PopoverPanel variant="kolbox"
      key={`${kind}:${pattern?.source ?? ''}`}
      anchor={anchor}
      open={open}
      onClose={onClose}
      placement={placement}
      aria-label="Color"
      width={kind === 'Pattern' ? 'var(--spacing-pane, 320px)' : undefined}
      leading={library ? <TabsRow variant="kolbox" tabs={['Custom', 'Libraries']} value={tab} onChange={setTab} className="mr-auto" /> : null}
      actions={library ? (
        <Tooltip variant="kolbox" label="Add style">
          <Button variant="kolbox" iconOnly="plus" aria-label="Add style" disabled={!/^#[0-9a-f]{6}$/i.test(current?.hex ?? '')}
            onClick={() => { library.onAdd?.(current); setTab('Libraries') }} />
        </Tooltip>
      ) : null}
    >
      <div className="contents" data-paint-kind={kind} data-paint-slot={slot}>
        {!custom && <LibraryBody library={library} value={current?.hex} />}
        {custom && kind === 'Solid' && <ColorBlock head={row} color={color} opacity={opacity} onChange={onChange} swatches={swatches} />}
        {custom && kind === 'Gradient' && gradient && (
          <ColorBlock swatches={swatches} color={stops[at]?.color} opacity={current.opacity} onChange={gradient.onColor} head={(
            <>
              {row}
              <Dropdown variant="kolbox" value={gradient.kind} options={gradient.kinds} data-gradient-kind={gradient.kind} className="w-full" onChange={gradient.onKind} />
              <SliderStops stops={stops} background={gradient.background} selected={at} onSelect={gradient.onSelect}
                onChange={gradient.onMove} onCommit={gradient.onCommit} onAdd={gradient.onAdd} onRemove={gradient.onRemove} />
            </>
          )} />
        )}
        {custom && (kind === 'Image' || kind === 'Video') && media && <div className="flex flex-col gap-3 px-4 pb-4">{row}<MediaBody {...media} video={kind === 'Video'} /></div>}
        {custom && kind === 'Pattern' && pattern && (
          <div className="flex flex-col gap-3 px-4 pb-4">
            {row}
            <Dropdown variant="kolbox" value={pattern.source ?? ''} options={pattern.sources} data-paint-source={pattern.source ?? ''} className="w-full"
              onChange={(s) => s !== pattern.source && pattern.onSource?.(s)} />
            {pattern.params && <div className="-mx-4 flex flex-col">{pattern.params}</div>}
          </div>
        )}
      </div>
    </PopoverPanel>
  )
}

/* PopoverSolid — the same picker with no paint row, for a colour that is only ever solid. Takes ColorInputRow's
   `picker` props, so it drops in as one; it shows each change at once, whatever its host does with it */
export function PopoverSolid({ color, opacity = 100, onChange, library, ...props }) {
  const [shown, setShown] = useState({ hex: color, opacity })
  useEffect(() => setShown({ hex: color, opacity }), [color, opacity])
  const change = (v) => { setShown({ hex: v.value, opacity: v.opacity }); onChange?.(v) }
  return <PopoverPaint {...props} kinds={[]} color={shown.hex} opacity={shown.opacity} onChange={change}
    library={library && { ...library, onPick: (hex, o) => change({ value: hex, opacity: o }) }} />
}

/* Libraries: the host's colour styles (a press takes the style's colour), then the colours its file uses */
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

/* the colour body: `head` (the paint row, then a kind's own rows), the square, the eyedropper with hue and opacity, the
   format with its text and the opacity; the rule; the page's colours */
function ColorBlock({ head, color, opacity: opacityIn = 100, onChange, swatches }) {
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
    try { const { sRGBHex } = await new window.EyeDropper().open(); set(toHsv(sRGBHex)) } catch { /* cancelled */ }
  }
  return (
    <>
      <div className="flex flex-col gap-3 px-4 pb-4">
        {head}
        <SBSquare variant="kolbox" hue={hsv.hue} sat={hsv.sat} val={hsv.val} onChange={(sat, val) => set({ ...hsv, sat, val })} className="rounded-sm" />
        <div className="flex items-center gap-2">
          <Button variant="kolbox" iconOnly="eyedropper" aria-label="Eyedropper" onClick={eyedrop} />
          <div className="flex flex-1 flex-col gap-2">
            <HueStrip variant="kolbox" hue={hsv.hue} onChange={(h) => set({ ...hsv, hue: h })} />
            <AlphaStrip variant="kolbox" alpha={opacity / 100} color={hex} onChange={(a) => set(hsv, Math.round(a * 100))} />
          </div>
        </div>
        <div className="flex gap-1">
          <Dropdown variant="kolbox" value={format} onChange={setFormat} options={['Hex', 'RGB', 'HSL', 'HSB']} className="w-16 shrink-0" />
          <Input variant="kolbox"
            key={`${format}${hex}`}
            aria-label={format}
            defaultValue={colorText(format, hex, hsv)}
            onBlur={(e) => { const next = parseColor(format, e.target.value); if (next) set(next) }}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="flex-1"
          />
          <Input variant="kolbox"
            key={`o${opacity}`}
            aria-label="Opacity"
            defaultValue={`${opacity}%`}
            onBlur={(e) => { const o = parseInt(e.target.value, 10); if (o >= 0 && o <= 100) set(hsv, o) }}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            className="w-16 shrink-0"
          />
        </div>
      </div>
      <div role="separator" className="kol-color-popover-rule h-px shrink-0" />
      <div className="flex flex-col gap-3 px-4 py-3">
        <Dropdown variant="kolbox" value="On this page" options={['On this page']} className="w-full" />
        <SwatchGrid colors={colors} value={hex} onChange={(c) => set(toHsv(c))} />
      </div>
    </>
  )
}

/* Image and Video: the picture or the clip, Choose (an upload: `onFile(file)`) and Library (`onLibrary`), then the mode */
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
        <Button variant="kolbox" className="flex-1" onClick={() => input?.click()}>Choose {type}…</Button>
        <Button variant="kolbox" className="flex-1" onClick={onLibrary}>Library…</Button>
      </div>
      <input ref={setInput} type="file" accept={`${type}/*`} className="hidden" data-paint-file=""
        onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onFile?.(f) }} />
      <Dropdown variant="kolbox" value={mode} options={modes} onChange={onMode} data-paint-mode={mode} className="w-full" />
      {mode === 'tile' && (
        <Slider variant="kolbox" aria-label="Tile" value={tile ?? 25} min={2} max={100} step={1} formatValue={(v) => `${v}%`} onChange={onTile} />
      )}
    </>
  )
}
