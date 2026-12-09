import JackSocket from '../indicators/JackSocket.jsx'
import { ModuleControls } from '../frames/ModuleLayout.jsx'

/* THE MULT MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/MultModule.jsx` (`MultPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleMult — The body of the Mult module. Dual 1:4 passive signal splitter 8HP 1U. Two rows: in→4 out. Second input normalled from first.
 *
 * @param {string}   id
 * @param {boolean}  in1Connected
 * @param {boolean}  in2Connected
 * @param {object}   in1Ref
 * @param {object}   in2Ref
 * @param {object}   out1aRef
 * @param {object}   out1bRef
 * @param {object}   out1cRef
 * @param {object}   out1dRef
 * @param {object}   out2aRef
 * @param {object}   out2bRef
 * @param {object}   out2cRef
 * @param {object}   out2dRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 */
export default function ModuleMult({ id, in1Connected, in2Connected, in1Ref, in2Ref, out1aRef, out1bRef, out1cRef, out1dRef, out2aRef, out2bRef, out2cRef, out2dRef, jackComponent: Jack = JackSocket }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }

  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', height: '100%',
    }}>
      <ModuleControls>
        <Jack type="in" port="in1" moduleId={id} active={in1Connected} signalRef={in1Ref} />
        <div style={rowStyle}>
          <Jack type="out" port="1a" moduleId={id} signalRef={out1aRef} />
          <Jack type="out" port="1b" moduleId={id} signalRef={out1bRef} />
          <Jack type="out" port="1c" moduleId={id} signalRef={out1cRef} />
          <Jack type="out" port="1d" moduleId={id} signalRef={out1dRef} />
        </div>
        <Jack type="in" port="in2" moduleId={id} active={in2Connected} signalRef={in2Ref} />
        <div style={rowStyle}>
          <Jack type="out" port="2a" moduleId={id} signalRef={out2aRef} />
          <Jack type="out" port="2b" moduleId={id} signalRef={out2bRef} />
          <Jack type="out" port="2c" moduleId={id} signalRef={out2cRef} />
          <Jack type="out" port="2d" moduleId={id} signalRef={out2dRef} />
        </div>
      </ModuleControls>
    </div>
  )
}
