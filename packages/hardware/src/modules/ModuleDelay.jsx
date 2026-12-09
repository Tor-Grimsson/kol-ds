import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE DELAY MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/DelayModule.jsx` (`DelayPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleDelay — The body of the Delay module. Time-based delay with dry/wet, copies, feedback 6HP — works with any signal type For points: copies layer past frames as trailing echoes For scalars: feedback creates decaying repeats  Ring buffer is time-keyed (each slot stores its write timestamp). Reads search backward for the most recent slot whose timestamp ≤ targetT. This makes behaviour FPS-independent — musical timing survives frame drops. Pattern mirrors Magneto.
 *
 * @param {*}        time
 * @param {*}        mix
 * @param {*}        copies
 * @param {*}        fb
 * @param {Function} onTimeChange
 * @param {Function} onMixChange
 * @param {Function} onCopiesChange
 * @param {Function} onFbChange
 * @param {string}   id
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {boolean}  timeConn
 * @param {object}   timeInRef
 * @param {boolean}  mixConn
 * @param {object}   mixInRef
 * @param {boolean}  copyConn
 * @param {object}   copyInRef
 * @param {boolean}  fbConn
 * @param {object}   fbInRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleDelay({ time, mix, copies, fb, onTimeChange, onMixChange, onCopiesChange, onFbChange, id, inConnected, inRef, timeConn, timeInRef, mixConn, mixInRef, copyConn, copyInRef, fbConn, fbInRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingBlock: 0, paddingInline: 2 }}>
        <LabeledJack {...kit} type="in" port="tCV" moduleId={id} active={timeConn} signalRef={timeInRef} label="cv" size="sm" />
        <Knob value={time} onChange={onTimeChange} label="time" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingBlock: 0, paddingInline: 2 }}>
        <LabeledJack {...kit} type="in" port="mCV" moduleId={id} active={mixConn} signalRef={mixInRef} label="cv" size="sm" />
        <Knob value={mix} onChange={onMixChange} label="mix" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingBlock: 0, paddingInline: 2 }}>
        <LabeledJack {...kit} type="in" port="cCV" moduleId={id} active={copyConn} signalRef={copyInRef} label="cv" size="sm" />
        <Knob value={copies} onChange={onCopiesChange} label="copy" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingBlock: 0, paddingInline: 2 }}>
        <LabeledJack {...kit} type="in" port="fCV" moduleId={id} active={fbConn} signalRef={fbInRef} label="cv" size="sm" />
        <Knob value={fb} onChange={onFbChange} label="fb" />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
