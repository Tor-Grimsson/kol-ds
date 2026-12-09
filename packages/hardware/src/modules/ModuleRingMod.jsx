import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE RINGMOD MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/RingModModule.jsx` (`RingModPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleRingMod — The body of the RingMod module. Ring modulator 6HP
 *
 * @param {*}        depth
 * @param {Function} onDepthChange
 * @param {string}   id
 * @param {boolean}  aConnected
 * @param {object}   aRef
 * @param {boolean}  bConnected
 * @param {object}   bRef
 * @param {boolean}  depthCvConn
 * @param {object}   depthCvRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleRingMod({ depth, onDepthChange, id, aConnected, aRef, bConnected, bRef, depthCvConn, depthCvRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '100%', gap: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="depthCV" moduleId={id} active={depthCvConn} signalRef={depthCvRef} size="sm" />
        <Knob value={depth} onChange={onDepthChange} label="depth" variant="row-right" />
      </div>
      <Divider />
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="a" moduleId={id} active={aConnected} signalRef={aRef} label="a" />
        <LabeledJack {...kit} type="in" port="b" moduleId={id} active={bConnected} signalRef={bRef} label="b" />
        <Divider variant="vertical" height="fill" className="py-1.5" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
