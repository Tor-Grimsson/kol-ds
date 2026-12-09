import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE MIXER MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/MixerModule.jsx` (`MixerPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleMixer — The body of the Mixer module. 4-channel signal mixer 8HP
 *
 * @param {*}        la
 * @param {*}        lb
 * @param {*}        lc
 * @param {*}        ld
 * @param {Function} onLaChange
 * @param {Function} onLbChange
 * @param {Function} onLcChange
 * @param {Function} onLdChange
 * @param {string}   id
 * @param {boolean}  aConnected
 * @param {object}   aRef
 * @param {boolean}  bConnected
 * @param {object}   bRef
 * @param {boolean}  cConnected
 * @param {object}   cRef
 * @param {boolean}  dConnected
 * @param {object}   dRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleMixer({ la, lb, lc, ld, onLaChange, onLbChange, onLcChange, onLdChange, id, aConnected, aRef, bConnected, bRef, cConnected, cRef, dConnected, dRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>

      {/* 4 rows: input jack + level knob */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack {...kit} type="in" port="a" moduleId={id} active={aConnected} signalRef={aRef} label="a" />
        <Knob value={la} onChange={onLaChange} label="a" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack {...kit} type="in" port="b" moduleId={id} active={bConnected} signalRef={bRef} label="b" />
        <Knob value={lb} onChange={onLbChange} label="b" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack {...kit} type="in" port="c" moduleId={id} active={cConnected} signalRef={cRef} label="c" />
        <Knob value={lc} onChange={onLcChange} label="c" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack {...kit} type="in" port="d" moduleId={id} active={dConnected} signalRef={dRef} label="d" />
        <Knob value={ld} onChange={onLdChange} label="d" />
      </div>

      {/* Output */}
      <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
    </div>
  )
}
