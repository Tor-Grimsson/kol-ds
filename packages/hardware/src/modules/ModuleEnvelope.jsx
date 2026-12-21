import LedToggle from '../switches/LedToggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleEnvelope — The body of the Envelope module. Cycle and trigger on top, the A, D, S and R knobs, the gate input
 * and the output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   attack, decay, sustain, release   with `onAttackChange` and so on
 * @param {boolean}  cycle, {Function} onCycleChange
 * @param {boolean}  clkConnected, gateConnected   which inputs are patched
 * @param {{current:*}} clkInRef, gateInRef, outRef   the jacks' signals
 */
export default function ModuleEnvelope({ jack, id, attack, decay, sustain, release, cycle, onAttackChange, onDecayChange, onSustainChange, onReleaseChange, onCycleChange, clkConnected, clkInRef, gateConnected, gateInRef, outRef }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12 }}>
        <LedToggle value={cycle} onChange={onCycleChange} label="cyc" padding={0} />
        <LabeledJack jackComponent={jack} type="in" port="trig" moduleId={id} active={clkConnected} signalRef={clkInRef} label="trig" size="sm" />
      </div>
      <ModuleKnob value={attack} onChange={onAttackChange} label="A" />
      <ModuleKnob value={decay} onChange={onDecayChange} label="D" />
      <ModuleKnob value={sustain} onChange={onSustainChange} label="S" />
      <ModuleKnob value={release} onChange={onReleaseChange} label="R" />
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port="gate" moduleId={id} active={gateConnected} signalRef={gateInRef} label="gate" />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
