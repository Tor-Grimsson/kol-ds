import { Divider } from '@kolkrabbi/kol-component'
import FlipToggle from '../switches/FlipToggle.jsx'
import LED from '../indicators/LED.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleNoise — The Noise module's body. The body of the Noise module: the pulse rate knob; clock or random with its LED, the clock in and the
 * pink, pulse and white outs; sample or track with its LED, trigger and input, the hold out; the slew in and out and
 * the slew time knob.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { pulseRate, clk, rnd, pink, pls, wht, trig, in, smp, trk, hold, slew, slewTime }
 * @param {string} id  the module's id, for the jacks
 * @param {boolean} clockPulse  and randomActive, the two LEDs
 * Also: the knobs' and flips' values and handlers, the inputs' patched flags and every jack's signal ref
 */
export default function ModuleNoise({
  jack: Jack, words = {},
  rate, slewTime, randomMode, trackMode,
  onRateChange, onSlewTimeChange, onRandomModeChange, onTrackModeChange,
  id, clockPulse, randomActive,
  clkInConn, clkInRef, trigInConn, trigInRef, shInConn, shInRef, slewInConn, slewInRef,
  pinkRef, whiteRef, pulseRef, holdRef, slewRef,
}) {
  return (
    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 16 }}>

      <ModuleKnob value={rate} onChange={onRateChange} label={words.pulseRate} />

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative', height: 30, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'visible' }}>
            <FlipToggle value={randomMode} onChange={onRandomModeChange} labelA={words.clk} labelB={words.rnd} />
            <div style={{ position: 'absolute', left: -10, bottom: 12, transform: 'translateY(-50%)' }}>
              <LED active={clockPulse} color="yellow" />
            </div>
          </div>
          <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkInConn} signalRef={clkInRef} label={words.clk} />
          <LabeledJack jackComponent={Jack} type="out" port="pink" moduleId={id} signalRef={pinkRef} label={words.pink} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <LabeledJack jackComponent={Jack} type="out" port="pulse" moduleId={id} signalRef={pulseRef} label={words.pls} />
          <LabeledJack jackComponent={Jack} type="out" port="white" moduleId={id} signalRef={whiteRef} label={words.wht} />
        </div>
      </div>

      <Divider variant="vertical" height="fill" />

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <LabeledJack jackComponent={Jack} type="in" port="trigIn" moduleId={id} active={trigInConn} signalRef={trigInRef} label={words.trig} />
          <LabeledJack jackComponent={Jack} type="in" port="shIn" moduleId={id} active={shInConn} signalRef={shInRef} label={words.in} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative', height: 30, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'visible' }}>
            <FlipToggle value={trackMode} onChange={onTrackModeChange} labelA={words.smp} labelB={words.trk} />
            <div style={{ position: 'absolute', right: -10, bottom: 12, transform: 'translateY(-50%)' }}>
              <LED active={randomActive} color="white" />
            </div>
          </div>
          <LabeledJack jackComponent={Jack} type="out" port="hold" moduleId={id} signalRef={holdRef} label={words.hold} />
        </div>
      </div>

      <Divider variant="vertical" height="fill" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        <LabeledJack jackComponent={Jack} type="in" port="slewIn" moduleId={id} active={slewInConn} signalRef={slewInRef} label={words.in} />
        <LabeledJack jackComponent={Jack} type="out" port="slew" moduleId={id} signalRef={slewRef} label={words.slew} />
      </div>

      <ModuleKnob value={slewTime} onChange={onSlewTimeChange} label={words.slewTime} />

    </div>
  )
}
