import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE LINEGEN MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/LineGenModule.jsx` (`LineGenPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the
 * engine, its state and the patch wiring (`jack`, its wired jack). */

/**
 * ModuleLineGen — The body of the LineGen module: the shape keys, frequency, density and speed knobs each with a CV
 * jack, the out jack.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { in, frq, den, spd, out }
 * @param {Array<{value:string, icon:string, label?:string}>} shapes  the shape keys
 * @param {string} id  the module's id, for the jacks
 * Also: the knobs' values and handlers, the inputs' patched flags and every jack's signal ref, as named below
 */
export default function ModuleLineGen({ jack: Jack, words = {}, shapes, shape, freq, density, speed, onShapeChange, onFreqChange, onDensityChange, onSpeedChange, id, freqConn, freqInRef, densConn, densInRef, spdConn, spdInRef, outRef }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingInline: 2 }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={3} items={shapes} />
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="freq" moduleId={id} active={freqConn} signalRef={freqInRef} label={words.in} size="sm" />
        <ModuleKnob value={freq} onChange={onFreqChange} label={words.frq} />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="dens" moduleId={id} active={densConn} signalRef={densInRef} label={words.in} size="sm" />
        <ModuleKnob value={density} onChange={onDensityChange} label={words.den} />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={Jack} type="in" port="spd" moduleId={id} active={spdConn} signalRef={spdInRef} label={words.in} size="sm" />
        <ModuleKnob value={speed} onChange={onSpeedChange} label={words.spd} />
      </div>
      <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
    </div>
  )
}
