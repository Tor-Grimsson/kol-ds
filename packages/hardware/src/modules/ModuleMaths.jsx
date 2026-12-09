import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import LED from '../indicators/LED.jsx'
import PanelKnob from '../value/Knob.jsx'
import Toggle from '../switches/Toggle.jsx'

/* THE MATHS MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/MathsModule.jsx` (`MathsPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleMaths — The body of the Maths module. Dual function generator + dual attenuverter + utility bus 8HP. Ch1+Ch4: rise/fall/cycle/vari-response with CV. Ch2+Ch3: attenuverters. SUM/OR/INV outputs.
 *
 * @param {*}        rise1
 * @param {*}        fall1
 * @param {*}        cycle1
 * @param {*}        vari1
 * @param {*}        rise2
 * @param {*}        fall2
 * @param {*}        cycle2
 * @param {*}        vari2
 * @param {*}        atten1
 * @param {*}        atten2
 * @param {*}        atten3
 * @param {*}        atten4
 * @param {Function} onRise1
 * @param {Function} onFall1
 * @param {Function} onCycle1
 * @param {Function} onVari1
 * @param {Function} onRise2
 * @param {Function} onFall2
 * @param {Function} onCycle2
 * @param {Function} onVari2
 * @param {Function} onAtten1
 * @param {Function} onAtten2
 * @param {Function} onAtten3
 * @param {Function} onAtten4
 * @param {string}   id
 * @param {boolean}  trig1Conn
 * @param {object}   trig1Ref
 * @param {boolean}  sig1Conn
 * @param {object}   sig1Ref
 * @param {boolean}  riseCV1Conn
 * @param {object}   riseCV1Ref
 * @param {boolean}  fallCV1Conn
 * @param {object}   fallCV1Ref
 * @param {boolean}  bothCV1Conn
 * @param {object}   bothCV1Ref
 * @param {object}   out1Ref
 * @param {object}   eor1Ref
 * @param {object}   eoc1Ref
 * @param {boolean}  trig2Conn
 * @param {object}   trig2Ref
 * @param {boolean}  sig2Conn
 * @param {object}   sig2Ref
 * @param {boolean}  riseCV2Conn
 * @param {object}   riseCV2Ref
 * @param {boolean}  fallCV2Conn
 * @param {object}   fallCV2Ref
 * @param {boolean}  bothCV2Conn
 * @param {object}   bothCV2Ref
 * @param {object}   out2Ref
 * @param {object}   eor2Ref
 * @param {object}   eoc2Ref
 * @param {boolean}  in2Conn
 * @param {object}   in2Ref
 * @param {boolean}  in3Conn
 * @param {object}   in3Ref
 * @param {boolean}  cyc1Conn
 * @param {object}   cyc1Ref
 * @param {boolean}  cyc2Conn
 * @param {object}   cyc2Ref
 * @param {object}   out2chRef
 * @param {object}   out3chRef
 * @param {boolean}  eor1Active
 * @param {boolean}  eoc1Active
 * @param {boolean}  eor2Active
 * @param {boolean}  eoc2Active
 * @param {boolean}  orActive
 * @param {boolean}  invActive
 * @param {object}   sumRef
 * @param {object}   orRef
 * @param {object}   invRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleMaths({ rise1, fall1, cycle1, vari1, rise2, fall2, cycle2, vari2, atten1, atten2, atten3, atten4, onRise1, onFall1, onCycle1, onVari1, onRise2, onFall2, onCycle2, onVari2, onAtten1, onAtten2, onAtten3, onAtten4, id, trig1Conn, trig1Ref, sig1Conn, sig1Ref, riseCV1Conn, riseCV1Ref, fallCV1Conn, fallCV1Ref, bothCV1Conn, bothCV1Ref, out1Ref, eor1Ref, eoc1Ref, trig2Conn, trig2Ref, sig2Conn, sig2Ref, riseCV2Conn, riseCV2Ref, fallCV2Conn, fallCV2Ref, bothCV2Conn, bothCV2Ref, out2Ref, eor2Ref, eoc2Ref, in2Conn, in2Ref, in3Conn, in3Ref, cyc1Conn, cyc1Ref, cyc2Conn, cyc2Ref, out2chRef, out3chRef, eor1Active, eoc1Active, eor2Active, eoc2Active, orActive, invActive, sumRef, orRef, invRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }
  const row = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingBlock: 0, paddingInline: 4 }

  return (
    <div style={{ display: 'flex', height: '100%', paddingBlock: 4, paddingInline: 2 }}>

      {/* Left: Ch1 function generator */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 3, flex: 1 }}>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Toggle value={cycle1} onChange={onCycle1} label="cyc" size="sm" />
          <LabeledJack {...kit} type="in" port="sig1" moduleId={id} active={sig1Conn} signalRef={sig1Ref} label="in" />
          <LabeledJack {...kit} type="in" port="trig1" moduleId={id} active={trig1Conn} signalRef={trig1Ref} label="trig" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Jack type="in" port="rCV1" moduleId={id} active={riseCV1Conn} signalRef={riseCV1Ref} />
            <Knob value={rise1} onChange={onRise1} label="rise" />
          </div>
          <LabeledJack {...kit} type="in" port="bCV1" moduleId={id} active={bothCV1Conn} signalRef={bothCV1Ref} label="both" labelPosition="right" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Jack type="in" port="fCV1" moduleId={id} active={fallCV1Conn} signalRef={fallCV1Ref} />
            <Knob value={fall1} onChange={onFall1} label="fall" />
          </div>
          <LabeledJack {...kit} type="in" port="cyc1" moduleId={id} active={cyc1Conn} signalRef={cyc1Ref} label="cycle" labelPosition="right" />
        </div>
        <Knob value={vari1} onChange={onVari1} label="log/exp" />
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <LED active={eor1Active} color="yellow" />
          <LabeledJack {...kit} type="out" port="eor1" moduleId={id} signalRef={eor1Ref} label="eor" />
          <LabeledJack {...kit} type="out" port="eoc1" moduleId={id} signalRef={eoc1Ref} label="eoc" />
          <LED active={eoc1Active} color="white" />
        </div>
      </div>

      {/* Center: ch1-4 attenuverters + bus outputs */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 3, paddingBlock: 0, paddingInline: 6 }}>
        <Knob value={atten1} onChange={onAtten1} label="1" bipolar />
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Jack type="in" port="in2" moduleId={id} active={in2Conn} signalRef={in2Ref} />
          <Knob value={atten2} onChange={onAtten2} label="2" bipolar />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Knob value={atten3} onChange={onAtten3} label="3" bipolar />
          <Jack type="in" port="in3" moduleId={id} active={in3Conn} signalRef={in3Ref} />
        </div>
        <Knob value={atten4} onChange={onAtten4} label="4" bipolar />
        <Divider />
        <div style={{ display: 'flex', gap: 4 }}>
          <LabeledJack {...kit} type="out" port="out1" moduleId={id} signalRef={out1Ref} label="1" />
          <LabeledJack {...kit} type="out" port="out2ch" moduleId={id} signalRef={out2chRef} label="2" />
          <LabeledJack {...kit} type="out" port="out3ch" moduleId={id} signalRef={out3chRef} label="3" />
          <LabeledJack {...kit} type="out" port="out2" moduleId={id} signalRef={out2Ref} label="4" />
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <LED active={orActive} color="red" />
          <LabeledJack {...kit} type="out" port="or" moduleId={id} signalRef={orRef} label="or" />
          <LabeledJack {...kit} type="out" port="sum" moduleId={id} signalRef={sumRef} label="sum" />
          <LabeledJack {...kit} type="out" port="inv" moduleId={id} signalRef={invRef} label="inv" />
          <LED active={invActive} color="green" />
        </div>
      </div>

      {/* Right: Ch4 function generator */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: 3, flex: 1 }}>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <LabeledJack {...kit} type="in" port="trig2" moduleId={id} active={trig2Conn} signalRef={trig2Ref} label="trig" />
          <LabeledJack {...kit} type="in" port="sig2" moduleId={id} active={sig2Conn} signalRef={sig2Ref} label="in" />
          <Toggle value={cycle2} onChange={onCycle2} label="cyc" size="sm" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Knob value={rise2} onChange={onRise2} label="rise" />
            <Jack type="in" port="rCV2" moduleId={id} active={riseCV2Conn} signalRef={riseCV2Ref} />
          </div>
          <LabeledJack {...kit} type="in" port="bCV2" moduleId={id} active={bothCV2Conn} signalRef={bothCV2Ref} label="both" labelPosition="left" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Knob value={fall2} onChange={onFall2} label="fall" />
            <Jack type="in" port="fCV2" moduleId={id} active={fallCV2Conn} signalRef={fallCV2Ref} />
          </div>
          <LabeledJack {...kit} type="in" port="cyc2" moduleId={id} active={cyc2Conn} signalRef={cyc2Ref} label="cycle" labelPosition="left" />
        </div>
        <Knob value={vari2} onChange={onVari2} label="log/exp" />
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <LED active={eor2Active} color="white" />
          <LabeledJack {...kit} type="out" port="eor2" moduleId={id} signalRef={eor2Ref} label="eor" />
          <LabeledJack {...kit} type="out" port="eoc2" moduleId={id} signalRef={eoc2Ref} label="eoc" />
          <LED active={eoc2Active} color="yellow" />
        </div>
      </div>

    </div>
  )
}
