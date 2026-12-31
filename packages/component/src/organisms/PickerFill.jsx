import { useEffect, useId, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Input from '../atoms/Input.jsx'
import OriginPicker from '../atoms/OriginPicker.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import InputGroup from '../molecules/InputGroup.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { Menu } from '../molecules/Menu.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import SliderStops from '../molecules/SliderStops.jsx'
import Swatch from '../molecules/Swatch.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import { PopoverPanel, Tooltip, usePopover } from '../utilities/Popover.jsx'
import OverlayMark from '../utilities/OverlayMark.jsx'
import PickerColor from './PickerColor.jsx'
import RailTweaks, { ShapeRow } from './RailTweaks.jsx'
import { hexToHsva, hsvaToHex } from '../hooks/colorMath.js'
import { parseColor } from '../hooks/colorText.js'
import { resolveCssColor } from '../hooks/cssVar.js'
import { gradientAt } from '../hooks/gradient.js'
import { drawMesh, meshAdd, meshFlip, meshFromStops, meshMove, meshRemove, meshRotate } from '../hooks/mesh.js'
import FreeformBody from './pickerFillFreeform.jsx'

const LIBRARY_TABS = ['Custom', 'Libraries'].map((id) => ({ id, label: id }))

/* taxonomy-ok: organism, composes PickerColor, SliderStops, SwatchGrid, TabsRow and OptionRow in a popover */
const PAINTS = [
  { value: 'Solid', icon: 'paint-solid' },
  { value: 'Gradient', icon: 'paint-gradient' },
  { value: 'Pattern', icon: 'paint-pattern' },
  { value: 'Image', icon: 'paint-image' },
  { value: 'Video', icon: 'paint-video' },
  { value: 'Shader', icon: 'paint-shader' },
]
const PAGE_TOKENS = ['--kol-surface-primary', '--kol-surface-secondary', '--kol-oq-08', '--kol-oq-16', '--kol-oq-24', '--kol-surface-on-primary', '--kol-oq-64', '--kol-accent-primary', '--ui-info', '--ui-success', '--ui-error', '--color-link']
const BLENDS = [['normal'], ['darken', 'multiply', 'color-burn'], ['lighten', 'screen', 'plus-lighter', 'color-dodge'], ['overlay', 'soft-light', 'hard-light'], ['difference', 'exclusion'], ['hue', 'saturation', 'color', 'luminosity']]
  .flatMap((group, i) => [...(i ? [{ divider: true }] : []), ...group.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1).replace('-', ' ') }))])
const SWATCH = { xs: 16, sm: 24 }
const pageColor = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toUpperCase()
const isNone = (c) => !c || c === 'transparent'

export const PICKER_MODES = [{ value: 'hex', label: 'HEX' }, { value: 'rgb', label: 'RGB' }, { value: 'hsb', label: 'HSB' }, { value: 'lab', label: 'Lab' }]
function cssToHex(css) {
  const n = css.match(/[\d.]+/g)
  if (!n || n.length < 3) return '#000000'
  return hsvaToHex({ ...hexToHsva('#' + n.slice(0, 3).map((v) => Math.round(+v).toString(16).padStart(2, '0')).join('')), alpha: 1 })
}

