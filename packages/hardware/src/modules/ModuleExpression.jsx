import { Input, Divider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE EXPRESSION MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/ExpressionModule.jsx` (`ExprPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` (1U) and
 * compiles and runs the two expressions. */

/**
 * ModuleExpression — The body of the Expression module. Two rows of an input jack and an expression field, then the
 * clock and reset inputs and the two outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {string}   expr1, expr2   with `onExpr1Change`, `onExpr2Change` (on commit)
 * @param {boolean}  aConn, bConn, clkConn, clkInConn   which inputs are patched (`clk*` is the reset jack, `clkIn*` the clock)
 * @param {{current:*}} aRef, bRef, clkRef, clkInRef, out1Ref, out2Ref   the jacks' signals
 */
export default function ModuleExpression({ jack, id, expr1, expr2, onExpr1Change, onExpr2Change, aConn, aRef, bConn, bRef, clkConn, clkRef, clkInConn, clkInRef, out1Ref, out2Ref }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', gap: 6, padding: '0 6px' }}>

      {/* Row 1: A | expr1 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={jack} type="in" port="a" moduleId={id} active={aConn} signalRef={aRef} label="a" labelPosition="left" />
        <Input size="xs" variant="outline" className="flex-1" value={expr1} onCommit={onExpr1Change} placeholder="wave(t)" />
      </div>

      <Divider />

      {/* Row 2: B | expr2 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={jack} type="in" port="b" moduleId={id} active={bConn} signalRef={bRef} label="b" labelPosition="left" />
        <Input size="xs" variant="outline" className="flex-1" value={expr2} onCommit={onExpr2Change} placeholder="sin(t*PI)*100" />
      </div>

      {/* Row 3: Clk / rst + outputs on the right */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port="clk" moduleId={id} active={clkInConn} signalRef={clkInRef} label="clk" labelPosition="left" />
        <LabeledJack jackComponent={jack} type="in" port="rst" moduleId={id} active={clkConn} signalRef={clkRef} label="rst" labelPosition="left" />
        <LabeledJack jackComponent={jack} type="out" port="out1" moduleId={id} signalRef={out1Ref} label="1" labelPosition="left" />
        <LabeledJack jackComponent={jack} type="out" port="out2" moduleId={id} signalRef={out2Ref} label="2" labelPosition="left" />
      </div>

    </div>
  )
}
