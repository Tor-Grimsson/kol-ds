import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import Slider from '../molecules/Slider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import { PopoverPanel, Tooltip } from '../utilities/Popover.jsx'
import { PopoverSolid } from './ColorPicker.jsx'
import { RailAct, RailStrokeLine } from './RailSections.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism — a rail section of ColorInputRow, RailStrokeLine and the stroke's settings window */
const STYLES = { Solid: '', Dashed: '4 3', Dotted: '1 3' }
const styleOption = (s) => ({
  value: s,
  label: (
    <span className="flex items-center gap-2">
      <svg width="16" height="2" viewBox="0 0 16 2" className="block shrink-0" aria-hidden="true"><line x1="0" y1="1" x2="16" y2="1" stroke="currentColor" strokeWidth="1.5" strokeDasharray={STYLES[s] || undefined} strokeLinecap={s === 'Dotted' ? 'round' : undefined} /></svg>
      {s}
    </span>
  ),
})

function ProfileGlyph({ samples, title }) {
  const W = 104, H = 8, n = samples.length - 1
  const top = samples.map((v, i) => `${((i / n) * W).toFixed(1)} ${(H / 2 - (v * H) / 2).toFixed(2)}`)
  const bot = samples.map((v, i) => `${((i / n) * W).toFixed(1)} ${(H / 2 + (v * H) / 2).toFixed(2)}`).reverse()
  return (
    <span className="flex min-w-0 items-center">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block max-w-full" aria-hidden="true"><path d={`M ${top.join(' L ')} L ${bot.join(' L ')} Z`} fill="currentColor" /></svg>
      <span className="sr-only">{title}</span>
    </span>
  )
}
const PRESET_SAMPLES = {
  uniform: Array(11).fill(1),
  taper: Array.from({ length: 11 }, (_, i) => 1 - i / 10),
  lens: Array.from({ length: 11 }, (_, i) => 1 - Math.abs((2 * i) / 10 - 1)),
}
const PRESET_WORDS = { uniform: 'Uniform', taper: 'Taper', lens: 'Lens', custom: 'Custom' }

const END_WORDS = { none: 'None', 'line-arrow': 'Line arrow', 'triangle-arrow': 'Triangle arrow', 'reversed-triangle': 'Reversed triangle', 'circle-arrow': 'Circle arrow', 'diamond-arrow': 'Diamond arrow', round: 'Round', square: 'Square' }
const END_GLYPH = {
  none: null,
  'line-arrow': <path d="M27 2L31 6L27 10" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />,
  'triangle-arrow': <path d="M26 2.5L32 6L26 9.5Z" fill="currentColor" />,
  'reversed-triangle': <path d="M32 2.5L32 9.5L26 6Z" fill="currentColor" />,
  'circle-arrow': <circle cx="30" cy="6" r="2.5" fill="currentColor" />,
  'diamond-arrow': <path d="M27 6L30 3L33 6L30 9Z" fill="currentColor" />,
  round: <circle cx="30" cy="6" r="1.5" fill="currentColor" />,
  square: <rect x="30" y="4.5" width="1.5" height="3" fill="currentColor" />,
}
function EndGlyph({ end, start }) {
  return (
    <svg width="34" height="12" viewBox="0 0 34 12" className="block min-w-0 shrink" aria-hidden="true" style={start ? { transform: 'scaleX(-1)' } : undefined}>
      <line x1="2" y1="6" x2="30" y2="6" stroke="currentColor" strokeWidth="1.5" />
      {END_GLYPH[end]}
    </svg>
  )
}
/** EndPointSelect — One line end's dropdown. */
export function EndPointSelect({ end, start = false, onChange, className = '' }) {
  return (
    <Dropdown fused={false} ariaLabel={start ? 'Start point' : 'End point'} value={end}
      options={Object.keys(END_WORDS).map((k) => ({ value: k, label: <span className="flex items-center gap-2"><EndGlyph end={k} start={start} /><span data-end-word>{END_WORDS[k]}</span></span> }))}
      onChange={onChange} className={`[&_[data-end-word]]:hidden ${className}`} />
  )
}
function EndPointsPair({ ends, onChange }) {
  return (
    <div className="grid min-w-0 flex-1 grid-cols-2 gap-2" data-end-points>
      <EndPointSelect start end={ends[0]} onChange={(v) => onChange([v, ends[1]])} className="w-full" />
      <EndPointSelect end={ends[1]} onChange={(v) => onChange([ends[0], v])} className="w-full" />
    </div>
  )
}