/**
 * PickerFill: Picks a fill of any kind. Picks a fill: a color, a gradient, a pattern, an image, a video or a shader.
 *
 * A solid is a PickerColor. A gradient is its ramp and a list of its stops; a press on a stop's color opens a PickerColor.
 * With one fill in `kinds` there is no row of icons.
 *
 * Alone it is a swatch that opens the picker. With `anchor` and `open` it opens beside your own button, and with
 * `inline` it sits in the page. It keeps no paint: every change goes to you.
 *
 * @param {'hex'|'swatches'} [variant]  `hex` takes and gives the colour as one string, `#RRGGBB`, or `#RRGGBBAA` while the opacity is under 100; `swatches` is a swatch that opens a grid of your own colours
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
 * @param {boolean|'panel'} [inline=false]  the picker in the page; `panel` in a window of its own
 * @param {ReactNode} [title]         a title over the picker
 * @param {boolean}  [modes=false]    a choice of HEX, RGB, HSB and Lab over the picker, each with its own sliders
 * @param {string}   [kind='Solid']   the fill shown: Solid, Gradient, Pattern, Image, Video or Shader
 * @param {string[]|'all'} [kinds]    the fills offered, in a row of icons on top, or `all` of them; unset, Solid alone. Shader is offered only with `shader`
 * @param {Function} [onKind]         `(kind) => void`
 * @param {string}   [blend='normal'] the blend mode, as CSS `mix-blend-mode` names it
 * @param {Function} [onBlend]        `(blend) => void`; with it, a drop at the end of the icons opens the blend modes
 * @param {Object}   [gradient]       `{ kind, kinds, onKind, stops, selected, onSelect, background, onMove(stops), onCommit, onAdd(pos, color, opacity), onRemove(i), onColor({ value, opacity }, i), onRotate }`; with no `onRotate` there is no rotate button. When its kind is `mesh`: `mesh`, the points from `meshFromStops`, and `onMesh(points)`; a press on the mesh adds a row and a column, Delete on an inner point takes them away. When its kind is `freeform`: `freeform`, `{ points, lines }` from `freeformFromStops`, and `onFreeform(freeform)`
 * @param {Object}   [media]          `{ src, preview, onFile, onLibrary, mode, modes, onMode, tile, onTile }`
 * @param {Object}   [pattern]        `{ src, onSelect, tile, direction, scale, spacing, align, onChange }`: the image, the `grid` or `hexagonal` tile, the `horizontal` or `vertical` direction of a hexagonal one, the scale and `[x, y]` spacing in percent, and the `[x, y]` point it starts from; or a list of your own, `{ source, sources, onSource, params }`
 * @param {Object}   [shader]         `{ source, sources, onSource, spec, values, onChange(key, value) }` and any other prop of RailTweaks, which draws the rows from `spec`; `sources` is `[{ value, label }]`, a menu, or with a `preview`, or a `before` and an `after`, tiles with a search, under each `group`
 * @param {Object}   [library]        `{ styles, colors, onPick, onAdd }`; with it, Custom and Libraries tabs on top
 * @param {string[]} [swatches]       the colours under "On this page"; unset, the theme's own. In `swatches`, `[name, hex]` pairs
 * @param {ReactNode} [hexEnd]        a control at the end of the colour field
 * @param {ReactNode|Function} [footer]  more at the bottom, or `({ close }) => node`
 * @param {string}   [className]      extra classes on the swatch, or on the picker when `inline`
 */
export default function PickerFill({ variant, ...props }) {
  if (variant === 'swatches') return <PickerFillGrid {...props} />
  if (variant === 'hex') return <PickerFillHex {...props} />
  if (props.inline) return <PickerFillInline {...props} />
  if (props.anchor !== undefined || props.open !== undefined) return <PickerFillWindow {...props} />
  return <PickerFillSwatch {...props} />
}

const two = (n) => Math.round(n).toString(16).padStart(2, '0').toUpperCase()
const splitHex = (color) => /^#[0-9a-f]{8}$/i.test(color ?? '') ? { color: color.slice(0, 7), opacity: Math.round((parseInt(color.slice(7), 16) / 255) * 100) } : { color, opacity: 100 }
const joinHex = (value, opacity) => (opacity < 100 ? value + two((opacity / 100) * 255) : value)

function PickerFillHex({ color, onChange, ...props }) {
  const s = splitHex(color)
  return <PickerFill {...props} color={s.color} opacity={s.opacity} onChange={({ value, opacity }) => onChange?.(joinHex(value, opacity))} />
}

