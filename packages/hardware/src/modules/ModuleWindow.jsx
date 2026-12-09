import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE WINDOW MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/WindowModule.jsx` (`WindowPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleWindow — The body of the Window module. Clip input to a window, re-zero, offset 1U. out = (clamp(input, lo, hi) - lo) + ofs
 *
 * @param {*}        lo
 * @param {*}        hi
 * @param {*}        ofs
 * @param {Function} onLoChange
 * @param {Function} onHiChange
 * @param {Function} onOfsChange
 * @param {string}   id
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {object}   outputRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleWindow({ lo, hi, ofs, onLoChange, onHiChange, onOfsChange, id, inConnected, inRef, outputRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
      height: '100%', paddingTop: 10, paddingRight: 8, paddingBottom: 0, paddingLeft: 8, gap: 6,
    }}>
      {/* Knobs in a flex row */}
      <div style={{ display: 'flex', flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <Knob value={lo} onChange={onLoChange} label="lo" bipolar />
        <Knob value={hi} onChange={onHiChange} label="hi" bipolar />
        <Knob value={ofs} onChange={onOfsChange} label="ofs" bipolar />
      </div>

      {/* Jacks in a flex row below */}
      <div style={{ display: 'flex', flexDirection: 'row', gap: 6 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outputRef} label="out" />
      </div>
    </div>
  )
}
