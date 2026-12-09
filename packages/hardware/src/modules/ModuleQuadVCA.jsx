import { useRef, useEffect } from 'react'
import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import LED from '../indicators/LED.jsx'
import PanelKnob from '../value/Knob.jsx'
import FlipToggle from '../switches/FlipToggle.jsx'

const CHS = [1, 2, 3, 4]

// Extract a single 0-1 intensity value from any signal for the LED indicator.
function signalIntensity(sig) {
  if (!sig) return 0
  if (sig.type === 'scalar') return Math.min(1, Math.abs(sig.value) / 100)
  if (sig.type === 'points') return sig.opacity ?? 1
  if (sig.type === 'color') {
    const { r, g, b } = sig.value
    return Math.max(r, g, b)
  }
  if (sig.type === 'pen') return (sig.value?.opacity ?? 100) / 100
  return 0
}

// Shared rAF loop for channel LEDs — throttled to ~15fps, dirty-checked
const ledCallbacks = new Set()
let ledRafId = null
let ledFrame = 0
function ledTick() {
  ledFrame++
  if (ledFrame % 4 === 0) {
    for (const cb of ledCallbacks) cb()
  }
  ledRafId = requestAnimationFrame(ledTick)
}
function startLedLoop() {
  if (ledRafId == null) ledRafId = requestAnimationFrame(ledTick)
}
function stopLedLoop() {
  if (ledRafId != null) { cancelAnimationFrame(ledRafId); ledRafId = null }
}

// LED bound to a signal ref — brightness tracks signal intensity.
// The palette green, the same one LED's 'green' resolves to.
function SignalLED({ signalRef }) {
  const divRef = useRef(null)
  useEffect(() => {
    let prev = -1
    const cb = () => {
      const n = signalIntensity(signalRef.current)
      if (Math.abs(n - prev) < 0.02) return
      prev = n
      const el = divRef.current
      if (!el) return
      const lit = `color-mix(in srgb, var(--kol-ctl-led-green) ${Math.round(n * 100)}%, transparent)`
      el.style.backgroundColor = n > 0.02 ? lit : 'var(--kol-fg-16)'
      el.style.boxShadow = n > 0.02 ? `0 0 calc(var(--kol-hw-px) * 4) ${lit}` : 'none'
    }
    ledCallbacks.add(cb)
    startLedLoop()
    return () => {
      ledCallbacks.delete(cb)
      if (ledCallbacks.size === 0) stopLedLoop()
    }
  }, [signalRef])
  return <div ref={divRef} style={{
    width: 6, height: 6, borderRadius: '50%',
    backgroundColor: 'var(--kol-fg-16)',
    transition: 'background-color 0.05s, box-shadow 0.05s',
    flexShrink: 0,
  }} />
}

function DashedSpacer() {
  return (
    <div style={{
      flex: 1, height: 1,
      background: 'repeating-linear-gradient(to right, var(--kol-fg-16) 0 calc(var(--kol-hw-px) * 2), transparent calc(var(--kol-hw-px) * 2) calc(var(--kol-hw-px) * 5))',
    }} />
  )
}

function Channel({ ch, level, atten, curve, boost,
  onLevelChange, onAttenChange, onCurveChange, onBoostChange,
  id, cvConn, cvRef, outRef, jackComponent, iconComponent: Icon, knobComponent: Knob,
}) {
  const kit = { jackComponent, iconComponent: Icon }
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6, paddingBlock: 8, paddingInline: 6,
      borderBottom: ch < 4 ? 'var(--kol-hw-line) solid var(--kol-fg-08)' : 'none',
    }}>
      {/* Left cluster: CV jack (sm), CV LED and CV atten knob.
          LED reflects the CV arriving at this channel's CV jack — not the output. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <LabeledJack {...kit} type="in" port={`cv${ch}`} moduleId={id} active={cvConn} signalRef={cvRef} size="sm" />
        <SignalLED signalRef={cvRef} />
        <Knob value={atten} onChange={onAttenChange} bipolar size="sm" />
      </div>

      <DashedSpacer />

      {/* Middle column: BOOST (LED + flip toggle row) above response row */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <LED active={boost} color="red" size="sm" />
          <FlipToggle value={boost} onChange={onBoostChange} variant="horizontal" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="curve-log" size={8} style={{ color: 'var(--kol-ctl-led-red)' }} />
          <Knob value={curve} onChange={onCurveChange} size="sm" />
          <Icon name="curve-exp" size={8} style={{ color: 'var(--kol-ctl-led-red)' }} />
        </div>
      </div>

      <DashedSpacer />

      {/* Right: LEVEL big knob with channel label below */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Knob value={level} onChange={onLevelChange} size="lg" />
        <span className="kol-hw-label text-fg-32" style={{
          textTransform: 'uppercase', lineHeight: 1,
        }}>{`channel ${ch}`}</span>
      </div>
    </div>
  )
}