export const ENDS = [['flat', 'cap-butt', 'Flat'], ['round', 'cap-round', 'Round'], ['square', 'cap-square', 'Square']]
export const JOINS = [['miter', 'join-miter', 'Miter'], ['round', 'join-round', 'Round'], ['bevel', 'join-bevel', 'Bevel']]
const SIDES = [['1', 'align-horizontal-left', 'Left of the line'], ['0', 'align-horizontal-center', 'On the line'], ['-1', 'align-horizontal-right', 'Right of the line']]
const ALIGNS = ['Inside', 'Center', 'Outside']

const BRUSH_WORDS = { taper: 'Taper', blob: 'Blob', ribbon: 'Ribbon', chisel: 'Chisel', dot: 'Dot', dash: 'Dash', cross: 'Cross', leaf: 'Leaf' }
function BrushGlyph({ brush, body }) {
  const W = 104, H = 8
  return (
    <span className="flex min-w-0 items-center">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} overflow="visible" className="block max-w-full" aria-hidden="true" dangerouslySetInnerHTML={{ __html: body ?? '' }} />
      <span className="sr-only">{BRUSH_WORDS[brush] ?? brush}</span>
    </span>
  )
}
const MODE_TABS = [['basic', 'Basic'], ['dynamic', 'Dynamic'], ['brush', 'Brush']]
const DIRECTIONS = [['forward', 'arrow-right', 'Forward'], ['reverse', 'arrow-left', 'Reverse']]

function Row({ label, children }) {
  return (
    <div className="flex items-center gap-2">
      <span className="kol-ui-label w-19 shrink-0 text-oq-64">{label}</span>
      <div className="flex min-w-0 flex-1 items-center gap-1 [&>span:first-child]:min-w-0 [&>span:first-child]:flex-1">{children}</div>
    </div>
  )
}

/**
 * Stroke — An outline's colour, weight and position, and its settings window.
 *
 * A section of an editor's rail. The settings button opens style, width profile, end points, join and miter angle;
 * with `value.mode`, tabs for Basic, Dynamic and Brush. Every change comes back as one small part, such as
 * `{ join: 'round' }`: merge it into your stroke.
 *
 * @param {Object}   [value]          `{ color, opacity, align, weight, ends, style, join, miter, profile, mode, dynamic, brush }`; leave out `ends`, `profile` or `mode` to hide their rows
 * @param {Function} [onChange]       `(part) => void`, one of `{ color }`, `{ opacity }`, `{ align }`, `{ weight }`, `{ ends }`, `{ style }`, `{ join }`, `{ miter }`, `{ profile }`, `{ flip }`, `{ mode }`, `{ dynamic }`, `{ brush }`
 * @param {Object[]} [brushes]        `{ value, body, scatter }` each, `body` the brush drawn as SVG on a 104 by 8 line
 * @param {'rail'|'settings'|'nib'} [variant='rail']  `settings` the window alone, beside `anchor`; `nib` a pen's width and height, side, ends and corners
 * @param {Element}  [anchor]         `settings`: what it opens from
 * @param {boolean}  [open]           `settings`: shown or not
 * @param {Function} [onClose]        `settings`: the close button, Escape or a press outside
 */
export default function Stroke({ variant, ...props }) {
  if (variant === 'settings') return <StrokeSettings {...props} />
  if (variant === 'nib') return <StrokeNib {...props} />
  return <StrokeRail {...props} />
}

function StrokeRail({ value = {}, onChange, brushes }) {
  const line = useRef(null)
  const [open, setOpen] = useState(false)
  const align = value.align ?? 'center'
  return (
    <LabeledControlSection variant="editor" label="Stroke">
      <ColorInputRow joined picker={PopoverSolid} label="Stroke" value={value.color ?? ''} opacity={value.opacity ?? 100}
        onChange={(color) => onChange?.({ color })} onOpacity={(opacity) => onChange?.({ opacity })} />
      <RailStrokeLine lineRef={line} canAlign positions={ALIGNS}
        layer={{ type: 'rect', strokeWidth: value.weight ?? 1, strokeAlign: align }}
        onPatch={(p) => onChange?.(p.strokeAlign ? { align: p.strokeAlign } : { weight: p.strokeWidth })}
        settings={<RailAct icon="sliders-rows" label="Stroke settings" lit={open} onClick={() => setOpen(!open)} />} />
      {value.ends && <EndPointsPair ends={value.ends} onChange={(ends) => onChange?.({ ends })} />}
      <StrokeSettings anchor={line} open={open} onClose={() => setOpen(false)} value={value} brushes={brushes} onChange={onChange} />
    </LabeledControlSection>
  )
}

