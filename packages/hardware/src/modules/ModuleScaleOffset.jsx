import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE SCALEOFFSET MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/ScaleOffsetModule.jsx` (`ScaleOffsetPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleScaleOffset — The body of the ScaleOffset module. Multiply and offset a signal 4HP
 *
 * @param {*}        scale
 * @param {*}        offset
 * @param {Function} onScaleChange
 * @param {Function} onOffsetChange
 * @param {string}   id
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {object}   outputRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleScaleOffset({ scale, offset, onScaleChange, onOffsetChange, id, inConnected, inRef, outputRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>

      <Knob value={scale} onChange={onScaleChange} min={0} max={200} label="scl" variant="row-right" />
      <Knob value={offset} onChange={onOffsetChange} label="ofs" variant="row-right" bipolar />

      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outputRef} label="out" />
      </div>
    </div>
  )
}
