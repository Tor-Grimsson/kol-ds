import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'
import Toggle from '../switches/Toggle.jsx'
import { ModuleRow, ModuleJacks } from '../frames/ModuleLayout.jsx'

/* THE REVERB MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/ReverbModule.jsx` (`ReverbPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleReverb — The body of the Reverb module. Multi-tap delay reverb 6HP
 *
 * @param {*}        size
 * @param {*}        decay
 * @param {*}        mix
 * @param {*}        freeze
 * @param {*}        srcOff
 * @param {Function} onSizeChange
 * @param {Function} onDecayChange
 * @param {Function} onMixChange
 * @param {Function} onFreezeChange
 * @param {Function} onSrcOffChange
 * @param {string}   id
 * @param {boolean}  sizeCvConn
 * @param {object}   sizeCvRef
 * @param {boolean}  decayCvConn
 * @param {object}   decayCvRef
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleReverb({ size, decay, mix, freeze, srcOff, onSizeChange, onDecayChange, onMixChange, onFreezeChange, onSrcOffChange, id, sizeCvConn, sizeCvRef, decayCvConn, decayCvRef, inConnected, inRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', gap: 12 }}>
        {/* Left: CV + knobs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
          <ModuleRow>
            <Knob value={mix} onChange={onMixChange} label="mix" variant="row-right" />
          </ModuleRow>
          <ModuleRow>
            <Jack type="in" port="sizeCV" moduleId={id} active={sizeCvConn} signalRef={sizeCvRef} size="sm" />
            <Knob value={size} onChange={onSizeChange} label="size" variant="row-right" />
          </ModuleRow>
          <ModuleRow>
            <Jack type="in" port="decayCV" moduleId={id} active={decayCvConn} signalRef={decayCvRef} size="sm" />
            <Knob value={decay} onChange={onDecayChange} label="decay" variant="row-right" />
          </ModuleRow>
        </div>
        {/* Right: toggles + jacks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Toggle horizontal value={freeze} onChange={onFreezeChange} label="frz" size="sm" />
            <Toggle horizontal value={srcOff} onChange={onSrcOffChange} label="src" size="sm" />
          </div>
          <Divider className="pt-1" />
          <ModuleJacks>
            <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
            <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
          </ModuleJacks>
        </div>
      </div>
    </div>
  )
}