function StrokeSettings({ anchor, open, onClose, value = { style: 'Solid', join: 'miter', miter: 28.96 }, brushes = [], onChange }) {
  const mode = value.mode ?? 'basic'
  const dyn = value.dynamic, br = value.brush
  const slider = (label, v, set, max = 100, min = 0) => (
    <Row label={label}><Slider variant="minimal" readout="input" className="min-w-0 flex-1" aria-label={label} min={min} max={max} step={1} value={v} onChange={(n) => set(Math.round(n))} /></Row>
  )
  const p = value.profile
  const profiles = p && [...Object.keys(PRESET_SAMPLES).map((k) => ({ value: k, label: <ProfileGlyph samples={k === p.key ? p.samples : PRESET_SAMPLES[k]} title={PRESET_WORDS[k]} /> })),
    ...(p.key === 'custom' ? [{ value: 'custom', label: <ProfileGlyph samples={p.samples} title={PRESET_WORDS.custom} /> }] : [])]
  const miter = Math.round((value.miter ?? 28.96) * 100) / 100
  const scatter = !!brushes.find((b) => b.value === br?.brush)?.scatter
  return (
    <PopoverPanel anchor={anchor} open={open} onClose={onClose} title="Stroke settings">
      <div className="flex flex-col gap-2 px-4 pb-4" data-stroke-settings>
        {value.mode && <TabsRow variant="track" fill tabs={MODE_TABS.map(([, word]) => word)} value={MODE_TABS.find(([m]) => m === mode)[1]} onChange={(word) => onChange?.({ mode: MODE_TABS.find(([, w]) => w === word)[0] })} className="mb-1 w-full" />}
        {mode === 'dynamic' && (
          <>
            {slider('Frequency', dyn.frequency, (frequency) => onChange?.({ dynamic: { frequency } }))}
            {slider('Wiggle', dyn.wiggle, (wiggle) => onChange?.({ dynamic: { wiggle } }))}
            {slider('Smoothen', dyn.smoothen, (smoothen) => onChange?.({ dynamic: { smoothen } }))}
          </>
        )}
        {mode === 'brush' && (
          <>
            <Row label="Brush">
              <Dropdown fused={false} ariaLabel="Brush" value={br.brush} options={brushes.map((b) => ({ value: b.value, label: <BrushGlyph brush={b.value} body={b.body} /> }))} onChange={(brush) => onChange?.({ brush: { brush } })} className="w-full" />
            </Row>
            <Row label="Direction">
              <ToggleGroup track ariaLabel="Direction" className="w-full" value={br.direction} onChange={(direction) => onChange?.({ brush: { direction } })}
                options={DIRECTIONS.map(([v, icon, label]) => ({ value: v, icon, ariaLabel: label }))} />
            </Row>
            {scatter && (
              <>
                {slider('Gap', br.gap, (gap) => onChange?.({ brush: { gap } }), 200, 1)}
                {slider('Wiggle', br.wiggle, (wiggle) => onChange?.({ brush: { wiggle } }))}
              </>
            )}
          </>
        )}
        {mode !== 'brush' && (
          <Row label="Style">
            <Dropdown fused={false} ariaLabel="Stroke style" value={value.style ?? 'Solid'} options={Object.keys(STYLES).map(styleOption)} onChange={(style) => onChange?.({ style })} className="flex-1" />
          </Row>
        )}
        {profiles && (
          <Row label="Width profile">
            <Dropdown fused={false} ariaLabel="Width profile" value={p.key} options={profiles} onChange={(key) => key !== 'custom' && onChange?.({ profile: key })} className="w-full" />
            <Button iconOnly="flip-horizontal" aria-label="Flip width profile" disabled={p.key === 'uniform'} onClick={() => onChange?.({ flip: true })} />
          </Row>
        )}
        {value.ends && mode !== 'brush' && (
          <>
            <div className="-mx-4 my-1 h-px bg-(--kol-oq-08)" />
            <Row label="End points"><EndPointsPair ends={value.ends} onChange={(ends) => onChange?.({ ends })} /></Row>
          </>
        )}
        {mode !== 'brush' && (<>
          <div className="-mx-4 my-1 h-px bg-(--kol-oq-08)" />
          <Row label="Join">
            <ToggleGroup track ariaLabel="Join" className="w-full" value={value.join ?? 'miter'} onChange={(join) => onChange?.({ join })}
              options={JOINS.map(([v, icon, label]) => ({ value: v, icon, ariaLabel: label }))} />
          </Row>
          <Row label="Miter angle">
            <Input size="xs" iconLeft="angle" aria-label="Miter angle" value={`${miter}°`} disabled={(value.join ?? 'miter') !== 'miter'}
              onCommit={(text) => { const n = parseFloat(text); if (Number.isFinite(n)) onChange?.({ miter: n }) }} className="w-full" />
          </Row>
        </>)}
      </div>
    </PopoverPanel>
  )
}

