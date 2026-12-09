import FlipToggle from '../switches/FlipToggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE MONITOR MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/MonitorModule.jsx` (`MonitorPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and draws the screen
 * through `canvasRef` (`data-monitor-canvas` marks it for the patch cover). */

/**
 * ModuleMonitor — The body of the Monitor module. The screen, then the A, B and pen inputs, overlay or split, and the
 * A and B pass-through outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {boolean}  overlay, {Function} onOverlayChange
 * @param {boolean}  aConnected, bConnected, penConnected   which inputs are patched
 * @param {{current:*}} inputARef, inputBRef, penRef, outARef, outBRef   the jacks' signals
 */
export default function ModuleMonitor({ jack, id, canvasRef, overlay, onOverlayChange, aConnected, inputARef, bConnected, inputBRef, penConnected, penRef, outARef, outBRef }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      gap: 4,
    }}>

      <canvas
        data-monitor-canvas
        ref={canvasRef}
        width={160}
        height={100}
        style={{
          flex: 1,
          width: '100%',
          borderRadius: 2,
          border: 'var(--kol-hw-line) solid var(--kol-fg-08)',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={jack} type="in" port="a" moduleId={id} active={aConnected} signalRef={inputARef} label="a" />
        <LabeledJack jackComponent={jack} type="in" port="b" moduleId={id} active={bConnected} signalRef={inputBRef} label="b" />
        <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} label="pen" />
        <FlipToggle value={overlay} onChange={onOverlayChange} labelA="ovr" labelB="spl" />
        <LabeledJack jackComponent={jack} type="out" port="a" moduleId={id} signalRef={outARef} label="a" />
        <LabeledJack jackComponent={jack} type="out" port="b" moduleId={id} signalRef={outBRef} label="b" />
      </div>
    </div>
  )
}
