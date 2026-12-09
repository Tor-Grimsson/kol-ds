import JackSocket from '../indicators/JackSocket.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE CONSTANT MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/ConstantModule.jsx` (`ConstantPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` (1U) and
 * keeps the value's output. */

/**
 * ModuleConstant — The body of the Constant module. One knob over one output jack.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jack's `moduleId`
 * @param {number}   value, {Function} onValueChange
 * @param {{current:*}} outputRef  the output's signal
 */
export default function ModuleConstant({ jack, id, value, onValueChange, outputRef }) {
  const Jack = jack ?? JackSocket
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '100%',
      padding: '4px 0',
    }}>

      {/* Knob */}
      <ModuleKnob value={value} onChange={onValueChange} />

      {/* Output jack */}
      <Jack
        type="out"
        port="value"
        moduleId={id}
        signalRef={outputRef}
        label="out"
      />
    </div>
  )
}
