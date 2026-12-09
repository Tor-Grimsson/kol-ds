import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvSlider } from './ModuleGeneratorsParts.jsx'

/* THE MOD MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/ModulatorGenModule.jsx` (`ModulatorGenPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleModulatorGen — The body of the Mod module. Shape: six CV sliders and two toggles; Breath: three CV sliders and freeze; then the stroke, clock and out jacks.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: Int, Frq, Sep, Scl, Cir, Res, IntAB, Quantize, Brt, Bam, Spd, Freeze, str, clk, out, Shape, Breath
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleModulatorGen({ jack: Jack, words = {}, intensity, frequency, separation, scale, circles, breathTime, breathAmp, speed, quantize, absolute, freeze, resolution, id, onIntensityChange, onFrequencyChange, onSeparationChange, onScaleChange, onCirclesChange, onResolutionChange, onBreathTimeChange, onBreathAmpChange, onSpeedChange, onQuantizeChange, onAbsoluteChange, onFreezeChange, intConn, intRef, frqConn, frqRef, sepConn, sepRef, sclConn, sclRef, cirConn, cirRef, resConn, resRef, brtConn, brtRef, bamConn, bamRef, spdConn, spdRef, strConn, strInRef, clkConn, clkRef, outRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 4, paddingBlock: 2 }}>

      {/* Group 1 — toggles + sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', paddingInline: 4 }}>
        <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase' }}>{words.Shape}</span>
        <ModuleCvSlider jack={Jack} port="int" moduleId={id} active={intConn} signalRef={intRef} value={intensity} onChange={onIntensityChange} label={words.Int} />
        <ModuleCvSlider jack={Jack} port="frq" moduleId={id} active={frqConn} signalRef={frqRef} value={frequency} onChange={onFrequencyChange} label={words.Frq} />
        <ModuleCvSlider jack={Jack} port="sep" moduleId={id} active={sepConn} signalRef={sepRef} value={separation} onChange={onSeparationChange} label={words.Sep} />
        <ModuleCvSlider jack={Jack} port="scl" moduleId={id} active={sclConn} signalRef={sclRef} value={scale} onChange={onScaleChange} label={words.Scl} />
        <ModuleCvSlider jack={Jack} port="cir" moduleId={id} active={cirConn} signalRef={cirRef} value={circles} onChange={onCirclesChange} label={words.Cir} />
        <ModuleCvSlider jack={Jack} port="res" moduleId={id} active={resConn} signalRef={resRef} value={resolution} onChange={onResolutionChange} label={words.Res} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Toggle value={absolute} onChange={onAbsoluteChange} label={words.IntAB} size="sm" horizontal />
          <Toggle value={quantize} onChange={onQuantizeChange} label={words.Quantize} size="sm" horizontal />
        </div>
      </div>

      <Divider className="px-3" />

      {/* Group 2 — breath (internal LFO) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', paddingInline: 4 }}>
        <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase' }}>{words.Breath}</span>
        <ModuleCvSlider jack={Jack} port="brt" moduleId={id} active={brtConn} signalRef={brtRef} value={breathTime} onChange={onBreathTimeChange} label={words.Brt} />
        <ModuleCvSlider jack={Jack} port="bam" moduleId={id} active={bamConn} signalRef={bamRef} value={breathAmp} onChange={onBreathAmpChange} label={words.Bam} />
        <ModuleCvSlider jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdRef} value={speed} onChange={onSpeedChange} label={words.Spd} />
        <Toggle value={freeze} onChange={onFreezeChange} label={words.Freeze} size="sm" horizontal />
      </div>

      <Divider className="px-3" />

      {/* Group 3 — output */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
        <LabeledJack jackComponent={Jack} type="in" port="str" moduleId={id} active={strConn} signalRef={strInRef} label={words.str} />
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
