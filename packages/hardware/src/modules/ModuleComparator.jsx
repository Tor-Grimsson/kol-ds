import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleRow } from '../frames/ModuleLayout.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE COMPARATOR MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/ComparatorModule.jsx` (`ComparatorPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` (1U) and
 * keeps the comparing. */

/**
 * ModuleComparator — The body of the Comparator module. The threshold knob with its CV jack, the input and the gate
 * output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   threshold, {Function} onThresholdChange
 * @param {boolean}  inConnected, thrCvConn   which inputs are patched
 * @param {{current:*}} inRef, thrCvRef, outputRef   the jacks' signals
 */
export default function ModuleComparator({ jack, id, threshold, onThresholdChange, inConnected, inRef, thrCvConn, thrCvRef, outputRef }) {
  const Jack = jack ?? JackSocket
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <ModuleRow>
          <Jack type="in" port="thrCV" moduleId={id} active={thrCvConn} signalRef={thrCvRef} size="sm" />
          <ModuleKnob value={threshold} onChange={onThresholdChange} label="thr" variant="row-right" />
        </ModuleRow>
        <div style={{ display: 'flex', gap: 8 }}>
          <LabeledJack jackComponent={jack} type="in" port="in" moduleId={id} active={inConnected} signalRef={inRef} label="in" />
          <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outputRef} label="out" />
        </div>
      </div>
    </div>
  )
}