function PickerFillGrid({ color, swatches = [], onChange, label }) {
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

function PickerFillWindow({ anchor, open = false, onClose, placement = 'left-start', color, opacity = 100, onChange, ...body }) {
  const [shown, setShown] = useState({ value: color, opacity })
  useEffect(() => setShown({ value: color, opacity }), [color, opacity])
  return (
    <PopoverPanel anchor={anchor} open={open} onClose={onClose} placement={placement} header={false} aria-label="Color"
      width={(body.kind === 'Pattern' && body.pattern?.sources) || body.kind === 'Shader' ? 'var(--spacing-pane, 320px)' : undefined}>
      <Body {...body} color={shown.value} opacity={shown.opacity} onChange={(v) => { setShown(v); onChange?.(v) }} onClose={onClose} />
    </PopoverPanel>
  )
}

function PickerFillSwatch({ color, opacity, onChange, defaultValue, size = 'xs', label = 'Color', trigger, placement = 'bottom-end', className = '', ...body }) {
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
          {trigger ?? <Swatch hex={none ? null : color} size={SWATCH[size] ?? SWATCH.xs} showTransparent={none} />}
        </ButtonBase>
      </span>
      {open && (
        <PopoverPanel popover={popover} panel={false} className="kol-panel-shell flex flex-col overflow-hidden" floatingProps={{ role: 'dialog', 'aria-label': label }}>
          <Body {...body} color={start} opacity={opacity} onChange={onChange} close={() => setOpen(false)} />
        </PopoverPanel>
      )}
    </>
  )
}

function PickerFillInline({ className = '', ...body }) {
  if (body.inline === 'panel') return <section className={`kol-panel-shell flex flex-col overflow-hidden ${className}`.trim()}><Body {...body} /></section>
  return <div className={`flex w-full flex-col ${className}`.trim()}><Body {...body} flat /></div>
}

