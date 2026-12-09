import { Divider } from '@kolkrabbi/kol-component'
import FlipToggle from '../switches/FlipToggle.jsx'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE SCOPE MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/ScopeModule.jsx` (`ScopePanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` (1U) and draws the
 * trace through `canvasRef`. */

/**
 * ModuleScope — The body of the Scope module. The A and B inputs over their pass-through outputs, the screen, then the
 * pen input, split or overlay, and unipolar or bipolar.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {boolean}  overlay, {Function} onOverlayChange
 * @param {boolean}  bipolar, {Function} onBipolarChange
 * @param {boolean}  aConnected, bConnected, penConnected   which inputs are patched
 * @param {{current:*}} inputARef, inputBRef, penRef, outARef, outBRef   the jacks' signals
 */
export default function ModuleScope({ jack, id, canvasRef, overlay, onOverlayChange, bipolar, onBipolarChange, aConnected, inputARef, bConnected, inputBRef, penConnected, penRef, outARef, outBRef }) {
  const Jack = jack ?? JackSocket
  return (
    <div style={{ display: 'flex', height: '100%', gap: 6, alignItems: 'center' }}>
      <div className="px-1" style={{ display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
        <LabeledJack jackComponent={jack} type="in" port="a" moduleId={id} active={aConnected} signalRef={inputARef} label="a" labelPosition="left" />
        <LabeledJack jackComponent={jack} type="in" port="b" moduleId={id} active={bConnected} signalRef={inputBRef} label="b" labelPosition="left" />
        <Divider className="pb-1" />
        <LabeledJack jackComponent={jack} type="out" port="a" moduleId={id} signalRef={outARef} label="a" labelPosition="left" />
        <LabeledJack jackComponent={jack} type="out" port="b" moduleId={id} signalRef={outBRef} label="b" labelPosition="left" />
      </div>
      <canvas
        ref={canvasRef}
        width={200}
        height={80}
        style={{ flex: 1, minWidth: 0, height: '100%', borderRadius: 2, border: 'var(--kol-hw-line) solid var(--kol-fg-08)' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        <Jack type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} />
        <div style={{ display: 'flex', flexDirection: 'row', gap: 8 }}>
          <FlipToggle value={overlay} onChange={onOverlayChange} labelA="spl" labelB="ovr" />
          <FlipToggle value={!bipolar} onChange={(v) => onBipolarChange(!v)} labelA="uni" labelB="-/+" />
        </div>
      </div>
    </div>
  )
}
