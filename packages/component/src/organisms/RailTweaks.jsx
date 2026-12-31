import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import RailFieldButton from '../atoms/RailFieldButton.jsx'
import Switch from '../atoms/Switch.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import Output from '../molecules/Output.jsx'
import ParamBindDot from '../molecules/ParamBindDot.jsx'
import SliderStops from '../molecules/SliderStops.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import AssetGrid from '../molecules/AssetGrid.jsx'
import { gradientAt } from '../hooks/gradient.js'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'
import { FieldRange } from './WindowGenerator.jsx'

/**
 * RailTweaks: A spec drawn as rail sections. kol-fxr's board Tweaks panel (its plan-2026-11-19-kolbox-whats-left R9,
 * R8.2), lifted 2026-12-09 (plan-2026-12-08-ds-owns-the-ui 3.2): the one spec-drawing panel. `spec` is either a board's
 * `data-props` ({ key: { section, editor, ... } }) or a sections list ({ sections: [{ title, controls: [{ name, editor,
 * ... }] }] }). One section per section title, one row per control, the control's own name as its label, in the
 * inspector's 76 label column (see `labelWidth`):
 *   range: the number box and the slider; int and text: a field; boolean: the switch at the row's end;
 *   enum: a choice for two to four options with short names, a quiet select for more or longer; color: the color row, with its swatches when the spec
 *   lists them, else the picker; button: a button with the spec's `text`, at the row's end;
 *   shape: a field that opens the spec's `options` as tiles, `[{ value, label, group, preview }]`;
 *   picture: the picture (an address, or `{ src, srcType: 'video' }`) over Upload, Library and Remove, full width;
 *   point: two numbers, X and Y, between the spec's `min` and `max`;
 *   transform: X, Y, R and A, a value of `{ x, y, radius, angle }`; `min` and `max` hold the first three, `unit` is theirs
 *   (`%` when unset), the angle is in degrees.
 *   gradient: the strip of stops, `[{ pos, color, opacity }]` from 0 to 1, over the picked stop's colour row.
 * A color with `opacity: true` in its spec is `{ color, opacity }`, 0 to 100, with the percent beside the hex.
 * A range whose ends stand on either side of 0 fills from 0.
 * `values[key]` is shown, else the spec's default; `onChange(key, value)` writes. `help[key]` is a line under the row.
 * `labelWidth` widens the label column for a spec whose names pass 76. `labels[key]`, when given, is the row's label in
 * place of the key. `keys` limits the rows (a section with none left is not drawn). `picker`: the colour row's picker
 * component (ColorInputRow's `picker`), unset the row's own.
 * `tabs`, `[{ value, label, sections }]`, puts tabs over the sections; `sections` is the titles under that tab, and a
 * section no tab names stays over the tabs. `tab` and `onTab(value)` hold the open one; unset, it holds its own.
 * `bare` draws the rows alone, with no sections, titles or tabs, for a picker.
 * `line={false}` leaves out the line over each section, as in a popover's foot.
 * `dots[key]`, `{ bound, mode, items, shown }`, puts ParamBindDot before the name; the row keeps its control, and with
 * `shown` a bound row reads those words in its place.
 * `keyframes[key]`, true on a key and false off one, puts a diamond at the row's end, filled on a key; a press calls
 * `onKeyframe(key)`. A row not in it has no diamond, and with no `onKeyframe` there are none. A hex, its percent and a
 * diamond need 164: where the label leaves less, as in a 240 rail, the label stands over them.
 * `onLock(key)` gives each row a lock at its end, shut while `locks[key]`. `resets` gives
 * a row that has left its default a button back to it. `onUpload(key, file)` and `onLibrary(key)` draw a picture's Upload
 * and Library; Remove writes null. Each row carries `data-tweak` (its key) inside its
 * section's `data-rail-section`, so a script can lay the panel beside the spec.
 */
const two = (o) => o.map((v) => ({ value: String(v?.value ?? v), label: String(v?.label ?? v?.value ?? v) }))
const fits = (options) => Math.max(...options.map((o) => String(o.label).length)) * options.length <= 18
const clamp = (n, s) => Math.min(s.max ?? Infinity, Math.max(s.min ?? -Infinity, n))

const sectionsOf = (spec, keys) => {
  const rows = spec.sections
    ? spec.sections.flatMap((s) => s.controls.map((c) => [c.name, { ...c, section: s.title }]))
    : Object.entries(spec).filter(([k]) => !k.startsWith('$'))
  const out = []
  for (const [key, s] of rows) {
    if (keys && !keys.includes(key)) continue
    const last = out[out.length - 1]
    if (last && last.title === s.section) last.rows.push([key, s])
    else out.push({ title: s.section, rows: [[key, s]] })
  }
  return out
}