function Body({ kind = 'Solid', kinds: offered = ['Solid'], onKind, blend = 'normal', onBlend, color, opacity = 100, onChange, alpha = true, gradient, media, pattern, shader, library, swatches, slot,
  title, modes = false, hexEnd, footer, onClose, close, flat = false }) {
  const kinds = (offered === 'all' ? PAINTS.map((p) => p.value) : offered).filter((k) => k !== 'Shader' || shader)
  const [tab, setTab] = useState('Custom')
  const [mode, setMode] = useState('hex')
  const isMesh = kind === 'Gradient' && gradient?.kind === 'mesh', isFreeform = kind === 'Gradient' && gradient?.kind === 'freeform'
  const stops = kind === 'Gradient' && !isMesh && !isFreeform ? gradient?.stops : null
  const at = stops ? Math.min(gradient.selected ?? 0, stops.length - 1) : 0
  const current = stops ? { hex: stops[at]?.color, opacity: Math.round((stops[at]?.opacity ?? 1) * 100) } : kind === 'Solid' ? { hex: color, opacity } : null
  const closer = onClose && <Button size="xs" variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} />
  const head = !!(library || title || modes)
  const icons = kinds.length < 2 && !onBlend ? null : (
    <div className="kol-picker-edges flex items-center gap-1">
      {kinds.length > 1 && PAINTS.filter((p) => kinds.includes(p.value)).map((p) => (
        <Toggle key={p.value} icon={p.icon} label={p.value} pressed={p.value === kind} onChange={() => p.value !== kind && onKind?.(p.value)} />
      ))}
      {onBlend && (
        <Menu align="end" aria-label="Blend mode" rootClassName="ml-auto flex" items={BLENDS.map((b) => (b.divider ? b : { label: b.label, checked: b.value === blend, onClick: () => onBlend(b.value) }))}
          trigger={({ props }) => <Button variant="ghost" iconOnly="drop" aria-label={`Blend mode: ${BLENDS.find((b) => b.value === blend)?.label ?? blend}`} {...props} />} />
      )}
      {!head && closer && <span className={onBlend ? '' : 'ml-auto'}>{closer}</span>}
    </div>
  )
  const bar = !!library && !!icons
  const row = bar ? null : icons
  const rule = <div role="separator" className={`kol-color-popover-rule h-px shrink-0 ${flat ? 'mb-3' : ''}`} />
  const pad = flat ? '' : 'px-4 pb-4'
  const custom = tab !== 'Libraries' || !library
  const pickStyle = (value, o) => (stops ? gradient.onColor?.({ value, opacity: o }, at) : onChange?.({ value, opacity: o }))
  const extras = typeof footer === 'function' ? footer({ close: close ?? onClose }) : footer
  return (
    <div className={`flex flex-col${head || flat ? '' : ' pt-4'}`} key={`${kind}:${pattern?.source ?? ''}`} data-paint-kind={kind} data-paint-slot={slot}>
      {head && (
        <header className={`flex shrink-0 items-center gap-1 ${flat ? 'pb-3' : library ? 'p-2' : 'py-2 pr-2 pl-4'}`}>
          {library && <div className="mr-auto min-w-0"><TabsRow variant="chip" size="xs" tabs={LIBRARY_TABS} value={tab} onChange={setTab} ariaLabel="Where the fill comes from" className="kol-picker-tabs" /></div>}
          {title && <h2 className="kol-panel-shell-title min-w-0 flex-1 truncate">{title}</h2>}
          {modes && <MenuDropdown size="xs" value={mode} onChange={setMode} options={PICKER_MODES} ariaLabel="Color mode" className={title ? '' : 'ml-auto'} />}
          {library && (
            <Tooltip label="Add style">
              <Button iconOnly="plus" aria-label="Add style" disabled={!/^#[0-9a-f]{6}$/i.test(current?.hex ?? '')}
                onClick={() => { library.onAdd?.(current); setTab('Libraries') }} />
            </Tooltip>
          )}
          {closer}
        </header>
      )}
      {library && rule}
      {bar && custom && <div className={flat ? 'pb-3' : 'px-4 py-2'}>{icons}</div>}
      {bar && custom && rule}
      {library && !flat && <div className="h-3 shrink-0" />}
      {!custom && <LibraryBody library={{ onPick: pickStyle, ...library }} value={current?.hex} />}
      {custom && kind === 'Solid' && <ColorBlock pad={pad} head={row} color={color} opacity={opacity} alpha={alpha} hexEnd={hexEnd} onChange={onChange} swatches={swatches} mode={modes ? mode : undefined} flat={flat} />}
      {custom && kind === 'Gradient' && gradient && <div className={`flex flex-col gap-3 ${pad}`}>{row}{isMesh ? <MeshBody gradient={gradient} alpha={alpha} /> : isFreeform ? <FreeformBody gradient={gradient} alpha={alpha} Bar={GradientBar} Window={PickerFillWindow} beside={besideShell} /> : <GradientBody gradient={gradient} at={at} alpha={alpha} />}</div>}
      {custom && (kind === 'Image' || kind === 'Video') && media && <div className={`flex flex-col gap-3 ${pad}`}>{row}<MediaBody {...media} video={kind === 'Video'} /></div>}
      {custom && kind === 'Pattern' && pattern && (
        <div className={`flex flex-col gap-3 ${pad}`}>
          {row}
          {!pattern.sources && <PatternBody {...pattern} />}
          {pattern.sources && <MenuDropdown value={pattern.source ?? ''} options={pattern.sources} className="w-full"
            onChange={(s) => s !== pattern.source && pattern.onSource?.(s)} />}
          {pattern.params && <div className="-mx-4 flex flex-col">{pattern.params}</div>}
        </div>
      )}
      {custom && kind === 'Shader' && shader && <div className={`flex flex-col gap-3 ${pad}`}>{row}<ShaderBody {...shader} /></div>}
      {extras && <div className={`flex flex-col gap-2 ${flat ? 'pt-3' : 'px-4 pb-4'}`}>{extras}</div>}
    </div>
  )
}

