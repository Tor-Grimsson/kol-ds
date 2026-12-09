import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import Slider from '../molecules/Slider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * PopoverStroke — the stroke settings popover (from kol-fxr's `ui/PopoverStroke.jsx`, plan-2026-12-08-ds-owns-the-ui 3.2):
 * titled, close; tabs Basic, Dynamic, Brush (the stroke's mode: Dynamic's Frequency, Wiggle and Smoothen; Brush's brush,
 * drawn, its Direction and, for a scatter brush, Gap and Wiggle; a brush hides Style, End points and Join); Style with a
 * line sample; Width profile, the profile drawn, with its flip button; End points (an open path's); Join as three icon
 * buttons; Miter angle.
 *
 *   value     `{ style, join, miter, profile, ends, mode, dynamic, brush }`: style 'Solid' | 'Dashed' | 'Dotted'; join
 *             'miter' | 'round' | 'bevel'; miter in degrees; profile `{ key, samples }` or null; ends `[start, end]` or
 *             null; mode 'basic' | 'dynamic' | 'brush', or null (no tabs); dynamic `{ frequency, wiggle, smoothen }`;
 *             brush `{ brush, direction, gap, wiggle }`
 *   brushes   `[{ value, body, scatter }]`: each brush, its drawing along a 104 by 8 line (SVG markup in currentColor,
 *             the host's stroke engine) and whether it scatters
 *   onChange  gets one of { style } { join } { miter } { profile: key } { flip: true } { ends } { mode } { dynamic: part }
 *             { brush: part }
 */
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

/* a profile drawn: the stroke's outline across the field, mirrored about its centre line */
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

/* END POINTS: each end drawn as a line with its end, the start's turned to face left */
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
/** EndPointSelect — one end's dropdown: the field shows the drawing, the list the drawing and its word. */
export function EndPointSelect({ end, start = false, onChange, className = '' }) {
  return (
    <Dropdown fused={false} ariaLabel={start ? 'Start point' : 'End point'} value={end}
      options={Object.keys(END_WORDS).map((k) => ({ value: k, label: <span className="flex items-center gap-2"><EndGlyph end={k} start={start} /><span data-end-word>{END_WORDS[k]}</span></span> }))}
      onChange={onChange} className={`[&_[data-end-word]]:hidden ${className}`} />
  )
}
/* the start and end, side by side */
function EndPointsPair({ ends, onChange }) {
  return (
    <div className="grid min-w-0 flex-1 grid-cols-2 gap-2" data-end-points>
      <EndPointSelect start end={ends[0]} onChange={(v) => onChange([v, ends[1]])} className="w-full" />
      <EndPointSelect end={ends[1]} onChange={(v) => onChange([ends[0], v])} className="w-full" />
    </div>
  )
}

const JOINS = [['miter', 'join-miter', 'Miter'], ['round', 'join-round', 'Round'], ['bevel', 'join-bevel', 'Bevel']]

/* BRUSHES: each drawn as the stroke draws it, along a line across the field */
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

export default function PopoverStroke({ anchor, open, onClose, value = { style: 'Solid', join: 'miter', miter: 28.96 }, brushes = [], onChange }) {
  const mode = value.mode ?? 'basic'
  const dyn = value.dynamic, br = value.brush
  const slider = (label, v, set, max = 100, min = 0) => (
    <Row label={label}><Slider variant="minimal" readout="input" className="min-w-0 flex-1" aria-label={label} min={min} max={max} step={1} value={v} onChange={(n) => set(Math.round(n))} /></Row>
  )
  const p = value.profile
  const profiles = p && [...Object.keys(PRESET_SAMPLES).map((k) => ({ value: k, label: <ProfileGlyph samples={k === p.key ? p.samples : PRESET_SAMPLES[k]} title={PRESET_WORDS[k]} /> })),
    ...(p.key === 'custom' ? [{ value: 'custom', label: <ProfileGlyph samples={p.samples} title={PRESET_WORDS.custom} /> }] : [])]
  const miter = Math.round(value.miter * 100) / 100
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
              <ButtonGroup layout="joined" variant="track" ariaLabel="Direction" className="w-full" value={br.direction} onChange={(direction) => onChange?.({ brush: { direction } })}
                options={DIRECTIONS.map(([v, icon, label]) => ({ value: v, label: <><IconLoader name={icon} size={16} /><span className="sr-only">{label}</span></> }))} />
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
            <Dropdown fused={false} ariaLabel="Stroke style" value={value.style} options={Object.keys(STYLES).map(styleOption)} onChange={(style) => onChange?.({ style })} className="flex-1" />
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
            <div className="-mx-4 my-1 border-t border-(--kol-oq-08)" />
            <Row label="End points"><EndPointsPair ends={value.ends} onChange={(ends) => onChange?.({ ends })} /></Row>
          </>
        )}
        {mode !== 'brush' && (<>
          <div className="-mx-4 my-1 border-t border-(--kol-oq-08)" />
          <Row label="Join">
            <ButtonGroup layout="joined" variant="track" ariaLabel="Join" className="w-full" value={value.join} onChange={(join) => onChange?.({ join })}
              options={JOINS.map(([v, icon, label]) => ({ value: v, label: <><IconLoader name={icon} size={16} /><span className="sr-only">{label}</span></> }))} />
          </Row>
          <Row label="Miter angle">
            <Input size="sm" iconLeft="angle" aria-label="Miter angle" value={`${miter}°`} disabled={value.join !== 'miter'}
              onCommit={(text) => { const n = parseFloat(text); if (Number.isFinite(n)) onChange?.({ miter: n }) }} className="w-full" />
          </Row>
        </>)}
      </div>
    </PopoverPanel>
  )
}
