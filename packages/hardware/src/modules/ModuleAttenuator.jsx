import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'
import FlipToggle from '../switches/FlipToggle.jsx'

/* THE ATTENUATOR MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/AttenuatorModule.jsx` (`AttenPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleAttenuator — The body of the Attenuator module. 4-channel attenuverter with cascading outputs 26HP 1U. UNI/-/+ toggle per channel, normalled cascade between outputs.
 *
 * @param {*}        levels
 * @param {*}        modes
 * @param {Function} onLevelChange
 * @param {Function} onModeChange
 * @param {string}   id
 * @param {boolean}  inConns
 * @param {*}        inRefs
 * @param {*}        outRefs
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleAttenuator({ levels, modes, onLevelChange, onModeChange, id, inConns, inRefs, outRefs, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 16 }}>

      {['a', 'b', 'c', 'd'].map((ch, i) => (
        <div key={ch} style={{ display: 'contents' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative', height: 30, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'visible' }}>
              <FlipToggle value={!modes[i]} onChange={(v) => onModeChange(i, !v)} labelA="uni" labelB="-/+" />
            </div>
            <Knob value={levels[i]} onChange={(v) => onLevelChange(i, v)} label={ch} />
          </div>
          {i < 3 && <Divider variant="vertical" height="fill" />}
        </div>
      ))}

      <Divider variant="vertical" height="fill" />

      <div style={{ display: 'inline-grid', gridTemplateColumns: 'repeat(4, auto)', columnGap: 20, rowGap: 16 }}>
        {['a', 'b', 'c', 'd'].map(ch => (
          <div key={`in-${ch}`} style={{ position: 'relative' }}>
            <LabeledJack {...kit} type="in" port={ch} moduleId={id} active={inConns[ch]} signalRef={inRefs[ch]} label={ch} labelPosition="top" />
            <Icon name="caret-down" size={8} style={{ color: 'var(--kol-fg-24)', position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)' }} />
          </div>
        ))}
        {['a', 'b', 'c', 'd'].map((ch, i) => (
          <div key={`out-${ch}`} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <Jack type="out" port={ch} moduleId={id} signalRef={outRefs[ch]} />
            {i < 3 && <Icon name="caret-right" size={8} style={{ color: 'var(--kol-fg-24)', position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)' }} />}
          </div>
        ))}
      </div>

    </div>
  )
}
