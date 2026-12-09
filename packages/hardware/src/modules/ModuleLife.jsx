import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE LIFE MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/LifeModule.jsx` (`LifePanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring.
 * The canvas is drawn here and handed to the engine through `canvasRef`; the rule name is a readout, the read role (fxr set its size and monospace by hand). */

/**
 * ModuleLife — The body of the Life module. The canvas the consumer's engine draws the grid into (a click seeds it), the rule's name, five CV knobs, the wrap, seed and show toggles, the clock, reset and colour inputs and the out jack.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: zoom, dns, res, spd, rule, wrap, seda, sedb, show, clk, rst, clr, out
 * @param {object} canvasRef  the engine's canvas
 * @param {string} ruleName  the rule's name, as it reads
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleLife({ jack: Jack, words = {}, canvasRef, wrap, show, density, size, speed, ruleVal, ruleName, zoom, id, onWrapChange, onShowChange, onDensityChange, onSizeChange, onSpeedChange, onRuleChange, onZoomChange, onSeedA, onSeedB, zoomConn, zoomRef, dnsConn, dnsRef, resConn, resRef, spdConn, spdRef, ruleConn, ruleRef, clkConn, clkRef, rstConn, rstRef, clrConn, clrRef, outRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 4, paddingBlock: 2, paddingInline: 4 }}>

      {/* Canvas preview */}
      <canvas
        ref={canvasRef}
        width={160}
        height={100}
        onClick={onSeedA}
        style={{
          flex: 1,
          width: '100%',
          borderRadius: 2,
          border: 'var(--kol-hw-line) solid var(--kol-fg-08)',
          cursor: 'pointer',
        }}
      />

      {/* Rule label */}
      <div className="kol-hw-read" style={{ textAlign: 'center', opacity: 0.5, lineHeight: 1 }}>
        {ruleName}
      </div>

      {/* Knobs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        <ModuleCvKnob jack={Jack} port="zoom" moduleId={id} active={zoomConn} signalRef={zoomRef} value={zoom} onChange={onZoomChange} label={words.zoom} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="dns" moduleId={id} active={dnsConn} signalRef={dnsRef} value={density} onChange={onDensityChange} label={words.dns} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="res" moduleId={id} active={resConn} signalRef={resRef} value={size} onChange={onSizeChange} label={words.res} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdRef} value={speed} onChange={onSpeedChange} label={words.spd} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="rule" moduleId={id} active={ruleConn} signalRef={ruleRef} value={ruleVal} onChange={onRuleChange} label={words.rule} direction="vertical" />
      </div>

      {/* Toggles */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        <Toggle value={wrap} onChange={onWrapChange} label={words.wrap} size="sm" horizontal />
        <Toggle momentary onChange={onSeedA} label={words.seda} size="sm" horizontal />
        <Toggle momentary onChange={onSeedB} label={words.sedb} size="sm" horizontal />
        <Toggle value={show} onChange={onShowChange} label={words.show} size="sm" horizontal />
      </div>

      {/* I/O */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="in" port="rst" moduleId={id} active={rstConn} signalRef={rstRef} label={words.rst} />
        <LabeledJack jackComponent={Jack} type="in" port="clr" moduleId={id} active={clrConn} signalRef={clrRef} label={words.clr} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
