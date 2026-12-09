import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE LFO MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/LFOModule.jsx` (`LFOPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and runs the wave. */

/**
 * ModuleLFO — The body of the LFO module. The four wave shapes, the rate, depth and offset knobs, the clock input and
 * the output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   rate, depth, offset   with `onRateChange`, `onDepthChange`, `onOffsetChange`
 * @param {'sin'|'saw'|'tri'|'sqr'} shape, {Function} onShapeChange
 * @param {boolean}  syncConnected   the clock input is patched
 * @param {{current:*}} syncInRef, outRef   the jacks' signals
 */
export default function ModuleLFO({ jack, id, rate, depth, offset, shape, onRateChange, onDepthChange, onOffsetChange, onShapeChange, syncConnected, syncInRef, outRef }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={2} items={[
        { value: 'sin', icon: 'wave-sin' }, { value: 'saw', icon: 'wave-saw' },
        { value: 'tri', icon: 'wave-tri' }, { value: 'sqr', icon: 'wave-sqr' },
      ]} />
      <ModuleKnob value={rate} onChange={onRateChange} label="rate" />
      <ModuleKnob value={depth} onChange={onDepthChange} label="dep" />
      <ModuleKnob value={offset} onChange={onOffsetChange} label="ofs" bipolar />
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port="clk" moduleId={id} active={syncConnected} signalRef={syncInRef} label="clk" />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