function Field({ name, value, onCommit, unit, describedBy, numeric = false }) {
  const [draft, setDraft] = useState(null)
  return (
    <Input size="xs" className="min-w-0 flex-1" aria-label={name} aria-describedby={describedBy} inputMode={numeric ? 'numeric' : undefined} suffix={unit}
      value={draft ?? String(value ?? '')}
      onFocus={() => setDraft(String(value ?? ''))} onChange={(e) => setDraft(e.target.value)}
      onBlur={() => { if (draft != null && draft !== String(value ?? '')) onCommit(draft.trim()); setDraft(null) }}
      onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') { setDraft(String(value ?? '')); requestAnimationFrame(() => e.target.blur()) } }} />
  )
}

function useMerged(value, onChange) {
  const live = useRef(value)
  live.current = value
  return (merge) => { live.current = merge(live.current); onChange(live.current) }
}

function ColorOpacityRow({ value, onChange, ...rest }) {
  const now = value && typeof value === 'object' ? { opacity: 100, ...value } : { color: value ?? null, opacity: 100 }
  const write = useMerged(now, onChange)
  return <ColorRow {...rest} value={now.color} opacity={now.opacity} onChange={(color) => write((v) => ({ ...v, color }))} onOpacity={(opacity) => write((v) => ({ ...v, opacity }))} />
}

function GradientRow({ name, value, onChange, picker }) {
  const [at, setAt] = useState(0)
  const stops = value ?? []
  const write = useMerged(stops, onChange)
  const i = Math.min(at, stops.length - 1)
  const stop = stops[i]
  const paint = (part) => write((all) => all.map((s, j) => (j === i ? { ...s, ...part } : s)))
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <SliderStops className="px-3" aria-label={`${name} stops`} stops={stops} selected={i} onSelect={setAt} onChange={onChange}
        onAdd={(pos) => { onChange([...stops, { pos, ...gradientAt(stops, pos) }]); setAt(stops.length) }}
        onRemove={(n) => { onChange(stops.filter((_, j) => j !== n)); setAt(0) }} />
      {stop && <ColorInputRow variant="joined" picker={picker} label={`${name} stop ${i + 1}`} value={stop.color} opacity={(stop.opacity ?? 1) * 100} onChange={(color) => paint({ color })} onOpacity={(n) => paint({ opacity: n / 100 })} />}
    </div>
  )
}

function ColorRow({ name, s, value, onChange, picker, opacity = null, onOpacity }) {
  const [open, setOpen] = useState(false)
  if (!s.options?.length) return <ColorInputRow variant="joined" picker={picker} label={name} value={value} opacity={opacity} onOpacity={onOpacity} onChange={onChange} />
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <ColorInputRow variant="joined" label={name} value={value} opacity={opacity} onOpacity={onOpacity} clearable={s.name === 'ground'} onChange={onChange} onSwatch={() => setOpen((o) => !o)} lit={open} />
      {open && <SwatchGrid colors={s.options} value={value} onChange={(v) => { onChange(v); setOpen(false) }} />}
    </div>
  )
}

export function ShapeRow({ name, s, value, onChange, cols = 4 }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'left-start' })
  const options = s.options ?? []
  const picked = options.find((o) => o.value === value)
  const tiles = options.map(({ value: id, ...o }) => ({ id, ...o }))
  const icon = picked?.preview ?? picked?.after
  return (
    <>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="flex min-w-0 flex-1">
        <RailFieldButton className="min-w-0 flex-1" aria-label={name} pressed={open} icon={icon && <span className="size-4 overflow-hidden [&>img]:size-full [&>img]:object-cover">{icon}</span>}>{picked?.label ?? value}</RailFieldButton>
      </span>
      <PopoverPanel popover={popover} className="flex max-h-96 w-80 flex-col p-3" floatingProps={{ 'data-overlay': 'popover', 'aria-label': name }}>
        <AssetGrid search cols={cols} gap="gap-1" value={value} tiles={tiles} onPick={(t) => { onChange(t.id); setOpen(false) }} />
      </PopoverPanel>
    </>
  )
}

