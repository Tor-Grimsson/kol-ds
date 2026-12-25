import Input from '../atoms/Input.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowStroke — The editor's Stroke window. the editor's Stroke window (from kol-fxr's `shell/windows/WindowStroke.jsx`, plan-2026-12-08-ds-owns-the-ui
 * 3.2): Weight (0 to 64 pt), Style (solid, dashed, dotted, each drawn), Cap and Join, on the selected layer; with
 * `disabled` the rows are greyed, as they do not apply.
 *
 *   value      `{ weight, style, cap, join }`: style 'solid' | 'dashed' | 'dotted', cap 'butt' | 'round' | 'square',
 *              join 'miter' | 'round' | 'bevel'
 *   layerId    the layer the window edits (a new one resets the Weight field)
 *   onWeight(n) the weight, clamped 0 to 64; onStyle(style), onCap(cap), onJoin(join)
 */
const LinePreview = ({ dash }) => (
  <svg width="40" height="2" viewBox="0 0 40 2" className="block"><line x1="0" y1="1" x2="40" y2="1" stroke="currentColor" strokeWidth="1.5" strokeDasharray={dash} /></svg>
)
const DotsPreview = () => (
  <svg width="40" height="3" viewBox="0 0 40 3" className="block">{[3, 11, 19, 27, 35].map((cx) => <circle key={cx} cx={cx} cy="1.5" r="1.25" fill="currentColor" />)}</svg>
)
const STYLE_OPTIONS = [
  { value: 'solid', label: <span className="flex justify-center" aria-label="Solid"><LinePreview /></span> },
  { value: 'dashed', label: <span className="flex justify-center" aria-label="Dashed"><LinePreview dash="4 3" /></span> },
  { value: 'dotted', label: <span className="flex justify-center" aria-label="Dotted"><DotsPreview /></span> },
]
const CAP_OPTIONS = [{ value: 'butt', label: 'Butt' }, { value: 'round', label: 'Round' }, { value: 'square', label: 'Square' }]
const JOIN_OPTIONS = [{ value: 'miter', label: 'Miter' }, { value: 'round', label: 'Round' }, { value: 'bevel', label: 'Bevel' }]
const off = (tabs, disabled) => (disabled ? tabs.map((t) => ({ ...t, disabled: true })) : tabs)

export default function WindowStroke({ value = {}, layerId, disabled = false, onWeight, onStyle, onCap, onJoin, onClose }) {
  const { weight = 0, style = 'solid', cap = 'butt', join = 'miter' } = value
  const commit = (raw) => { if (!disabled) onWeight?.(Math.max(0, Math.min(64, Number(parseFloat(raw)) || 0))) }
  return (
    <PopoverPanel variant="window" title="Stroke" name="stroke" onClose={onClose}>
      <LabeledControl horizontal label="Weight">
        <Input size="xs" key={`${layerId}-${weight}`} aria-label="Weight" defaultValue={`${weight} pt`} disabled={disabled} className="w-24"
          onBlur={(e) => commit(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
      </LabeledControl>
      <LabeledControl horizontal label="Style"><TabsRow variant="track" choice ariaLabel="Style" tabs={off(STYLE_OPTIONS, disabled)} value={style} onChange={(s) => !disabled && onStyle?.(s)} className="w-full" /></LabeledControl>
      <LabeledControl horizontal label="Cap"><TabsRow variant="track" choice ariaLabel="Cap" tabs={off(CAP_OPTIONS, disabled)} value={cap} onChange={onCap} className="w-full" /></LabeledControl>
      <LabeledControl horizontal label="Join"><TabsRow variant="track" choice ariaLabel="Join" tabs={off(JOIN_OPTIONS, disabled)} value={join} onChange={onJoin} className="w-full" /></LabeledControl>
    </PopoverPanel>
  )
}
