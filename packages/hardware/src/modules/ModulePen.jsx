import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE PEN MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/PenModule.jsx` (`PenPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and builds the pen
 * signal. */

/**
 * ModulePen — The body of the Pen module. The three caps, the thickness, dash, gap and opacity knobs each with its CV
 * jack, lofi and fill, the colour input and the output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   thickness, dash, gap, opacity, lofi   with `onThicknessChange` and so on
 * @param {'round'|'square'|'butt'} cap, {Function} onCapChange
 * @param {boolean}  fill, {Function} onFillChange
 * @param {boolean}  thkConn, dshConn, gapConn, opConn, colorConn   which inputs are patched
 * @param {{current:*}} thkInRef, dshInRef, gapInRef, opInRef, colorInRef, outRef   the jacks' signals
 */
export default function ModulePen({ jack, id, thickness, dash, gap, opacity, cap, lofi, fill, onThicknessChange, onDashChange, onGapChange, onOpacityChange, onCapChange, onLofiChange, onFillChange, thkConn, thkInRef, dshConn, dshInRef, gapConn, gapInRef, opConn, opInRef, colorConn, colorInRef, outRef }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', padding: '0 2px' }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>

      <ModuleIconSelect value={cap} onChange={onCapChange} columns={3} items={[
        { value: 'round', icon: 'cap-round' }, { value: 'square', icon: 'cap-square' }, { value: 'butt', icon: 'cap-butt' },
      ]} />

      <div style={rowStyle}>
        <LabeledJack jackComponent={jack} type="in" port="tk" moduleId={id} active={thkConn} signalRef={thkInRef} label="in" size="sm" />
        <ModuleKnob value={thickness} onChange={onThicknessChange} label="thk" />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={jack} type="in" port="ds" moduleId={id} active={dshConn} signalRef={dshInRef} label="in" size="sm" />
        <ModuleKnob value={dash} onChange={onDashChange} label="dsh" />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={jack} type="in" port="gp" moduleId={id} active={gapConn} signalRef={gapInRef} label="in" size="sm" />
        <ModuleKnob value={gap} onChange={onGapChange} label="gap" />
      </div>
      <div style={rowStyle}>
        <LabeledJack jackComponent={jack} type="in" port="op" moduleId={id} active={opConn} signalRef={opInRef} label="in" size="sm" />
        <ModuleKnob value={opacity} onChange={onOpacityChange} label="op" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%' }}>
        <ModuleKnob value={lofi} onChange={onLofiChange} label="lofi" />
        <Toggle value={fill} onChange={onFillChange} label="FILL" size="sm" />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port="clr" moduleId={id} active={colorConn} signalRef={colorInRef} label="color" />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
