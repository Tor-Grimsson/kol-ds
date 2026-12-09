import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'
import Toggle from '../switches/Toggle.jsx'
import IconButton from '../switches/IconButton.jsx'

/* fxr's `parametric/IconSelect.jsx`: a grid of icon buttons, one per mode */
function IconSelect({ value, onChange, items, columns = 2, iconComponent }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 6 }}>
      {items.map(item => (
        <IconButton
          key={item.value}
          iconComponent={iconComponent}
          icon={item.icon}
          title={item.label || item.value}
          active={value === item.value}
          onClick={() => onChange(item.value)}
        />
      ))}
    </div>
  )
}

/* THE WAVESHAPER MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/WaveshaperModule.jsx` (`WaveshaperPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleWaveshaper — The body of the Waveshaper module. Signal curve shaper 6HP 3U. Shape selector, amount + symmetry knobs with CV.
 *
 * @param {*}        mode
 * @param {*}        amount
 * @param {*}        symmetry
 * @param {*}        smooth
 * @param {*}        smoothFold
 * @param {Function} onModeChange
 * @param {Function} onAmountChange
 * @param {Function} onSymmetryChange
 * @param {Function} onSmoothChange
 * @param {Function} onSmoothFoldChange
 * @param {string}   id
 * @param {boolean}  inConnected
 * @param {object}   inRef
 * @param {boolean}  amtCvConn
 * @param {object}   amtCvRef
 * @param {boolean}  symCvConn
 * @param {object}   symCvRef
 * @param {boolean}  smCvConn
 * @param {object}   smCvRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleWaveshaper({ mode, amount, symmetry, smooth, smoothFold, onModeChange, onAmountChange, onSymmetryChange, onSmoothChange, onSmoothFoldChange, id, inConnected, inRef, amtCvConn, amtCvRef, symCvConn, symCvRef, smCvConn, smCvRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>
      <IconSelect iconComponent={Icon} value={mode} onChange={onModeChange} columns={2} items={[
        { value: 'exp', icon: 'shaper-exp' }, { value: 'log', icon: 'shaper-log' },
        { value: 'scurve', icon: 'shaper-scurve', label: 's-curve' }, { value: 'clip', icon: 'shaper-clip' },
        { value: 'fold', icon: 'shaper-fold' }, { value: 'wrap', icon: 'shaper-wrap' },
        { value: 'step', icon: 'shaper-step' }, { value: 'sine', icon: 'shaper-sine' },
      ]} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="amtCV" moduleId={id} active={amtCvConn} signalRef={amtCvRef} size="sm" />
        <Knob value={amount} onChange={onAmountChange} label="amt" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="symCV" moduleId={id} active={symCvConn} signalRef={symCvRef} size="sm" />
        <Knob value={symmetry} onChange={onSymmetryChange} label="sym" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="smCV" moduleId={id} active={smCvConn} signalRef={smCvRef} size="sm" />
        <Knob value={smooth} onChange={onSmoothChange} label="smo" />
        <Toggle horizontal value={smoothFold} onChange={onSmoothFoldChange} label="hm" size="sm" />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