function ShaderBody({ source, sources = [], onSource, ...rows }) {
  const pick = (s) => s !== source && onSource?.(s)
  return (
    <>
      {sources.some((s) => s.preview || s.before || s.after)
        ? <div className="flex"><ShapeRow name="Shader" cols={2} s={{ options: sources }} value={source} onChange={pick} /></div>
        : <MenuDropdown value={source ?? ''} options={sources} className="w-full" ariaLabel="Shader" onChange={pick} />}
      {rows.spec && <RailTweaks key={source} picker={PickerFill} {...rows} bare />}
    </>
  )
}

const besideShell = (el) => ({
  getBoundingClientRect() {
    const own = el.getBoundingClientRect(), shell = (el.closest('.kol-panel-shell') ?? el).getBoundingClientRect()
    return { left: shell.left, right: shell.right, width: shell.width, top: own.top, bottom: own.bottom, height: own.height }
  },
  contains: (node) => el.contains(node),
})

function GradientBar({ gradient: g, onFlip, onRotate }) {
  return (
    <div className="kol-picker-edge flex items-center gap-1">
      {g.kinds?.length === 1 ? <span className="mr-auto" /> : <MenuDropdown value={g.kind} options={g.kinds} onChange={g.onKind} ariaLabel="Gradient type" className="mr-auto w-24" />}
      <Button variant="ghost" iconOnly="swap" aria-label="Flip gradient" onClick={onFlip} />
      {onRotate && <Button variant="ghost" iconOnly="rotate-object-right" aria-label="Rotate gradient" onClick={onRotate} />}
    </div>
  )
}

/** The points of a mesh or a freeform gradient, over the object it fills. */
export function GradientPoints({ gradient }) {
  return gradient.kind === 'mesh' ? <MeshBody gradient={gradient} bare /> : <FreeformBody gradient={gradient} Window={PickerFillWindow} beside={besideShell} bare />
}

function MeshBody({ gradient: g, alpha, bare = false }) {
  const canvas = useRef(null), box = useRef(null), drag = useRef(null)
  const [edit, setEdit] = useState(null)
  const [at, setAt] = useState(4)
  const points = g.mesh ?? meshFromStops(g.stops ?? [{ pos: 0, color: '#FFFFFF' }, { pos: 1, color: '#000000' }])
  useEffect(() => drawMesh(canvas.current, points))
  const move = (i, x, y) => g.onMesh?.(meshMove(points, i, x, y))
  const onKeyDown = (e, i) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const next = meshRemove(points, i)
      if (next !== points) { e.preventDefault(); setEdit(null); setAt(0); g.onMesh?.(next) }
      return
    }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (!d) return
    e.preventDefault()
    const step = e.shiftKey ? 0.1 : 0.01
    move(i, points[i].x + d[0] * step, points[i].y + d[1] * step)
  }
  return (
    <>
      {!bare && <GradientBar gradient={g} onFlip={() => g.onMesh?.(meshFlip(points))} onRotate={() => g.onMesh?.(meshRotate(points))} />}
      <div ref={box} role="group" aria-label="Mesh" className={bare ? 'absolute inset-0' : 'relative aspect-square'}>
        <canvas ref={canvas} className={`absolute inset-0 size-full cursor-crosshair ${bare ? '' : 'rounded-sm'}`}
          onPointerDown={(e) => {
            if (e.button !== 0) return
            const r = box.current.getBoundingClientRect()
            const next = meshAdd(points, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
            if (!next) return
            e.preventDefault()
            setEdit(null); setAt(next.at); g.onMesh?.(next.points)
            requestAnimationFrame(() => box.current?.querySelectorAll('button')[next.at]?.focus({ preventScroll: true }))
          }} />
        {points.map((p, i) => (
          <OverlayMark key={i} as="button" type="button" aria-label={`Point ${i + 1}: ${p.color}`} aria-expanded={edit?.i === i} data-selected={i === at || undefined}
            x={`${p.x * 100}%`} y={`${p.y * 100}%`} size={14} hit={8} fill={p.color} picked={i === at} className="touch-none"
            onFocus={() => setAt(i)} onKeyDown={(e) => onKeyDown(e, i)}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setAt(i); drag.current = { x: e.clientX, y: e.clientY, moved: false } }}
            onPointerMove={(e) => {
              const from = drag.current
              if (!from || !e.currentTarget.hasPointerCapture(e.pointerId)) return
              if (!from.moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 3) return
              if (!from.moved) { from.moved = true; setEdit(null) }
              const r = box.current.getBoundingClientRect()
              move(i, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
            }}
            onClick={(e) => {
              const { moved } = drag.current ?? {}
              drag.current = null
              if (!moved) setEdit(edit?.i === i ? null : { i, anchor: besideShell(e.currentTarget) })
            }} />
        ))}
      </div>
      {edit && points[edit.i] && (
        <PickerFillWindow key={edit.i} anchor={edit.anchor} open onClose={() => setEdit(null)} alpha={alpha} color={points[edit.i].color} opacity={Math.round((points[edit.i].opacity ?? 1) * 100)}
          onChange={({ value, opacity }) => g.onMesh?.(points.map((p, j) => (j === edit.i ? { ...p, color: value, opacity: opacity / 100 } : p)))} />
      )}
    </>
  )
}

