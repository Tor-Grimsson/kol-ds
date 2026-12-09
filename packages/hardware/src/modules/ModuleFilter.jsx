import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'
import IconButton from '../switches/IconButton.jsx'

const FILTER_ITEMS = [
  { value: 'lp', icon: 'filter-lp', label: 'low-pass' },
  { value: 'hp', icon: 'filter-hp', label: 'high-pass' },
  { value: 'bp', icon: 'filter-bp', label: 'band-pass' },
  { value: 'notch', icon: 'filter-notch' },
]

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

/* THE FILTER MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/FilterModule.jsx` (`FilterPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleFilter — The body of the Filter module. Video signal filter (LP/HP/BP/Notch) 6HP 3U. Cutoff + resonance with CV, type selector.
 *
 * @param {*}        mode
 * @param {*}        cutoff
 * @param {*}        resonance
 * @param {Function} onModeChange
 * @param {Function} onCutoffChange
 * @param {Function} onResonanceChange
 * @param {string}   id
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {boolean}  cutCvConn
 * @param {object}   cutCvRef
 * @param {boolean}  resCvConn
 * @param {object}   resCvRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleFilter({ mode, cutoff, resonance, onModeChange, onCutoffChange, onResonanceChange, id, inConn, inRef, cutCvConn, cutCvRef, resCvConn, resCvRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>
      <IconSelect iconComponent={Icon} value={mode} onChange={onModeChange} columns={2} items={FILTER_ITEMS} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="cutCV" moduleId={id} active={cutCvConn} signalRef={cutCvRef} size="sm" />
        <Knob value={cutoff} onChange={onCutoffChange} label="cut" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
        <Jack type="in" port="resCV" moduleId={id} active={resCvConn} signalRef={resCvRef} size="sm" />
        <Knob value={resonance} onChange={onResonanceChange} label="res" />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
