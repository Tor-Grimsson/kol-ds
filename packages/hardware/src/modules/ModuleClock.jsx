import FlipToggle from '../switches/FlipToggle.jsx'
import LED from '../indicators/LED.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE CLOCK MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/ClockModule.jsx` (`ClockPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the clock.
 * Its 6px BPM readout is the micro role. */

const DIVS = [1, 2, 3, 4, 5, 6, 7, 8]

/**
 * ModuleClock — The body of the Clock module. Run and stop, the beat LED, the BPM knob and its readout, and the eight
 * division outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id                 the module's id, the jacks' `moduleId`
 * @param {number}   bpm, {Function} onBpmChange
 * @param {boolean}  running, {Function} onRunningChange
 * @param {boolean}  clockPulse          the beat LED
 * @param {Object<number, {current:*}>} outRefs  the division outputs' signals, by division 1 to 8
 */
export default function ModuleClock({ jack, id, bpm, running, clockPulse, onBpmChange, onRunningChange, outRefs }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <div style={{ position: 'relative' }}>
        <FlipToggle value={running} onChange={onRunningChange} labelA="run" labelB="stop" />
        <div style={{ position: 'absolute', left: -10, top: '50%', transform: 'translateY(-50%)' }}>
          <LED active={clockPulse} color="yellow" />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <ModuleKnob value={bpm} onChange={onBpmChange} min={20} max={300} label="BPM" />
        <span className="kol-hw-micro text-fg-48" style={{ lineHeight: 1 }}>{bpm}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
        {DIVS.map(d => (
          <LabeledJack key={d} jackComponent={jack} type="out" port={`d${d}`} moduleId={id} signalRef={outRefs[d]} label={d === 1 ? '1' : `1/${d}`} />
        ))}
      </div>
    </div>
  )
}
