import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleSampleHold — The body of the Sample and Hold module. The slew knob, the input and trigger, a hairline, the
 * output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   smooth, {Function} onSmoothChange   the slew
 * @param {boolean}  inConnected, trigConnected   which inputs are patched
 * @param {{current:*}} inRef, trigRef, outRef   the jacks' signals
 */
export default function ModuleSampleHold({ jack, id, smooth, onSmoothChange, inConnected, inRef, trigConnected, trigRef, outRef }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <ModuleKnob value={smooth} onChange={onSmoothChange} label="slew" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack jackComponent={jack} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack jackComponent={jack} type="in" port="trig" moduleId={id} active={trigConnected} signalRef={trigRef} label="trig" />
        <div className="bg-fg-08" style={{ width: 'var(--kol-hw-line)', height: 16 }} />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
