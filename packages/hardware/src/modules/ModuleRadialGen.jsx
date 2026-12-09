import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE RADIAL MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/RadialGenModule.jsx` (`RadialGenPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleRadialGen — The body of the Radial module. The shape keys, six CV knobs and the fill, grid and 1:1 toggles; the LFO wave keys, its two CV knobs and the sync and symmetry toggles; the stroke knob and the out jack.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: rad, amp, scl, rot, frq, res, fil, grd, _11, amt, syn, symX, symY, str, out
 * @param {Array<{value:string, icon:string, label?:string}>} shapes  the shape keys
 * @param {Array<{value:string, icon:string, label?:string}>} waves  the LFO wave keys
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleRadialGen({ jack: Jack, words = {}, shapes, waves, shape, radius, amplitude, frequency, resolution, scale, rotate, lfoAmount, lfoFrequency, lfoWaveType, lfoSync, strokeWidth, mirrorX, mirrorY, fill, grid, aspectLock, id, onShapeChange, onRadiusChange, onAmplitudeChange, onFrequencyChange, onResolutionChange, onScaleChange, onRotateChange, onLfoAmountChange, onLfoFrequencyChange, onLfoWaveTypeChange, onLfoSyncChange, onStrokeWidthChange, onMirrorXChange, onMirrorYChange, onFillChange, onGridChange, onAspectLockChange, radConn, radInRef, ampConn, ampInRef, frqConn, frqInRef, resConn, resInRef, sclConn, sclInRef, rotConn, rotInRef, lfoAmtConn, lfoAmtInRef, lfoFrqConn, lfoFrqInRef, strConn, strInRef, outRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 4, paddingBlock: 2 }}>

      {/* Group 1 — shapes + main knobs */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'flex-start' }}>
        <ModuleIconSelect value={shape} onChange={onShapeChange} columns={2} items={shapes} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <ModuleCvKnob jack={Jack} port="rad" moduleId={id} active={radConn} signalRef={radInRef} value={radius} onChange={onRadiusChange} label={words.rad} />
          <ModuleCvKnob jack={Jack} port="amp" moduleId={id} active={ampConn} signalRef={ampInRef} value={amplitude} onChange={onAmplitudeChange} label={words.amp} />
          <ModuleCvKnob jack={Jack} port="scl" moduleId={id} active={sclConn} signalRef={sclInRef} value={scale} onChange={onScaleChange} label={words.scl} />
          <ModuleCvKnob jack={Jack} port="rot" moduleId={id} active={rotConn} signalRef={rotInRef} value={rotate} onChange={onRotateChange} label={words.rot} />
          <ModuleCvKnob jack={Jack} port="frq" moduleId={id} active={frqConn} signalRef={frqInRef} value={frequency} onChange={onFrequencyChange} label={words.frq} />
          <ModuleCvKnob jack={Jack} port="res" moduleId={id} active={resConn} signalRef={resInRef} value={resolution} onChange={onResolutionChange} label={words.res} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
          <Toggle value={fill} onChange={onFillChange} label={words.fil} size="sm" horizontal />
          <Toggle value={grid} onChange={onGridChange} label={words.grd} size="sm" horizontal />
          <Toggle value={aspectLock} onChange={onAspectLockChange} label={words._11} size="sm" horizontal />
        </div>
      </div>

      <Divider className="px-3" />

      {/* Group 2 — wave icons left, LFO knobs right, toggles row last */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'flex-start' }}>
        <ModuleIconSelect value={lfoWaveType} onChange={onLfoWaveTypeChange} columns={2} items={waves} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <ModuleCvKnob jack={Jack} port="lfoAmt" moduleId={id} active={lfoAmtConn} signalRef={lfoAmtInRef} value={lfoAmount} onChange={onLfoAmountChange} label={words.amt} />
          <ModuleCvKnob jack={Jack} port="lfoFrq" moduleId={id} active={lfoFrqConn} signalRef={lfoFrqInRef} value={lfoFrequency} onChange={onLfoFrequencyChange} label={words.frq} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
          <Toggle value={lfoSync} onChange={onLfoSyncChange} label={words.syn} size="sm" horizontal />
          <Toggle value={mirrorX} onChange={onMirrorXChange} label={words.symX} size="sm" horizontal />
          <Toggle value={mirrorY} onChange={onMirrorYChange} label={words.symY} size="sm" horizontal />
        </div>
      </div>

      <Divider className="px-3" />

      {/* Group 3 — stroke + output */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
        <ModuleCvKnob jack={Jack} port="str" moduleId={id} active={strConn} signalRef={strInRef} value={strokeWidth} onChange={onStrokeWidthChange} label={words.str} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
