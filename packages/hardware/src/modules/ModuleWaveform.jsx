import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE WAVEFORM MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/WaveformModule.jsx` (`WaveformPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the
 * engine, its state and the patch wiring (`jack`, its wired jack). */

/**
 * ModuleWaveform — The body of the Waveform module: the shape keys, frequency, amplitude and speed knobs each with a
 * CV jack, the clock and out jacks.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { in, frq, amp, spd, clk, out }
 * @param {Array<{value:string, icon:string}>} shapes  the shape keys
 * @param {string} id  the module's id, for the jacks
 * Also: the knobs' values and handlers, the inputs' patched flags and every jack's signal ref, as named below
 */
export default function ModuleWaveform({ jack: Jack, words = {}, shapes, freq, amp, speed, shape, onFreqChange, onAmpChange, onSpeedChange, onShapeChange, id, freqConn, freqInRef, ampConn, ampInRef, spdConn, spdInRef, clkConn, clkInRef, outRef }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingInline: 2 }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={2} items={shapes} />
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="freq" moduleId={id} active={freqConn} signalRef={freqInRef} label={words.in} size="sm" />
        <ModuleKnob value={freq} onChange={onFreqChange} label={words.frq} />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="amp" moduleId={id} active={ampConn} signalRef={ampInRef} label={words.in} size="sm" />
        <ModuleKnob value={amp} onChange={onAmpChange} label={words.amp} />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="spd" moduleId={id} active={spdConn} signalRef={spdInRef} label={words.in} size="sm" />
        <ModuleKnob value={speed} onChange={onSpeedChange} label={words.spd} />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkInRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