function PictureRow({ name, tweak, value, onChange, onUpload, onLibrary }) {
  const file = useRef(null)
  const { src, srcType } = typeof value === 'string' ? { src: value } : value ?? {}
  return (
    <div className="flex flex-col gap-2" role="group" aria-label={name} data-tweak={tweak}>
      {src && (srcType === 'video'
        ? <Output aspect="16 / 9"><video src={src} muted playsInline preload="auto" className="size-full object-contain" /></Output>
        : <Output aspect="16 / 9" src={src} alt={name} />)}
      <ButtonGroup wrap>
        {onUpload && <Button className="flex-1" onClick={() => file.current.click()}>Upload</Button>}
        {onLibrary && <Button className="flex-1" onClick={() => onLibrary(tweak)}>Library</Button>}
        {src && <Button className="flex-1" onClick={() => onChange(null)}>Remove</Button>}
      </ButtonGroup>
      {onUpload && <input ref={file} type="file" hidden accept="image/*,video/*" aria-label={`Upload ${name}`} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onUpload(tweak, f) }} />}
    </div>
  )
}

const AXES = [['x', 'X', ''], ['y', 'Y', ''], ['radius', 'R', 'col-span-2'], ['angle', 'A', 'col-span-2']]

function TransformRow({ name, s, value, onChange }) {
  return (
    <div className="grid w-full min-w-0 grid-cols-2 gap-2">
      {AXES.map(([axis, letter, className]) => {
        const turn = axis === 'angle'
        return (
          <Input key={axis} size="xs" prefix={letter} unit={turn ? '°' : s.unit ?? '%'} scrub min={turn ? undefined : s.min} max={turn ? undefined : s.max} className={`min-w-0 ${className}`.trim()}
            aria-label={`${name} ${axis === 'radius' || turn ? axis : letter}`} value={String(value?.[axis] ?? 0)}
            onCommit={(t) => { const n = parseFloat(t.replace(',', '.')); if (Number.isFinite(n)) onChange({ x: 0, y: 0, radius: 0, angle: 0, ...value, [axis]: turn ? n : clamp(n, s) }) }} />
        )
      })}
    </div>
  )
}

