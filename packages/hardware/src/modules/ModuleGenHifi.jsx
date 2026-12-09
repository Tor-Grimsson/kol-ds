import React from 'react'
import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import IconButton from '../switches/IconButton.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelLabel from '../panel/PanelLabel.jsx'
import { ModuleKnob, ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE GEN HIFI MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/GenHifiModule.jsx` (`Generator2Panel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleGenHifi — The body of the Gen Hifi module. The mode tabs, the sub-type keys, the mode's CV knobs (with duty, offset and amplitude in wave, the LFO rate and the animation rate when on), the animate, LFO and direction toggles, the clock input and the four outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: h, s, l, dty, ofs, amp, frq, rate, ani, lfo, dir, clk, clr, val, out
 * @param {Array<{value:string, icon:string, text:string}>} modes  the mode tabs
 * @param {object} subItems  each mode's sub-type keys, by mode
 * @param {object} paramDefs  each mode's knobs `{ key, label }`, by mode
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleGenHifi({ jack: Jack, words = {}, modes, subItems, paramDefs, mode, subType, p1, p2, p3, p4, amp, duty, offset, animate, speed, lfoOn, lfoFreq, oscillate, id, colorH, colorS, colorL, colorSub, colorAni, onColorHChange, onColorSChange, onColorLChange, onColorSubChange, onColorAniChange, onModeChange, onSubTypeChange, onP1Change, onP2Change, onP3Change, onP4Change, onAmpChange, onDutyChange, onOffsetChange, onAnimateChange, onSpeedChange, onLfoOnChange, onLfoFreqChange, onOscillateChange, p1Conn, p1Ref, p2Conn, p2Ref, p3Conn, p3Ref, p4Conn, p4Ref, spdConn, spdRef, clkConn, clkRef, ampConn, ampCvRef, dtyConn, dtyCvRef, ofsConn, ofsCvRef, pointsOutRef, colorOutRef, scalarOutRef, lfoOutRef }) {
  const isColor = mode === 'color'
  const params = isColor
    ? [{ key: 'ch', label: words.h }, { key: 'cs', label: words.s }, { key: 'cl', label: words.l }]
    : (paramDefs[mode] || []).filter(p => {
        if (p.key === 'p4' && subType !== 'sqr') return false
        return true
      })
  const subs = isColor ? subItems.color : (subItems[mode] || [])
  const paramMap = {
    p1: { value: p1, onChange: onP1Change, conn: p1Conn, ref: p1Ref },
    p2: { value: p2, onChange: onP2Change, conn: p2Conn, ref: p2Ref },
    p3: { value: p3, onChange: onP3Change, conn: p3Conn, ref: p3Ref },
    p4: { value: p4, onChange: onP4Change, conn: p4Conn, ref: p4Ref },
    ch: { value: colorH, onChange: onColorHChange, conn: false, ref: { current: null } },
    cs: { value: colorS, onChange: onColorSChange, conn: false, ref: { current: null } },
    cl: { value: colorL, onChange: onColorLChange, conn: false, ref: { current: null } },
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 4, paddingBlock: 2, paddingInline: 4 }}>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        {modes.map((item, i) => (
          <React.Fragment key={item.value}>
            {i === 3 && <Divider variant="vertical" height="fill" className="py-1" />}
            <PanelLabel label={item.text}>
              <IconButton icon={item.icon} title={item.value} active={mode === item.value} onClick={() => onModeChange(item.value)} />
            </PanelLabel>
          </React.Fragment>
        ))}
      </div>

      <Divider className="px-1" />

      {subs.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {subs.map(item => (
            <PanelLabel key={item.value} label={item.text}>
              <IconButton icon={item.icon} title={item.value} active={isColor ? colorSub === item.value : subType === item.value} onClick={() => isColor ? onColorSubChange(item.value) : onSubTypeChange(item.value)} />
            </PanelLabel>
          ))}
        </div>
      )}

      <Divider className="px-1" />

      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        {params.map(param => {
          const m = paramMap[param.key]
          return (
            <ModuleCvKnob
              jack={Jack}
              key={param.key}
              port={param.key}
              moduleId={id}
              active={m.conn}
              signalRef={m.ref}
              value={m.value}
              onChange={m.onChange}
              label={param.label}
              direction="vertical"
            />
          )
        })}
        {mode === 'wave' && <ModuleCvKnob jack={Jack} port="dty" moduleId={id} active={dtyConn} signalRef={dtyCvRef} value={duty} onChange={onDutyChange} label={words.dty} direction="vertical" />}
        {mode === 'wave' && <ModuleCvKnob jack={Jack} port="ofs" moduleId={id} active={ofsConn} signalRef={ofsCvRef} value={offset} onChange={onOffsetChange} label={words.ofs} direction="vertical" bipolar />}
        {mode === 'wave' && <ModuleCvKnob jack={Jack} port="amp" moduleId={id} active={ampConn} signalRef={ampCvRef} value={amp} onChange={onAmpChange} label={words.amp} direction="vertical" />}
        {lfoOn && <ModuleKnob value={lfoFreq} onChange={onLfoFreqChange} label={words.frq} />}
        {animate && <ModuleCvKnob jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdRef} value={speed} onChange={onSpeedChange} label={words.rate} direction="vertical" />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        {isColor
          ? <Toggle value={colorAni} onChange={onColorAniChange} label={words.ani} size="sm" horizontal />
          : <>
              <Toggle value={animate} onChange={onAnimateChange} label={words.ani} size="sm" horizontal />
              <Toggle value={lfoOn} onChange={onLfoOnChange} label={words.lfo} size="sm" horizontal />
              {mode === 'gradient' && <Toggle value={oscillate} onChange={onOscillateChange} label={words.dir} size="sm" horizontal />}
            </>
        }
      </div>

      <Divider className="px-1" />

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="out" port="color" moduleId={id} signalRef={colorOutRef} label={words.clr} />
        <LabeledJack jackComponent={Jack} type="out" port="scalar" moduleId={id} signalRef={scalarOutRef} label={words.val} />
        <LabeledJack jackComponent={Jack} type="out" port="lfo" moduleId={id} signalRef={lfoOutRef} label={words.lfo} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={pointsOutRef} label={words.out} />
      </div>
    </div>
  )
}
