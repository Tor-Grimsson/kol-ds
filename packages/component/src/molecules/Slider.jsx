import { useId } from 'react'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
import ControlGroup, { readNumber } from './ControlGroup.jsx'
import ControlSlider from './ControlSlider.jsx'
import LabeledControl from './LabeledControl.jsx'

const CONTROL_SLIDER_VARIANT = { minimal: 'single', dual: 'range' }
const DISPLAY = /(^|\s)(hidden|block|flex|inline-flex|grid)(?=\s|$)/

/**
 * Slider — The old name: ControlSlider is the track, ControlGroup puts the value beside it, LabeledControl the label.
 *
 * @deprecated 2026-12-20 → ControlSlider, in a ControlGroup for the value and a LabeledControl for the label
 */
export default function Slider({
  label, value = 0, onChange, min = 0, max = 100, step = 1, size, height, disabled = false, formatValue, className = '', displayWidth = 6,
  readoutPreset, defaultValue, readout = 'input', variant = 'minimal', value2, onChange2, label1, label2, playhead, onPlayheadChange,
  style, direction, onHold, stops, id, 'aria-label': ariaLabel, 'aria-describedby': describedBy, onDragState,
}) {
  warnOnce('Slider', 'Slider is now ControlSlider: put it in a ControlGroup for the value and a LabeledControl for the label')
  const ownId = useId()
  const trackId = id ?? ownId
  const now = CONTROL_SLIDER_VARIANT[variant] ?? variant
  const vertical = direction === 'vertical'
  const number = { value, onChange, min, max, step, defaultValue, disabled, id: trackId, 'aria-label': ariaLabel, 'aria-describedby': describedBy }
  const track = { variant: now, direction, length: vertical || now === 'panel' ? height : size, stops, playhead, onPlayheadChange, onDragState, onHold }
  if (now === 'panel') return <ControlSlider {...number} {...track} label={label} />

  if (now === 'range') {
    const [low, high] = [value ?? min, value2 ?? max]
    number.value = [low, high]
    number.onChange = ([a, b]) => { if (a !== low) onChange?.(a); if (b !== high) onChange2?.(b) }
  }
  const words = now === 'range' && (label1 || label2)
  const alone = readout === 'none' || words
  const outer = vertical || DISPLAY.test(className) ? className : `inline-flex ${className}`.trim()
  const box = label ? { className: words ? 'flex-1' : 'w-full' } : { className: outer, style }
  let part = alone
    ? <ControlSlider {...number} {...track} {...(words ? { className: 'h-4' } : box)} />
    : <ControlGroup {...number} {...box} readout={readout === 'value' ? 'text' : 'input'} formatValue={formatValue} chars={displayWidth} preset={readoutPreset}><ControlSlider {...track} /></ControlGroup>
  if (words) {
    const read = (v) => readNumber(v, { step, formatValue })
    part = (
      <div {...box} className={`control-slider ${box.className}`}>
        <div className="flex-1">
          <div className="kol-helper-12 text-meta flex items-center justify-between" style={{ marginBottom: -2 }}><span>{label1 ?? read(number.value[0])}</span><span>{label2 ?? read(number.value[1])}</span></div>
          {part}
        </div>
      </div>
    )
  }
  if (!label) return part
  const name = <label htmlFor={trackId}>{label}</label>
  const labelClass = `kol-helper-12 text-strong ${disabled ? 'opacity-50' : ''}`.trim()
  return vertical
    ? <LabeledControl label={name} labelClass={labelClass} className={className} style={style}>{part}</LabeledControl>
    : <LabeledControl horizontal label={name} labelWidth="fit-content" labelClass={labelClass} className={`gap-x-3 ${outer}`} style={style} {...(now === 'single' && { 'data-slider-touch': '' })}>{part}</LabeledControl>
}
