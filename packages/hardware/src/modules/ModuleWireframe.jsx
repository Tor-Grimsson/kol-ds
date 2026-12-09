import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE GEN 3D MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/WireframeModule.jsx` (`WireframePanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleWireframe — The body of the Gen 3D module. The shape keys, seven CV knobs (rotation x, y and z, speed, scale, resolution, field of view), the animate, axis and reset toggles, the colour, clock and reset inputs and the out jack.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: rx, ry, rz, spd, scl, res, fov, ani, xyz, rst, clr, clk, out
 * @param {Array<{value:string, icon:string, label?:string}>} shapes  the shape keys
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleWireframe({ jack: Jack, words = {}, shapes, shape, rxVal, ryVal, rzVal, speed, scale, resolution, fov, animate, grid, onShapeChange, onRxChange, onRyChange, onRzChange, onSpeedChange, onScaleChange, onResolutionChange, onFovChange, onAnimateChange, onGridChange, onReset, id, rxConn, rxRef, ryConn, ryRef, rzConn, rzRef, spdConn, spdRef, sclConn, sclRef, resConn, resRef, fovConn, fovRef, clrConn, clrRef, clkConn, clkRef, clkInConn, clkInRef, outRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', height: '100%', gap: 4, paddingBlock: 2, paddingInline: 4 }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={4} items={shapes} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: 8, justifyContent: 'center', alignItems: 'flex-end' }}>
        <ModuleCvKnob jack={Jack} port="rx" moduleId={id} active={rxConn} signalRef={rxRef} value={rxVal} onChange={onRxChange} label={words.rx} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="ry" moduleId={id} active={ryConn} signalRef={ryRef} value={ryVal} onChange={onRyChange} label={words.ry} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="rz" moduleId={id} active={rzConn} signalRef={rzRef} value={rzVal} onChange={onRzChange} label={words.rz} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdRef} value={speed} onChange={onSpeedChange} label={words.spd} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="scl" moduleId={id} active={sclConn} signalRef={sclRef} value={scale} onChange={onScaleChange} label={words.scl} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="res" moduleId={id} active={resConn} signalRef={resRef} value={resolution} onChange={onResolutionChange} label={words.res} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="fov" moduleId={id} active={fovConn} signalRef={fovRef} value={fov} onChange={onFovChange} label={words.fov} direction="vertical" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        <Toggle value={animate} onChange={onAnimateChange} label={words.ani} size="sm" horizontal />
        <Toggle value={grid} onChange={onGridChange} label={words.xyz} size="sm" horizontal />
        <Toggle momentary onChange={onReset} label={words.rst} size="sm" horizontal />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clr" moduleId={id} active={clrConn} signalRef={clrRef} label={words.clr} />
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkInConn} signalRef={clkInRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="in" port="rst" moduleId={id} active={clkConn} signalRef={clkRef} label={words.rst} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