const r1 = (v) => Math.round(v * 10) / 10
const toNum = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }
const Pick = ({ label, set, value, onChange }) => (
  <ToggleGroup track ariaLabel={label} className="w-full" value={value} onChange={onChange}
    options={set.map(([v, icon, word]) => ({ value: v, icon, ariaLabel: word }))} />
)
function NibField({ value, onCommit, trailing, ...rest }) {
  const glued = typeof trailing === 'string' && value !== '' && value != null
  return (
    <Input size="xs" {...(glued ? {} : trailing ? { suffix: trailing } : {})} value={glued ? `${value}${trailing}` : value}
      onCommit={(text) => { const n = toNum(text); if (n != null) onCommit?.(n) }} className="w-full" hug {...rest} />
  )
}
const Dim = ({ reason, children }) => (
  <Tooltip label={reason}>
    <span data-dimmed="" className="flex w-full min-w-0 opacity-40 [&_*]:pointer-events-none">
      <fieldset disabled className="contents">{children}</fieldset>
    </span>
  </Tooltip>
)

function StrokeNib({ size = {}, onSize, side, onSide, end, onEnd, join, onJoin, corners }) {
  const { W, H } = size
  const sizeField = (which, label) => (
    <NibField aria-label={label} value={W == null ? '' : String(r1(which === 'W' ? W : H))} placeholder="Mixed" data-stroke-size={which}
      onCommit={(v) => v > 0 && onSize?.(which, v)} />
  )
  const joins = <Pick label="Corners" set={JOINS} value={join ?? ''} onChange={onJoin} />
  return (
    <LabeledControlSection variant="editor" label="Stroke">
      <div className="flex flex-col gap-2" data-stroke-panel>
        <div className="flex items-center gap-2">
          <Tooltip label="Width"><span className="flex size-4 shrink-0 rotate-90 text-(--kol-oq-64)"><IconLoader name="arrows-vertical" size={16} /></span></Tooltip>
          <span className="min-w-0 flex-1">{sizeField('W', 'Stroke width')}</span>
          <Tooltip label="Height"><span className="flex size-4 shrink-0 text-(--kol-oq-64)"><IconLoader name="arrows-vertical" size={16} /></span></Tooltip>
          <span className="min-w-0 flex-1">{sizeField('H', 'Stroke height')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex w-[78px] shrink-0" data-stroke-side>
            <ToggleGroup track ariaLabel="Side of the line" className="w-full min-w-0" value={side == null ? '' : String(Math.sign(side))}
              onChange={(v) => onSide?.(Number(v) || null)}
              options={SIDES.map(([v, icon, word]) => ({ value: v, icon, ariaLabel: word }))} />
          </div>
          <NibField aria-label="Side, percent" trailing="%" value={side == null ? '' : String(Math.round(side * 100))} placeholder="Mixed" className="w-[74px]! shrink-0" data-stroke-pos
            onCommit={(v) => onSide?.(Math.max(-1, Math.min(1, v / 100)) || null)} />
        </div>
        <div className="mx-auto w-[78px]" data-stroke-ends><Pick label="Ends" set={ENDS} value={end ?? ''} onChange={onEnd} /></div>
        <div className="mx-auto w-[78px]" data-stroke-corners>{corners ? joins : <Dim reason="This letter's lines have no corners">{joins}</Dim>}</div>
      </div>
    </LabeledControlSection>
  )
}
