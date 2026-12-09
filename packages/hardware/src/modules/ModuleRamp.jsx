import { ModuleRow } from '../frames/ModuleLayout.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE RAMP MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/RampModule.jsx` (`RampPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the ramp's
 * engine, its state and the patch wiring (`jack`, its wired jack). */

/**
 * ModuleRamp — The body of the Ramp module: the shape keys, the rate knob with its CV jack, the reset and out jacks.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { rate, rst, out }
 * @param {Array<{value:string, icon:string}>} shapes  the shape keys
 * @param {number} rate  the rate knob, with onRateChange
 * @param {string} shape  the lit shape key, with onShapeChange
 * @param {string} id  the module's id, for the jacks
 * @param {boolean} rateCvConn  and syncConnected, which inputs are patched
 * @param {object} rateCvRef  with syncRef and outRef, the jacks' signals
 */
export default function ModuleRamp({ jack: Jack, words = {}, shapes, rate, shape, onRateChange, onShapeChange, id, rateCvConn, rateCvRef, syncConnected, syncRef, outRef }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={3} items={shapes} />
      <ModuleRow>
        <Jack type="in" port="rateCV" moduleId={id} active={rateCvConn} signalRef={rateCvRef} size="sm" />
        <ModuleKnob value={rate} onChange={onRateChange} label={words.rate} variant="row-right" />
      </ModuleRow>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <LabeledJack jackComponent={Jack} type="in" port="rst" moduleId={id} active={syncConnected} signalRef={syncRef} label={words.rst} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
