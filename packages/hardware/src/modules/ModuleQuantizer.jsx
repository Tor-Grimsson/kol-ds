import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE QUANTIZER MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/QuantizerModule.jsx` (`QuantizerPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleQuantizer — The body of the Quantizer module. Snap continuous signal to discrete steps 4HP
 *
 * @param {*}        steps
 * @param {Function} onStepsChange
 * @param {string}   id
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {object}   outputRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleQuantizer({ steps, onStepsChange, id, inConnected, inRef, outputRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>

      <Knob value={steps} onChange={onStepsChange} min={2} max={16} label="steps" />

      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outputRef} label="out" />
      </div>
    </div>
  )
}
