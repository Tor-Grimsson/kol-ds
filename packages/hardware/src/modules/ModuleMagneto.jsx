import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'
import Toggle from '../switches/Toggle.jsx'
import FlipToggle from '../switches/FlipToggle.jsx'
import IconButton from '../switches/IconButton.jsx'
import PanelLabel from '../panel/PanelLabel.jsx'

/* THE MAGNETO MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/MagnetoModule.jsx` (`MagnetoPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleMagneto — The body of the Magneto module. Four head tape echo processor 14HP 3U. Psychedelic analog video feedback. 4 delay heads with per-head rotation/scale/delay. Tape degradation (age/crinkle/wow/flutter/spring). Feedback transport. Inspired by Strymon Magneto.
 *
 * @param {*}        mode
 * @param {*}        dry
 * @param {*}        wet
 * @param {*}        speedPitch
 * @param {*}        recLvl
 * @param {*}        headLevels
 * @param {*}        headOn
 * @param {*}        repeats
 * @param {*}        fbInf
 * @param {*}        fbPlay
 * @param {*}        fbPause
 * @param {*}        lowCut
 * @param {*}        tapeAge
 * @param {*}        crinkle
 * @param {*}        wow
 * @param {*}        spring
 * @param {*}        heads
 * @param {*}        pan
 * @param {*}        scl
 * @param {*}        ofs
 * @param {*}        transportMode
 * @param {*}        rev
 * @param {*}        order
 * @param {*}        layer
 * @param {*}        palette
 * @param {*}        tapMode
 * @param {*}        tapEditMode
 * @param {string}   id
 * @param {Function} onModeChange
 * @param {Function} onDryChange
 * @param {Function} onWetChange
 * @param {Function} onSpeedPitchChange
 * @param {Function} onTap
 * @param {Function} onRecLvlChange
 * @param {Function} onHeadLevelChange
 * @param {Function} onHeadToggle
 * @param {Function} onRepeatsChange
 * @param {Function} onLowCutChange
 * @param {Function} onTapeAgeChange
 * @param {Function} onCrinkleChange
 * @param {Function} onWowChange
 * @param {Function} onSpringChange
 * @param {Function} onHeadsChange
 * @param {Function} onPanChange
 * @param {Function} onSclChange
 * @param {Function} onOfsChange
 * @param {Function} onTransportMode
 * @param {Function} onHeadTransport
 * @param {Function} onOrderChange
 * @param {Function} onLayerChange
 * @param {Function} onPaletteChange
 * @param {Function} onTapModeCycle
 * @param {Function} onTapEditToggle
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {boolean}  clrConn
 * @param {object}   clrRef
 * @param {object}   wetRef
 * @param {object}   dryOutRef
 * @param {object}   clk1Ref
 * @param {object}   clk2Ref
 * @param {object}   clk3Ref
 * @param {object}   clk4Ref
 * @param {object}   h1Ref
 * @param {object}   h2Ref
 * @param {object}   h3Ref
 * @param {object}   h4Ref
 * @param {object}   invRef
 * @param {object}   expRef
 * @param {boolean}  clkConn
 * @param {object}   clkRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleMagneto({ mode, dry, wet, speedPitch, recLvl, headLevels, headOn, repeats, fbInf, fbPlay, fbPause, lowCut, tapeAge, crinkle, wow, spring, heads, pan, scl, ofs, transportMode, rev, order, layer, palette, tapMode, tapEditMode, id, onModeChange, onDryChange, onWetChange, onSpeedPitchChange, onTap, onRecLvlChange, onHeadLevelChange, onHeadToggle, onRepeatsChange, onLowCutChange, onTapeAgeChange, onCrinkleChange, onWowChange, onSpringChange, onHeadsChange, onPanChange, onSclChange, onOfsChange, onTransportMode, onHeadTransport, onOrderChange, onLayerChange, onPaletteChange, onTapModeCycle, onTapEditToggle, inConn, inRef, clrConn, clrRef, wetRef, dryOutRef, clk1Ref, clk2Ref, clk3Ref, clk4Ref, h1Ref, h2Ref, h3Ref, h4Ref, invRef, expRef, clkConn, clkRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>

        {/* LEFT — 8 input jacks stacked */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: 4, paddingRight: 8, paddingBottom: 10, paddingLeft: 8 }}>
          <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
          <LabeledJack {...kit} type="in" port="clr" moduleId={id} active={clrConn} signalRef={clrRef} label="clr" />
          <LabeledJack {...kit} type="in" port="dryCV" moduleId={id} label="dry" />
          <LabeledJack {...kit} type="in" port="spdCV" moduleId={id} label="spd" />
          <LabeledJack {...kit} type="in" port="recCV" moduleId={id} label="rec" />
          <LabeledJack {...kit} type="in" port="rptCV" moduleId={id} label="rpt" />
          <LabeledJack {...kit} type="in" port="sclCV" moduleId={id} label="scl" />
          <LabeledJack {...kit} type="in" port="ofsCV" moduleId={id} label="ofs" />
        </div>

        {/* CENTER — 3-column content: left knobs | center | right knobs */}
        <div style={{ display: 'flex', flex: 1, gap: 4, paddingBlock: 2, paddingInline: 0 }}>

          {/* CENTER — all content in flex-col */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: 4 }}>

            {/* TOP ROW: DRY | MODES | SPD(xl) | TAP | WET */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBlock: 0, paddingInline: 8 }}>
              <Knob value={dry} onChange={onDryChange} label="dry" size="lg" />
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flex: 1, paddingBlock: 0, paddingInline: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingTop: 16 }}>
                  <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>modes</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <Toggle value={true} onChange={() => { const modes = ['echo','slit','smear']; onModeChange(modes[(modes.indexOf(mode) + 1) % 3]) }} size="md" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {['echo', 'slit', 'smear'].map(m => (
                        <span key={m} className={`kol-hw-micro ${mode === m ? 'text-fg-72' : 'text-fg-16'}`} style={{
                          textTransform: 'uppercase', lineHeight: 1,
                        }}>{m}</span>
                      ))}
                    </div>
                  </div>
                </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingTop: 16 }}>
                    <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>palette</span>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <Toggle value={true} onChange={() => onPaletteChange((palette + 1) % 3)} size="md" />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        {['70s', 'neon', 'mono'].map((p, i) => (
                          <span key={p} className={`kol-hw-micro ${palette === i ? 'text-fg-72' : 'text-fg-16'}`} style={{
                            textTransform: 'uppercase', lineHeight: 1,
                          }}>{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                <Knob value={speedPitch} onChange={onSpeedPitchChange} label="spd/pitch" size="xl" />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingTop: 16 }}>
                  <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>tap</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <Toggle value={true} onChange={tapEditMode ? () => onTapModeCycle() : onTap} size="md" momentary blink={!tapEditMode} blinkPeriodMs={Math.max(40, 0.3 * (2 - speedPitch / 50) * 1000)} forceLit={tapEditMode} color={tapEditMode ? 'var(--kol-ctl-cv-attenuate)' : 'var(--kol-ctl-led-yellow)'} onLongPress={onTapEditToggle} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {['splice', 'hold', 'quantize'].map((t, i) => (
                        <span key={t} className={`kol-hw-micro ${tapMode === i ? 'text-fg-72' : 'text-fg-32'}`} style={{
                          textTransform: 'uppercase', lineHeight: 1,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <Knob value={wet} onChange={onWetChange} label="wet" size="lg" />
            </div>

            {/* PLAYBACK ROW: REC LVL | 4 heads | REPEATS */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBlock: 0, paddingInline: 8 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Knob value={recLvl} onChange={onRecLvlChange} label="rec lvl" size="lg" />
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: recLvl >= 90 ? 'var(--kol-ctl-led-red)' : recLvl >= 60 ? 'var(--kol-ctl-led-yellow)' : 'var(--kol-ctl-led-green)', opacity: (recLvl > 0 && fbPlay && !fbPause && !fbInf && inConn) ? 1 : 0.3, transition: 'opacity 0.1s, background-color 0.15s' }} />
                </div>
                <div style={{ paddingTop: 24, alignSelf: 'flex-start', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                  <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>heads</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <FlipToggle value={heads} onChange={onHeadsChange} positions={3} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>even</span>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>triplet</span>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>shift</span>
                    </div>
                  </div>
                </div>
                {/* Layer — head z-order within wet trails */}
                  <div style={{ paddingTop: 8, alignSelf: 'flex-start', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>layer</span>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <FlipToggle value={layer} onChange={onLayerChange} positions={3} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>1234</span>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>4321</span>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>alt</span>
                      </div>
                    </div>
                  </div>
              </div>

              {/* 4 heads */}
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', paddingTop: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <LabeledJack {...kit} type="out" port="h1" moduleId={id} signalRef={h1Ref} size="sm" />
                  <Knob value={headLevels[0]} onChange={v => onHeadLevelChange(0, v)} size="lg" />
                  <div className="bg-fg-72" style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="kol-hw-label text-fg-inverse-88" style={{ lineHeight: 1 }}>1</span>
                  </div>
                  <Toggle value={headOn[0]} onChange={() => onHeadToggle(0)} size="md" />
                  <IconButton iconComponent={Icon} icon="tr-inf" active={fbInf} onClick={() => onHeadTransport(0)} disabled={!transportMode} title="Infinite (toggle)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <LabeledJack {...kit} type="out" port="h2" moduleId={id} signalRef={h2Ref} size="sm" />
                  <Knob value={headLevels[1]} onChange={v => onHeadLevelChange(1, v)} size="lg" />
                  <div className="bg-fg-72" style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="kol-hw-label text-fg-inverse-88" style={{ lineHeight: 1 }}>2</span>
                  </div>
                  <Toggle value={headOn[1]} onChange={() => onHeadToggle(1)} size="md" />
                  <IconButton iconComponent={Icon} icon="tr-carets" active={rev} onClick={() => onHeadTransport(1)} disabled={!transportMode} title="Reverse (toggle)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <LabeledJack {...kit} type="out" port="h3" moduleId={id} signalRef={h3Ref} size="sm" />
                  <Knob value={headLevels[2]} onChange={v => onHeadLevelChange(2, v)} size="lg" />
                  <div className="bg-fg-72" style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="kol-hw-label text-fg-inverse-88" style={{ lineHeight: 1 }}>3</span>
                  </div>
                  <Toggle value={headOn[2]} onChange={() => onHeadToggle(2)} size="md" />
                  <IconButton iconComponent={Icon} icon="tr-skip" momentary onClick={() => onHeadTransport(2)} disabled={!transportMode} title="Restart (trigger)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <LabeledJack {...kit} type="out" port="h4" moduleId={id} signalRef={h4Ref} size="sm" />
                  <Knob value={headLevels[3]} onChange={v => onHeadLevelChange(3, v)} size="lg" />
                  <div className="bg-fg-72" style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="kol-hw-label text-fg-inverse-88" style={{ lineHeight: 1 }}>4</span>
                  </div>
                  <Toggle value={headOn[3]} onChange={() => onHeadToggle(3)} size="md" />
                  <IconButton iconComponent={Icon} icon="tr-pause" active={fbPause} onClick={() => onHeadTransport(3)} disabled={!transportMode} title="Pause (toggle)" />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <Knob value={repeats} onChange={onRepeatsChange} label="repeats" size="lg" />
                <div style={{ paddingTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                  <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>pan</span>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <FlipToggle value={pan} onChange={onPanChange} positions={3} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>lrlr</span>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>cntr</span>
                      <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>lrrl</span>
                    </div>
                  </div>
                </div>
                {/* Order — controls z-layering of dry vs wet trails */}
                  <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>order</span>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <FlipToggle value={order} onChange={onOrderChange} positions={3} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'flex-start' }}>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>wet</span>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>mix</span>
                        <span className="kol-hw-micro text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>dry</span>
                      </div>
                    </div>
                  </div>
              </div>
            </div>

            {/* DEGRADATION ROW: CUT | AGE | SCL | OFS | CRNK | WOW | SPRNG */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 16, paddingRight: 8, paddingBottom: 24, paddingLeft: 8, position: 'relative' }}>
              <Knob value={lowCut} onChange={onLowCutChange} label="clr" size="lg" />
              <Knob value={tapeAge} onChange={onTapeAgeChange} label="age" size="lg" />
              <div style={{ position: 'absolute', left: '38%', top: '50%', transform: 'translate(calc(-50% + var(--kol-hw-px) * 18), calc(-50% + var(--kol-hw-px) * 22))' }}>
                <PanelLabel label="transport" labelClass="kol-hw-micro">
                  <Toggle value={transportMode} onChange={onTransportMode} size="md" color="var(--kol-fg-72)" />
                </PanelLabel>
              </div>
              <Knob value={scl} onChange={onSclChange} label="scl" size="lg" />
              <Knob value={ofs} onChange={onOfsChange} label="ofs" size="lg" />
              <Knob value={crinkle} onChange={onCrinkleChange} label="crnk" size="lg" />
              <Knob value={wow} onChange={onWowChange} label="wow" size="lg" />
              <Knob value={spring} onChange={onSpringChange} label="sprng" size="lg" />
            </div>
          </div>
        </div>

        {/* RIGHT — 8 output jacks stacked (clk4 moved to bottom strip; pad-bottom keeps spacing) */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: 4, paddingRight: 8, paddingBottom: 10, paddingLeft: 8 }}>
          <LabeledJack {...kit} type="out" port="inv" moduleId={id} signalRef={invRef} label="inv" />
          <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={wetRef} label="out" />
          <LabeledJack {...kit} type="out" port="wet" moduleId={id} signalRef={wetRef} label="wet" />
          <LabeledJack {...kit} type="out" port="dry" moduleId={id} signalRef={dryOutRef} label="dry" />
          <LabeledJack {...kit} type="out" port="exp" moduleId={id} signalRef={expRef} label="exp" />
          <LabeledJack {...kit} type="out" port="clk1" moduleId={id} signalRef={clk1Ref} label="clk1" />
          <LabeledJack {...kit} type="out" port="clk2" moduleId={id} signalRef={clk2Ref} label="clk2" />
          <LabeledJack {...kit} type="out" port="clk3" moduleId={id} signalRef={clk3Ref} label="clk3" />
        </div>
      </div>
      {/* BOTTOM — transport strip: clk in → controls → clk4 out */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: 2, paddingInline: 8, flexShrink: 0 }}>
        <LabeledJack {...kit} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkRef} label="clk" />
        <LabeledJack {...kit} type="in" port="cutCV" moduleId={id} label="clr" />
        <LabeledJack {...kit} type="in" port="recGate" moduleId={id} label="rec" />
        <LabeledJack {...kit} type="in" port="shift" moduleId={id} label="shft" />
        <LabeledJack {...kit} type="in" port="inf" moduleId={id} icon="tr-inf" />
        <LabeledJack {...kit} type="in" port="rev" moduleId={id} icon="tr-carets" />
        <LabeledJack {...kit} type="in" port="fwd" moduleId={id} icon="tr-skip" />
        <LabeledJack {...kit} type="in" port="pause" moduleId={id} icon="tr-pause" />
        <LabeledJack {...kit} type="in" port="wowCV" moduleId={id} label="wow" />
        <LabeledJack {...kit} type="in" port="tap" moduleId={id} label="tap" />
        <LabeledJack {...kit} type="in" port="sprng" moduleId={id} label="sprng" />
        <LabeledJack {...kit} type="out" port="clk4" moduleId={id} signalRef={clk4Ref} label="clk4" />
      </div>

    </div>
  )
}