function Control({ name, s, value, onChange, describedBy, picker }) {
  if (s.editor === 'range') {
    const dec = s.step && s.step < 1 ? (String(s.step).split('.')[1]?.length ?? 2) : 0
    return <ControlGroup className="min-w-0 flex-1" aria-label={name} value={Number(value)} min={s.min} max={s.max} step={s.step ?? 1} formatValue={(v) => `${dec ? Number(v).toFixed(dec) : v}${s.unit ?? ''}`} onChange={(v) => onChange(v)}><ControlSlider fillFrom={s.min < 0 && s.max > 0 ? 0 : undefined} /></ControlGroup>
  }
  if (s.editor === 'int') {
    return <Field numeric name={name} value={value} unit={s.unit} describedBy={describedBy}
      onCommit={(t) => { const n = Math.round(Number(t)); if (t !== '' && Number.isFinite(n)) onChange(clamp(n, s)) }} />
  }
  if (s.editor === 'text') return <Field name={name} value={value} describedBy={describedBy} onCommit={(t) => onChange(t)} />
  if (s.editor === 'boolean') {
    const on = value === true || value === 'true'
    return <span className="flex flex-1 justify-end"><Switch aria-label={name} checked={on} onChange={(v) => onChange(v)} /></span>
  }
  if (s.editor === 'enum' && s.options?.length === 2) return <TabsRow variant="track" choice className="w-full" tabs={two(s.options)} value={String(value)} onChange={(v) => onChange(v)} />
  if (s.editor === 'enum' && (s.options?.length === 3 || s.options?.length === 4) && fits(two(s.options))) {
    return <TabsRow variant="track" choice fill ariaLabel={name} className="w-full [&>span>span]:min-w-0" value={String(value)} onChange={(v) => onChange(v)}
      tabs={two(s.options).map((o) => ({ ...o, label: <span className="min-w-0 truncate">{o.label}</span>, ariaLabel: o.label }))} />
  }
  if (s.editor === 'enum') return <MenuDropdown fused={false} variant="primary" ariaLabel={name} className="min-w-0 flex-1" value={String(value)} options={two(s.options ?? [])} onChange={(v) => onChange(v)} />
  if (s.editor === 'color' && s.opacity) return <ColorOpacityRow name={name} s={s} value={value} onChange={onChange} picker={picker} />
  if (s.editor === 'gradient') return <GradientRow name={name} value={value} onChange={onChange} picker={picker} />
  if (s.editor === 'color') return <ColorRow name={name} s={s} value={value} onChange={onChange} picker={picker} />
  if (s.editor === 'shape') return <ShapeRow name={name} s={s} value={value} onChange={onChange} />
  if (s.editor === 'point') return <FieldRange point label={name} value={value ?? [0, 0]} min={s.min} max={s.max} onChange={onChange} />
  if (s.editor === 'transform') return <TransformRow name={name} s={s} value={value} onChange={onChange} />
  if (s.editor === 'button') return <span className="flex flex-1 justify-end"><Button onClick={() => onChange(true)}>{s.text ?? name}</Button></span>
  return null
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

export default function RailTweaks({ spec, values = {}, onChange, help = {}, keys = null, labelWidth, labels = {}, picker, dots = {}, keyframes = {}, onKeyframe, locks = {}, onLock, resets = false, onUpload, onLibrary, tabs, tab, onTab, bare = false, line }) {
  const [ownTab, setOwnTab] = useState(null)
  const rowOf = ([key, s]) => {
    const helpId = help[key] ? `tweak-help-${key}` : undefined
    const name = labels[key] ?? key
    const value = values[key] === undefined || (values[key] === null && s.editor !== 'picture') ? s.default : values[key]
    const set = (v) => onChange(key, v)
    const dot = dots[key]
    const words = dot?.bound && dot.shown
    const locked = !!locks[key]
    const holds = s.editor !== 'button'
    const keyed = keyframes[key]
    const tall = s.editor === 'transform' || s.editor === 'gradient'
    const top = tall ? 'self-start' : ''
    const wraps = !!onKeyframe && keyed != null && !words && (s.editor === 'gradient' || (s.editor === 'color' && s.opacity))
    const row = s.editor === 'picture' ? <PictureRow key={key} name={name} tweak={key} value={value} onChange={set} onUpload={onUpload} onLibrary={onLibrary} /> : (
      <LabeledControl key={key} horizontal labelWidth={labelWidth} data-tweak={key} className={`${tall ? 'kol-pattern-align' : ''} ${wraps ? 'flex-wrap gap-y-1! [&>.kol-labeled-control-cell]:min-w-41!' : ''}`.trim()}
        label={dot ? <span className="flex min-w-0 items-center gap-1"><ParamBindDot align="start" bound={dot.bound} mode={dot.mode} label={name} items={dot.items} /><span className="truncate">{name}</span></span> : name}>
        {words
          ? <span className="kol-ui-help min-w-0 flex-1 truncate text-oq-64">{words}</span>
          : <Control name={name} s={s} value={value} onChange={set} describedBy={helpId} picker={picker} />}
        {resets && holds && !words && s.default !== undefined && !same(value, s.default) && <Button variant="ghost" iconOnly="rotate-left" aria-label={`${name} back to its default`} className={top} onClick={() => set(s.default)} />}
        {onKeyframe && holds && keyed != null && <Button variant="ghost" iconOnly={keyed ? 'keyframe-solid' : 'keyframe'} aria-label={`Keyframe ${name}`} aria-pressed={!!keyed} className={top} onClick={() => onKeyframe(key)} />}
        {onLock && holds && <Button variant="ghost" iconOnly={locked ? 'lock' : 'unlock'} aria-label={locked ? `Unlock ${name}` : `Lock ${name}`} aria-pressed={locked} className={`${locked ? '' : 'opacity-40 hover:opacity-100'} ${top}`.trim()} onClick={() => onLock(key)} />}
      </LabeledControl>
    )
    return [row, help[key] && <p key={`${key}-help`} id={helpId} className="kol-ui-help text-oq-64">{help[key]}</p>]
  }
  const sections = sectionsOf(spec, keys)
  if (bare) return <div className="flex flex-col gap-2">{sections.flatMap((s) => s.rows).map(rowOf)}</div>
  const draw = ({ title, rows }) => <LabeledControlSection key={title} variant="rail" label={title} line={line}>{rows.map(rowOf)}</LabeledControlSection>
  if (!tabs) return sections.map(draw)
  const shown = tabs.filter((t) => sections.some((s) => t.sections.includes(s.title)))
  const open = shown.find((t) => t.value === (tab ?? ownTab)) ?? shown[0]
  return (
    <>
      {sections.filter((s) => !tabs.some((t) => t.sections.includes(s.title))).map(draw)}
      {shown.length > 0 && <div className="shrink-0 px-4 py-2"><TabsRow variant="track" fill className="w-full" tabs={shown.map(({ value, label }) => ({ value, label }))} value={open.value} onChange={(v) => { setOwnTab(v); onTab?.(v) }} /></div>}
      {open && sections.filter((s) => open.sections.includes(s.title)).map(draw)}
    </>
  )
}
