import JackSocket from '../indicators/JackSocket.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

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

      <ModuleKnob value={value} onChange={onValueChange} />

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
