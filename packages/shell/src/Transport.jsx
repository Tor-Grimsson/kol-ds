import { useRef, useState } from 'react'
import { Button, ButtonSplit, MenuDropdown, Input, InputGroup, LabeledControl, LabeledControlSection, PopoverPanel, ToggleGroup, Tooltip, ToolSplit } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ToolRail, { ToolRailRule } from './ToolRail.jsx'

const UNITS = [{ value: 's', label: 'Seconds' }, { value: 'ms', label: 'Milliseconds' }]
const LOOP = [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]
const inUnit = (seconds, unit) => (unit === 'ms' ? `${Math.round(seconds * 1000)} ms` : `${seconds.toFixed(2)} s`)

/**
 * Transport: Play and the time in one bar. Play, the time and its settings, in one ToolRail.
 *
 * The time is a field: press it and type, and playing stops. The sliders button beside it opens a window with the unit,
 * the length and the loop. Type 0 to go to the start.
 *
 * @param {boolean} [playing=false]  it plays; the button shows Pause
 * @param {Function} onPlay  `(next) => void`, play or pause
 * @param {number|string} [time=0]  seconds, shown in the unit; text is shown as given, with no unit
 * @param {Function} [onTime]  `(seconds) => void`, or `(text) => void` when `time` is text; unset, the field can only be read
 * @param {string} [timeLabel='Time']  the field's name
 * @param {number} [length]  how long it is, in seconds; a typed time stops there
 * @param {Function} [onLength]  `(seconds) => void`, puts Length in the window
 * @param {boolean} [showLength=false]  with `length`: the length after the time, in the unit, to read only (`1.20 s / 5.00 s`)
 * @param {string} [lengthLabel]  the length as text, for a `time` that is text; drawn the same way
 * @param {boolean} [loop=false]  it starts over at the end
 * @param {Function} [onLoop]  `(next) => void`, puts Loop in the window
 * @param {boolean} [keyframe=false]  auto-keyframe is on, in red
 * @param {Function} [onKeyframe]  `(next) => void`, puts auto-keyframe in the bar
 * @param {Function} [onStep]  `(by) => void`, by 1 or -1: a button on each side of the field, or of the time and its length
 * @param {boolean} [atStart=false]  with `onStep`: nothing to step back to
 * @param {boolean} [atEnd=false]  with `onStep`: nothing to step forward to
 * @param {ReactNode} [before]  ToolSplits before the field
 * @param {ReactNode} [after]  ToolSplits after the field
 * @param {ReactNode} [end]  your own ToolSplits, after a line
 * @param {string} [className]  on the bar
 */
export default function Transport({ playing = false, onPlay, time = 0, onTime, timeLabel = 'Time', length, onLength, showLength = false, lengthLabel, loop = false, onLoop, keyframe = false, onKeyframe, onStep, atStart = false, atEnd = false, before, after, end, className = '' }) {
  const [unit, setUnit] = useState('s')
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const timed = typeof time === 'number'
  const settings = timed || !!onLength || !!onLoop
  const shown = timed ? inUnit(time, unit) : String(time ?? '')
  const total = lengthLabel ?? (showLength && length > 0 ? inUnit(length, unit) : null)
  const steps = !!onStep && (timed || total != null)
  const read = (text) => { const n = parseFloat(text) / (unit === 'ms' ? 1000 : 1); return Number.isFinite(n) && n >= 0 ? n : null }
  const type = onTime && ((text) => {
    if (!timed) return onTime(text)
    const n = read(text)
    if (n != null) onTime(length > 0 ? Math.min(n, length) : n)
  })
  const setLength = (text) => {
    const n = read(text)
    if (!n) return
    onLength(n)
    if (timed && time > n) onTime?.(n)
  }
  const step = (by, off, label, shortcut) => (
    <Tooltip asChild label={label} shortcut={shortcut}>
      <Button variant="primary" size="md" iconOnly={by < 0 ? 'step-back' : 'step-forward'} aria-label={label} disabled={off} onClick={() => onStep(by)} />
    </Tooltip>
  )
  const field = (className) => <Input size="md" hug aria-label={timeLabel} value={shown} onCommit={type} onFocus={(e) => onTime && e.target.select()} className={className} inputClassName="flex-1 text-center" />
  const pause = (e) => { if (onTime && playing && e.target.tagName === 'INPUT') onPlay?.(false) }
  return (
    <div ref={bar} className="flex">
      <ToolRail className={className}>
        <ToolSplit icon={<IconLoader name={playing ? 'pause' : 'play'} scale="large" />} label={playing ? 'Pause' : 'Play'} onClick={() => onPlay?.(!playing)} />
        {onKeyframe && <ToolSplit icon={keyframe ? 'keyframe-solid' : 'keyframe'} label={`Turn ${keyframe ? 'off' : 'on'} auto-keyframe`} shortcut="⇧K" lit={keyframe} onClick={() => onKeyframe(!keyframe)} className={keyframe ? '[&_.kol-btn-split-main]:text-(--ui-error)!' : ''} />}
        {before}
        {steps && <ToolSplit icon="step-back" label="Step backward" shortcut="←" disabled={atStart} onClick={() => onStep(-1)} />}
        <div className="flex [&_input]:tabular-nums" onFocus={pause}>
          {settings
            ? <ButtonSplit variant="primary" size="md" accent menuIcon="settings-sliders-vertical" menuLabel="Timeline settings" menuTooltip={false} menuOpen={open} onMenu={() => setOpen((was) => !was)} renameLabel={timeLabel} renameValue={shown} onRename={type} />
            : onStep && !steps
              ? <InputGroup size="md" aria-label={timeLabel}>{step(-1, atStart, 'Step backward', '←')}{field('min-w-18')}{step(1, atEnd, 'Step forward', '→')}</InputGroup>
              : field('min-w-18')}
        </div>
        {total != null && <span className="kol-transport-length whitespace-nowrap text-oq-48 tabular-nums">/ {total}</span>}
        {steps && <ToolSplit icon="step-forward" label="Step forward" shortcut="→" disabled={atEnd} onClick={() => onStep(1)} />}
        {after}
        {end && <><ToolRailRule />{end}</>}
      </ToolRail>
      {settings && (
        <PopoverPanel anchor={bar} open={open} onClose={() => setOpen(false)} placement="bottom-end" title="Timeline settings" width="240px">
          <LabeledControlSection variant="editor">
            {timed && <LabeledControl horizontal label="Units"><MenuDropdown variant="primary" fused={false} ariaLabel="Units" className="min-w-0 flex-1" options={UNITS} value={unit} onChange={setUnit} /></LabeledControl>}
            {onLength && <LabeledControl horizontal label="Length"><Input aria-label="Length" className="min-w-0 flex-1" value={inUnit(length ?? 0, unit)} onCommit={setLength} /></LabeledControl>}
            {onLoop && <LabeledControl horizontal label="Loop"><ToggleGroup variant="primary" className="w-full min-w-0 flex-1" ariaLabel="Loop" options={LOOP} value={loop ? 'on' : 'off'} onChange={(v) => onLoop(v === 'on')} /></LabeledControl>}
          </LabeledControlSection>
        </PopoverPanel>
      )}
    </div>
  )
}
