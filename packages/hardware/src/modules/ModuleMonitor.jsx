import { Divider, Output } from '@kolkrabbi/kol-component'
import FlipToggle from '../switches/FlipToggle.jsx'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

function Scope({ jack, id, canvasRef, overlay, onOverlayChange, bipolar, onBipolarChange, aConnected, inputARef, bConnected, inputBRef, penConnected, penRef, outARef, outBRef }) {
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
      <Output
        canvasRef={canvasRef}
        width={200}
        height={80}
        aspect={null}
        ground="none"
        radius={0}
        style={{ flex: 1, minWidth: 0, height: '100%', overflow: 'hidden', borderRadius: 2, border: 'var(--kol-hw-line) solid var(--kol-fg-08)' }}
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

/**
 * ModuleMonitor: The body of the Monitor module. The screen, then the A, B and pen inputs, overlay or split, and the
 * A and B pass-through outputs.
 *
 * @param {'scope'} variant  the Scope module's body: the inputs over their outputs at the left, the screen, the switches at the right
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {boolean}  overlay, {Function} onOverlayChange
 * @param {boolean}  bipolar, {Function} onBipolarChange   `scope` only
 * @param {boolean}  aConnected, bConnected, penConnected   which inputs are patched
 * @param {{current:*}} inputARef, inputBRef, penRef, outARef, outBRef   the jacks' signals
 */
export default function ModuleMonitor({ variant, ...props }) {
  return variant === 'scope' ? <Scope {...props} /> : <Monitor {...props} />
}

function Monitor({ jack, id, canvasRef, overlay, onOverlayChange, aConnected, inputARef, bConnected, inputBRef, penConnected, penRef, outARef, outBRef }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      gap: 4,
    }}>

      <Output
        canvasRef={canvasRef}
        canvasAttrs={{ 'data-monitor-canvas': '' }}
        width={160}
        height={100}
        aspect={null}
        ground="none"
        radius={0}
        style={{
          flex: 1,
          width: '100%',
          overflow: 'hidden',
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
