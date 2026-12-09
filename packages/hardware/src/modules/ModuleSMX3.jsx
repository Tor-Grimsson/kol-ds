import { Divider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE SMX-3 MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/SMX3Module.jsx` (`SMX3Panel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the matrix,
 * its state and the patch wiring (`jack`, its wired jack). */

/**
 * ModuleSMX3 — The body of the SMX-3 module: three inputs, the 3x3 knob matrix, the r, g, b and colour outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { a, b, c, ra, rb, rc, ga, gb, gc, ba, bb, bc, r, g, bOut, clr }
 * @param {string} id  the module's id, for the jacks
 * Also: k11 to k33 and onK11 to onK33 the matrix; the inputs' patched flags and every jack's signal ref
 */
export default function ModuleSMX3({ jack: Jack, words = {}, k11, k12, k13, k21, k22, k23, k31, k32, k33, onK11, onK12, onK13, onK21, onK22, onK23, onK31, onK32, onK33, id, aConnected, aRef, bConnected, bRef, cConnected, cRef, rOutRef, gOutRef, bOutRef, colorOutRef }) {
  const knobStyle = { display: 'flex', justifyContent: 'center', gap: 2 }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      {/* Inputs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="a" moduleId={id} active={aConnected} signalRef={aRef} label={words.a} />
        <LabeledJack jackComponent={Jack} type="in" port="b" moduleId={id} active={bConnected} signalRef={bRef} label={words.b} />
        <LabeledJack jackComponent={Jack} type="in" port="c" moduleId={id} active={cConnected} signalRef={cRef} label={words.c} />
      </div>

      {/* 3x3 knob matrix */}
      <div style={knobStyle}>
        <ModuleKnob value={k11} onChange={onK11} label={words.ra} />
        <ModuleKnob value={k12} onChange={onK12} label={words.rb} />
        <ModuleKnob value={k13} onChange={onK13} label={words.rc} />
      </div>
      <div style={knobStyle}>
        <ModuleKnob value={k21} onChange={onK21} label={words.ga} />
        <ModuleKnob value={k22} onChange={onK22} label={words.gb} />
        <ModuleKnob value={k23} onChange={onK23} label={words.gc} />
      </div>
      <div style={knobStyle}>
        <ModuleKnob value={k31} onChange={onK31} label={words.ba} />
        <ModuleKnob value={k32} onChange={onK32} label={words.bb} />
        <ModuleKnob value={k33} onChange={onK33} label={words.bc} />
      </div>

      {/* Outputs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack jackComponent={Jack} type="out" port="r" moduleId={id} signalRef={rOutRef} label={words.r} />
        <LabeledJack jackComponent={Jack} type="out" port="g" moduleId={id} signalRef={gOutRef} label={words.g} />
        <LabeledJack jackComponent={Jack} type="out" port="b" moduleId={id} signalRef={bOutRef} label={words.bOut} />
        <Divider variant="vertical" height="fill" className="py-1.5" />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={colorOutRef} label={words.clr} />
      </div>
    </div>
  )
}