/* THE QUADVCA MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/QuadVCAModule.jsx` (`QuadVCAPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleQuadVCA — The body of the QuadVCA module. 4-channel polymorphic voltage-controlled amplifier 14HP 3U. Modelled on Intellijel Quad VCA — per-channel CV attenuverter, response curve knob, boost switch, level knob. Handles scalar + points + color + pen signals: gain scales the value / opacity / alpha as appropriate. Output normalling: unpatched OUT N sums into OUT N+1 (patch only OUT 4 for a 4-channel mix). CV chain: CV1 normalises to CV2/3/4 when those are unpatched. Design doc: .kol/llm-plan/04-quad-vca-dev.md
 *
 * @param {*}        levels
 * @param {*}        attens
 * @param {*}        curves
 * @param {*}        boosts
 * @param {string}   id
 * @param {Function} onLevelChange
 * @param {Function} onAttenChange
 * @param {Function} onCurveChange
 * @param {Function} onBoostChange
 * @param {boolean}  cvConns
 * @param {*}        cvRefs
 * @param {boolean}  inConns
 * @param {*}        inRefs
 * @param {*}        outRefs
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleQuadVCA({ levels, attens, curves, boosts, id, onLevelChange, onAttenChange, onCurveChange, onBoostChange, cvConns, cvRefs, inConns, inRefs, outRefs, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      height: '100%', gap: 4,
    }}>
      {/* Channels — flex:1, distribute vertically */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {CHS.map((ch) => (
          <Channel
            key={ch}
            ch={ch}
            level={levels[ch - 1]} atten={attens[ch - 1]} curve={curves[ch - 1]} boost={boosts[ch - 1]}
            onLevelChange={v => onLevelChange(ch, v)}
            onAttenChange={v => onAttenChange(ch, v)}
            onCurveChange={v => onCurveChange(ch, v)}
            onBoostChange={v => onBoostChange(ch, v)}
            id={id}
            cvConn={cvConns[ch]} cvRef={cvRefs[ch]} outRef={outRefs[ch]}
            jackComponent={Jack} iconComponent={Icon} knobComponent={Knob}
          />
        ))}
      </div>

      <Divider className="px-2" />

      {/* ABCD-style in/out matrix — adapted from AttenuatorModule */}
      <div style={{
        display: 'inline-grid',
        gridTemplateColumns: 'repeat(4, auto)',
        columnGap: 20, rowGap: 16,
        justifyContent: 'center',
        paddingBlock: 6, paddingInline: 0,
      }}>
        {CHS.map(ch => (
          <div key={`in${ch}`} style={{ position: 'relative' }}>
            <LabeledJack {...kit} type="in" port={`in${ch}`} moduleId={id} active={inConns[ch]} signalRef={inRefs[ch]} label={`${ch}`} labelPosition="top" />
            <Icon name="caret-down" size={8} style={{
              color: 'var(--kol-fg-24)',
              position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)',
            }} />
          </div>
        ))}
        {CHS.map((ch, i) => (
          <div key={`out${ch}`} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <Jack type="out" port={`out${ch}`} moduleId={id} signalRef={outRefs[ch]} />
            {i < 3 && (
              <Icon name="caret-right" size={8} style={{
                color: 'var(--kol-fg-24)',
                position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)',
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
