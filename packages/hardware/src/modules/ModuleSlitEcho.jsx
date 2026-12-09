import FlipToggle from '../switches/FlipToggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE SLIT-ECHO MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/SlitEchoModule.jsx` (`SlitEchoPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame`, keeps the
 * analog TV and draws the screen through `canvasRef`. */

/**
 * ModuleSlitEcho — The body of the Slit-Echo module. The screen, then two rows: trail, echo, space, fade, slit (with
 * its CV jack), bands and the axis; skew, wob, roll and split (each with its CV jack), spin, crt, vhs, and the tear,
 * input and pen jacks.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {number}   trail, echo, space, fade, slit, bands, skew, roll, split, wob, spin, crt, vhs   with `onTrail` and so on
 * @param {boolean}  axis, {Function} onAxis   horizontal or vertical
 * @param {boolean}  inConn, penConn, trigConn, sltConn, skwConn, rllConn, splConn, wobConn   which inputs are patched
 * @param {{current:*}} inRef, penRef, trigRef, sltRef, skwRef, rllRef, splRef, wobRef   their signals
 */
export default function ModuleSlitEcho({ jack, id, canvasRef, trail, echo, space, fade, slit, bands, axis, skew, roll, split, wob, spin, crt, vhs,
  onTrail, onEcho, onSpace, onFade, onSlit, onBands, onAxis, onSkew, onRoll, onSplit, onWob, onSpin, onCrt, onVhs,
  inConn, inRef, penConn, penRef, trigConn, trigRef, sltConn, sltRef, skwConn, skwRef, rllConn, rllRef, splConn, splRef, wobConn, wobRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 4 }}>
      <canvas
        ref={canvasRef}
        width={320}
        height={180}
        style={{ flex: 1, width: '100%', borderRadius: 2, border: 'var(--kol-hw-line) solid var(--kol-fg-08)' }}
      />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <ModuleKnob value={trail} onChange={onTrail} label="trail" />
        <ModuleKnob value={echo} onChange={onEcho} label="echo" />
        <ModuleKnob value={space} onChange={onSpace} label="space" />
        <ModuleKnob value={fade} onChange={onFade} label="fade" />
        <ModuleCvKnob jack={jack} port="slt" moduleId={id} active={sltConn} signalRef={sltRef} value={slit} onChange={onSlit} label="slit" />
        <ModuleKnob value={bands} onChange={onBands} label="bands" />
        <FlipToggle value={axis} onChange={onAxis} labelA="h" labelB="v" />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <ModuleCvKnob jack={jack} port="skw" moduleId={id} active={skwConn} signalRef={skwRef} value={skew} onChange={onSkew} label="skew" />
        <ModuleCvKnob jack={jack} port="wob" moduleId={id} active={wobConn} signalRef={wobRef} value={wob} onChange={onWob} label="wob" />
        <ModuleCvKnob jack={jack} port="rll" moduleId={id} active={rllConn} signalRef={rllRef} value={roll} onChange={onRoll} label="roll" />
        <ModuleCvKnob jack={jack} port="spl" moduleId={id} active={splConn} signalRef={splRef} value={split} onChange={onSplit} label="split" />
        <ModuleKnob value={spin} onChange={onSpin} label="spin" bipolar />
        <ModuleKnob value={crt} onChange={onCrt} label="crt" />
        <ModuleKnob value={vhs} onChange={onVhs} label="vhs" />
        <LabeledJack jackComponent={jack} type="in" port="trig" moduleId={id} active={trigConn} signalRef={trigRef} label="tear" />
        <LabeledJack jackComponent={jack} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConn} signalRef={penRef} label="pen" size="sm" />
      </div>
    </div>
  )
}
