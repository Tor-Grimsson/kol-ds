import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import IconButton from '../switches/IconButton.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelLabel from '../panel/PanelLabel.jsx'
import { ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE GEN LOFI MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/GenLofiModule.jsx` (`GeneratorPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleGenLofi — The body of the Gen Lofi module. The mode tabs, the active tab's sub-type keys, its CV knobs (and the rate knob while animating), the hue knob and animate toggle, the clock and reset inputs and the three outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: rate, hue, ani, clk, rst, grad, ptrn, wave
 * @param {Array<{value:string, icon:string, text:string}>} modes  the mode tabs
 * @param {object} subItems  each mode's sub-type keys, by mode
 * @param {object} paramDefs  each mode's knobs `{ key, label }`, by mode
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleGenLofi({ jack: Jack, words = {}, modes, subItems, paramDefs, tab, gradSub, patternSub, waveSub, p1, p2, p3, p4, hue, animate, speed, id, onTabChange, onGradSubChange, onPatternSubChange, onWaveSubChange, onP1Change, onP2Change, onP3Change, onP4Change, onHueChange, onAnimateChange, onSpeedChange, p1Conn, p1Ref, p2Conn, p2Ref, p3Conn, p3Ref, p4Conn, p4Ref, hueConn, hueCvRef, spdConn, spdCvRef, clkConn, clkCvRef, clkInConn, clkInRef, gradOutRef, patternOutRef, waveOutRef }) {
  const subs = subItems[tab] || []
  const activeSub = tab === 'gradient' ? gradSub : tab === 'pattern' ? patternSub : waveSub
  const onSubChange = tab === 'gradient' ? onGradSubChange : tab === 'pattern' ? onPatternSubChange : onWaveSubChange
  const params = paramDefs[tab] || []
  const changes = [onP1Change, onP2Change, onP3Change, onP4Change]
  const values = [p1, p2, p3, p4]
  const conns = [p1Conn, p2Conn, p3Conn, p4Conn]
  const refs = [p1Ref, p2Ref, p3Ref, p4Ref]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 4, paddingBlock: 2, paddingInline: 4 }}>

      {/* Mode tabs — all always run, tab selects sub-type view */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
        {modes.map(item => (
          <PanelLabel key={item.value} label={item.text}>
            <IconButton icon={item.icon} title={item.value} active={tab === item.value} onClick={() => onTabChange(item.value)} />
          </PanelLabel>
        ))}
      </div>

      <Divider className="px-1" />

      {/* Sub-type selector for active tab */}
      {subs.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {subs.map(item => (
            <PanelLabel key={item.value} label={item.text}>
              <IconButton icon={item.icon} title={item.value} active={activeSub === item.value} onClick={() => onSubChange(item.value)} />
            </PanelLabel>
          ))}
        </div>
      )}

      <Divider className="px-1" />

      {/* Parameters — shared knobs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        {params.map((param, i) => (
          <ModuleCvKnob
            jack={Jack}
            key={param.key}
            port={`p${i + 1}`}
            moduleId={id}
            active={conns[i]}
            signalRef={refs[i]}
            value={values[i]}
            onChange={changes[i]}
            label={param.label}
            direction="vertical"
          />
        ))}
        {animate && <ModuleCvKnob jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdCvRef} value={speed} onChange={onSpeedChange} label={words.rate} direction="vertical" />}
      </div>

      {/* Hue + toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
        <ModuleCvKnob jack={Jack} port="hue" moduleId={id} active={hueConn} signalRef={hueCvRef} value={hue} onChange={onHueChange} label={words.hue} />
        <Toggle value={animate} onChange={onAnimateChange} label={words.ani} size="sm" horizontal />
      </div>

      <Divider className="px-1" />

      {/* I/O — 1 input, 3 outputs */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkInConn} signalRef={clkInRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="in" port="rst" moduleId={id} active={clkConn} signalRef={clkCvRef} label={words.rst} />
        <LabeledJack jackComponent={Jack} type="out" port="grad" moduleId={id} signalRef={gradOutRef} label={words.grad} />
        <LabeledJack jackComponent={Jack} type="out" port="ptrn" moduleId={id} signalRef={patternOutRef} label={words.ptrn} />
        <LabeledJack jackComponent={Jack} type="out" port="wave" moduleId={id} signalRef={waveOutRef} label={words.wave} />
      </div>
    </div>
  )
}
