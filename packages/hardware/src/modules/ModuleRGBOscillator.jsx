import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE RGB OSCILLATOR MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/RGBOscillatorModule.jsx`
 * (`RGBOscillatorPanel`; kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the oscillators, their state and the patch wiring (`jack`, its wired jack). */

/**
 * ModuleRGBOscillator — The body of the RGB module: per channel the osc and scl toggles, an input jack, the rate knob
 * and an output jack; then the clock and colour jacks.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { osc, scl, in, out, r, g, b, clk, color }
 * @param {string} id  the module's id, for the jacks
 * Also: each channel's rate, osc and scl with their handlers; the inputs' patched flags and every jack's signal ref
 */
export default function ModuleRGBOscillator({ jack: Jack, words = {}, rRate, gRate, bRate, rOsc, gOsc, bOsc, rScl, gScl, bScl, onRRateChange, onGRateChange, onBRateChange, onROscChange, onGOscChange, onBOscChange, onRSclChange, onGSclChange, onBSclChange, id, rConn, rInRef, gConn, gInRef, bConn, bInRef, clkConn, clkRef, rOutRef, gOutRef, bOutRef, outRef }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', paddingInline: 2 }
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      <div style={rowStyle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
          <Toggle size="sm" value={rOsc} onChange={onROscChange} label={words.osc} />
          <Toggle size="sm" value={rScl} onChange={onRSclChange} label={words.scl} />
        </div>
        <LabeledJack jackComponent={Jack} type="in" port="r" moduleId={id} active={rConn} signalRef={rInRef} label={words.in} size="sm" />
        <ModuleKnob value={rRate} onChange={onRRateChange} label={words.r} />
        <LabeledJack jackComponent={Jack} type="out" port="r" moduleId={id} signalRef={rOutRef} label={words.out} size="sm" />
      </div>
      <div style={rowStyle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
          <Toggle size="sm" value={gOsc} onChange={onGOscChange} label={words.osc} />
          <Toggle size="sm" value={gScl} onChange={onGSclChange} label={words.scl} />
        </div>
        <LabeledJack jackComponent={Jack} type="in" port="g" moduleId={id} active={gConn} signalRef={gInRef} label={words.in} size="sm" />
        <ModuleKnob value={gRate} onChange={onGRateChange} label={words.g} />
        <LabeledJack jackComponent={Jack} type="out" port="g" moduleId={id} signalRef={gOutRef} label={words.out} size="sm" />
      </div>
      <div style={rowStyle}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
          <Toggle size="sm" value={bOsc} onChange={onBOscChange} label={words.osc} />
          <Toggle size="sm" value={bScl} onChange={onBSclChange} label={words.scl} />
        </div>
        <LabeledJack jackComponent={Jack} type="in" port="b" moduleId={id} active={bConn} signalRef={bInRef} label={words.in} size="sm" />
        <ModuleKnob value={bRate} onChange={onBRateChange} label={words.b} />
        <LabeledJack jackComponent={Jack} type="out" port="b" moduleId={id} signalRef={bOutRef} label={words.out} size="sm" />
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.color} />
      </div>
    </div>
  )
}