function GradientBody({ gradient: g, at, alpha }) {
  const [edit, setEdit] = useState(null)
  const { stops } = g
  const write = (next) => { g.onMove?.(next); g.onCommit?.() }
  const paint = (i, next) => g.onColor?.({ value: stops[i].color, opacity: Math.round((stops[i].opacity ?? 1) * 100), ...next }, i)
  const add = (pos) => { const c = gradientAt(stops, pos); g.onAdd?.(pos, c.color, c.opacity) }
  const addMiddle = () => {
    const all = stops.map((s) => s.pos).sort((a, b) => a - b)
    const gaps = all.slice(1).map((pos, i) => ({ size: pos - all[i], middle: (pos + all[i]) / 2 }))
    add(gaps.reduce((best, gap) => (gap.size > best.size ? gap : best), { size: -1, middle: 0.5 }).middle)
  }
  const open = (i, e) => {
    if (edit?.i === i) return setEdit(null)
    g.onSelect?.(i)
    setEdit({ i, anchor: besideShell(e.currentTarget) })
  }
  const order = stops.map((_, i) => i).sort((a, b) => stops[a].pos - stops[b].pos)
  return (
    <>
      <GradientBar gradient={g} onFlip={() => write(stops.map((s) => ({ ...s, pos: 1 - s.pos })))} onRotate={g.onRotate} />
      <SliderStops resizable stops={stops} background={g.background} selected={at} onSelect={g.onSelect} onChange={g.onMove} onCommit={g.onCommit} onAdd={add} onRemove={g.onRemove} />
      <div className="flex flex-col">
        <div className="kol-picker-edge mb-1 flex items-center justify-between">
          <span className="kol-panel-shell-title">Stops</span>
          <Button variant="ghost" iconOnly="plus" aria-label="Add stop" onClick={addMiddle} />
        </div>
        {order.map((i, n) => {
          const s = stops[i], name = `Stop ${n + 1}`
          return (
            <div key={i} className="kol-gradient-stop -mx-4 flex items-center py-1 pr-2 pl-4" data-selected={i === at || undefined}
              onFocus={() => i !== at && g.onSelect?.(i)} onPointerDown={() => i !== at && g.onSelect?.(i)}>
              <Input size="xs" width={48} unit="%" aria-label={`${name} position`} value={String(Math.round(s.pos * 100))} className="kol-gradient-stop-pos mr-2 shrink-0"
                onCommit={(t) => { const v = parseFloat(t); if (Number.isFinite(v)) write(stops.map((x, j) => (j === i ? { ...x, pos: Math.min(1, Math.max(0, v / 100)) } : x))) }} />
              <InputGroup size="xs" aria-label={name} className="min-w-0 flex-1">
                <Input size="xs" aria-label={`${name} color`} value={String(s.color ?? '').replace('#', '').toUpperCase()} className="min-w-0 flex-1"
                  slotLeft={<Swatch hex={s.color} size={16} frame aria-label={`${name}: ${s.color}`} aria-expanded={edit?.i === i} className="kol-color-row-swatch" onClick={(e) => open(i, e)} />}
                  onCommit={(t) => { const c = parseColor('Hex', t.replace(/^#/, '')); if (c) paint(i, { value: hsvaToHex({ ...c, alpha: 1 }) }) }} />
                {alpha && <Input size="xs" width={48} suffix="%" aria-label={`${name} opacity`} value={String(Math.round((s.opacity ?? 1) * 100))} className="shrink-0"
                  onCommit={(t) => { const v = parseFloat(t); if (Number.isFinite(v)) paint(i, { opacity: Math.min(100, Math.max(0, Math.round(v))) }) }} />}
              </InputGroup>
              <Button variant="ghost" iconOnly="minus" className="ml-2" aria-label={`Remove stop ${n + 1}`} disabled={stops.length <= 2} onClick={() => { setEdit(null); g.onRemove?.(i) }} />
            </div>
          )
        })}
      </div>
      {edit && stops[edit.i] && (
        <PickerFillWindow anchor={edit.anchor} open onClose={() => setEdit(null)} alpha={alpha} color={stops[edit.i].color} opacity={Math.round((stops[edit.i].opacity ?? 1) * 100)}
          onChange={(next) => paint(edit.i, next)} />
      )}
    </>
  )
}

const WELL = 208
const TILES = [{ value: 'grid', icon: 'dots-grid', ariaLabel: 'Grid' }, { value: 'hexagonal', icon: 'dots-hexagonal', ariaLabel: 'Hexagonal' }]
const DIRECTIONS = [{ value: 'horizontal', icon: 'arrow-right', ariaLabel: 'Horizontal' }, { value: 'vertical', icon: 'arrow-down', ariaLabel: 'Vertical' }]

function PatternTiles({ src, tile, direction, scale, spacing, align }) {
  const id = useId().replace(/\W/g, '')
  const size = (40 * scale) / 100
  const w = Math.max(2, size * (1 + spacing[0] / 100)), h = Math.max(2, size * (1 + spacing[1] / 100))
  const hex = tile === 'hexagonal', down = direction === 'vertical'
  const spots = !hex ? [[0, 0]] : down ? [[0, 0], [w, -h / 2], [w, h / 2]] : [[0, 0], [-w / 2, h], [w / 2, h]]
  return (
    <svg viewBox={`0 0 ${WELL} ${WELL}`} className="absolute inset-0 size-full" aria-hidden="true">
      <pattern id={id} patternUnits="userSpaceOnUse" x={align[0] * (WELL - size)} y={align[1] * (WELL - size)} width={hex && down ? w * 2 : w} height={hex && !down ? h * 2 : h}>
        {spots.map(([x, y]) => <image key={`${x} ${y}`} href={src} x={x} y={y} width={size} height={size} />)}
      </pattern>
      <rect width={WELL} height={WELL} fill={`url(#${id})`} />
    </svg>
  )
}

function PatternBody({ src, onSelect, tile = 'grid', direction = 'horizontal', scale = 100, spacing = [0, 0], align = [0, 0], onChange }) {
  const row = (label, control, className = '') => <LabeledControl horizontal label={label} labelWidth={64} className={className}>{control}</LabeledControl>
  const number = (min, max, write) => (t) => { const v = parseFloat(t); if (Number.isFinite(v)) write(Math.min(max, Math.max(min, Math.round(v)))) }
  const gap = (i) => (
    <Input size="xs" prefix={'XY'[i]} unit="%" scrub min={-90} max={1000} aria-label={`Spacing ${'XY'[i]}`} value={String(spacing[i])} className="w-full"
      onCommit={number(-90, 1000, (v) => onChange?.({ spacing: spacing.map((s, j) => (j === i ? v : s)) }))} />
  )
  return (
    <>
      <div className="kol-pattern-well relative flex aspect-square items-center justify-center overflow-hidden rounded-sm bg-[var(--kol-app-well)]" data-filled={src ? '' : undefined}>
        {src && <PatternTiles src={src} tile={tile} direction={direction} scale={scale} spacing={spacing} align={align} />}
        <Button variant="accent" iconLeft="select-cursor" onClick={onSelect}>Select source…</Button>
      </div>
      <div className="flex flex-col gap-2">
        {row('Tile type', <ToggleGroup variant="joined" options={TILES} value={tile} onChange={(v) => onChange?.({ tile: v })} ariaLabel="Tile type" className="w-full" />)}
        {tile === 'hexagonal' && row('Direction', <ToggleGroup variant="joined" options={DIRECTIONS} value={direction} onChange={(v) => onChange?.({ direction: v })} ariaLabel="Direction" className="w-full" />)}
        {row('Scale', <Input size="xs" iconLeft="resize-to-fit" unit="%" scrub min={1} max={1000} aria-label="Scale" value={String(scale)} className="w-full" onCommit={number(1, 1000, (v) => onChange?.({ scale: v }))} />)}
        {row('Spacing', gap(0))}
        {row(<span aria-hidden="true" />, gap(1))}
        {row('Alignment', <OriginPicker wide value={align} onChange={(v) => onChange?.({ align: v })} ariaLabel="Alignment" />, 'kol-pattern-align')}
      </div>
    </>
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
              <OptionRow as="button" size="xs" key={st.id} data-library-style={st.name} selected={on} aria-pressed={on}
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

function ColorBlock({ head, color, opacity = 100, alpha, hexEnd, onChange, swatches, pad, mode, flat = false }) {
  const [shown, setShown] = useState({ value: color ?? pageColor('--kol-accent-primary'), opacity })
  useEffect(() => setShown((s) => ((color ?? s.value) === s.value && opacity === s.opacity ? s : { value: color ?? s.value, opacity })), [color, opacity])
  const set = (next) => { setShown(next); onChange?.(next) }
  return (
    <>
      <div className={`flex flex-col gap-3 ${pad || 'pb-3'}`}>
        {head}
        <PickerColor color={shown.value} opacity={shown.opacity} onChange={set} alpha={alpha} mode={mode} brightness={flat} hexEnd={hexEnd} />
      </div>
      <div role="separator" className="kol-color-popover-rule h-px shrink-0" />
      <div className={`flex flex-col gap-3 ${pad ? 'px-4 py-3' : 'py-3'}`}>
        <MenuDropdown value="On this page" options={['On this page']} className="w-full" />
        <SwatchGrid colors={swatches ?? PAGE_TOKENS.map(pageColor)} value={shown.value?.toUpperCase()} onChange={(c) => set({ ...shown, value: c.toUpperCase() })} />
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
      <MenuDropdown value={mode} options={modes} onChange={onMode} className="w-full" />
      {mode === 'tile' && (
        <ControlGroup aria-label="Tile" value={tile ?? 25} min={2} max={100} step={1} formatValue={(v) => `${v}%`} onChange={onTile} readout="text"><ControlSlider /></ControlGroup>
      )}
    </>
  )
}
