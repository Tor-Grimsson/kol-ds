import { Divider } from '@kolkrabbi/kol-component'
import Toggle from '../switches/Toggle.jsx'
import IconButton from '../switches/IconButton.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelLabel from '../panel/PanelLabel.jsx'
import { ModuleCvKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE DITHER MODULE'S FACE, from kol-fxr's `src/monitor/modules/generators/DitherModule.jsx` (`DitherPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as it is. The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the engine, its state and the patch wiring. */

/**
 * ModuleDither — The body of the Dither module. Engine or filter, the raycast LED and the mode keys; shape or ASCII and their keys; the CV knobs the mode uses; the invert, animate and fill toggles; four inputs and three outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack, laid by `LabeledJack`
 * @param {object} words  the face's words: size, gap, scl, ctr, ang, mix, rate, blr, inv, ani, fil, in, clr, clk, rst, col, dns, out, engine, filter, raycast, shape, ascii
 * @param {Array<{value:string, icon:string, text:string}>} engineModes and filterModes  the mode keys of each
 * @param {Array<{value:string, icon:string}>} shapes and asciiItems  the shape keys and the ASCII keys
 * @param {string} id  the module's id, for the jacks
 * Also: the controls' values and handlers, the inputs' patched flags (`...Conn`) and every jack's
 *   signal ref (`...Ref`), as the panel took them
 */
export default function ModuleDither({ jack: Jack, words = {}, engineModes, filterModes, shapes, asciiItems, isEngine, mode, shape, isAscii, asciiSet, cellCount, gap, scale, contrast, angle, intensity, speed, blur, invert, animate, fill, ray, id, onIsEngineChange, onModeChange, onShapeChange, onIsAsciiChange, onAsciiSetChange, onCellCountChange, onGapChange, onScaleChange, onContrastChange, onAngleChange, onIntensityChange, onSpeedChange, onBlurChange, onInvertChange, onAnimateChange, onFillChange, onRayChange, spdConn, spdCvRef, clkConn, clkCvRef, clkInConn, clkInRef, sizeCvRef, gapCvRef, sclCvRef, ctrCvRef, angCvRef, intCvRef, sizeConn, gapConn, sclConn, ctrConn, angConn, intConn, blurConn, blurCvRef, inConn, inSigRef, clrConn, clrSigRef, outRef, dnsRef, colorOutRef }) {
  const modes = isEngine ? engineModes : filterModes

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 4, paddingBlock: 2, paddingInline: 4 }}>

      {/* Engine / Filter + Ray + Mode selector */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <span
            onClick={() => onIsEngineChange(true)}
            className="kol-hw-label"
            style={{ color: isEngine ? 'var(--kol-ctl-led-red)' : 'var(--kol-fg-24)', textTransform: 'uppercase', cursor: 'pointer', lineHeight: 1 }}
          >{words.engine}</span>
          <span
            onClick={() => onIsEngineChange(false)}
            className="kol-hw-label"
            style={{ color: !isEngine ? 'var(--kol-ctl-led-red)' : 'var(--kol-fg-24)', textTransform: 'uppercase', cursor: 'pointer', lineHeight: 1 }}
          >{words.filter}</span>
          <div style={{ width: 'var(--kol-hw-line)', height: 10, backgroundColor: 'var(--kol-fg-08)' }} />
          <div onClick={() => onRayChange(!ray)} style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--kol-ctl-led-yellow)', opacity: ray ? 1 : 0.3 }} />
            <span className="kol-hw-label text-fg-32" style={{ textTransform: 'uppercase', lineHeight: 1 }}>{words.raycast}</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {modes.map(item => (
            <PanelLabel key={item.value} label={item.text}>
              <IconButton icon={item.icon} title={item.value} active={mode === item.value} onClick={() => onModeChange(item.value)} />
            </PanelLabel>
          ))}
        </div>
      </div>

      <Divider className="px-1" />

      {/* Shape / ASCII toggle + shape selector */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          <span
            onClick={() => onIsAsciiChange(false)}
            className="kol-hw-label"
            style={{ color: !isAscii ? 'var(--kol-ctl-led-red)' : 'var(--kol-fg-24)', textTransform: 'uppercase', cursor: 'pointer', lineHeight: 1 }}
          >{words.shape}</span>
          <span
            onClick={() => onIsAsciiChange(true)}
            className="kol-hw-label"
            style={{ color: isAscii ? 'var(--kol-ctl-led-red)' : 'var(--kol-fg-24)', textTransform: 'uppercase', cursor: 'pointer', lineHeight: 1 }}
          >{words.ascii}</span>
        </div>
        {!isAscii ? (
          <ModuleIconSelect value={shape} onChange={onShapeChange} items={shapes} columns={5} />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {asciiItems.map(item => (
              <IconButton
                key={item.value}
                icon={item.icon}
                title={item.value}
                active={asciiSet.includes(item.value)}
                onClick={() => {
                  const has = asciiSet.includes(item.value)
                  onAsciiSetChange(has ? asciiSet.filter(c => c !== item.value) : [...asciiSet, item.value])
                }}
              />
            ))}
          </div>
        )}
      </div>

      <Divider className="px-1" />

      {/* Param knobs — conditional on mode */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <ModuleCvKnob jack={Jack} port="size" moduleId={id} active={sizeConn} signalRef={sizeCvRef} value={cellCount} onChange={onCellCountChange} label={words.size} direction="vertical" />
        <ModuleCvKnob jack={Jack} port="gap" moduleId={id} active={gapConn} signalRef={gapCvRef} value={gap} onChange={onGapChange} label={words.gap} direction="vertical" />
        {!isAscii && <ModuleCvKnob jack={Jack} port="scl" moduleId={id} active={sclConn} signalRef={sclCvRef} value={scale} onChange={onScaleChange} label={words.scl} direction="vertical" />}
        <ModuleCvKnob jack={Jack} port="ctr" moduleId={id} active={ctrConn} signalRef={ctrCvRef} value={contrast} onChange={onContrastChange} label={words.ctr} direction="vertical" />
        {(isEngine || mode === 'flow') && <ModuleCvKnob jack={Jack} port="ang" moduleId={id} active={angConn} signalRef={angCvRef} value={angle} onChange={onAngleChange} label={words.ang} direction="vertical" />}
        {!isEngine && !isAscii && mode !== 'halftone' && mode !== 'crosshatch' && <ModuleCvKnob jack={Jack} port="int" moduleId={id} active={intConn} signalRef={intCvRef} value={intensity} onChange={onIntensityChange} label={words.mix} direction="vertical" />}
        {animate && (isEngine || mode === 'halftone' || mode === 'crt' || mode === 'melt') && <ModuleCvKnob jack={Jack} port="spd" moduleId={id} active={spdConn} signalRef={spdCvRef} value={speed} onChange={onSpeedChange} label={words.rate} direction="vertical" />}
        <ModuleCvKnob jack={Jack} port="blur" moduleId={id} active={blurConn} signalRef={blurCvRef} value={blur} onChange={onBlurChange} label={words.blr} direction="vertical" />
      </div>

      {/* Toggles + rate */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 8 }}>
        <Toggle value={invert} onChange={onInvertChange} label={words.inv} size="sm" horizontal />
        {(isEngine || mode === 'halftone' || mode === 'crt' || mode === 'melt') && <Toggle value={animate} onChange={onAnimateChange} label={words.ani} size="sm" horizontal />}
        <Toggle value={fill} onChange={onFillChange} label={words.fil} size="sm" horizontal />
      </div>

      <Divider className="px-1" />

      {/* I/O jacks */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={Jack} type="in" port="in" moduleId={id} active={inConn} signalRef={inSigRef} label={words.in} />
        <LabeledJack jackComponent={Jack} type="in" port="clr" moduleId={id} active={clrConn} signalRef={clrSigRef} label={words.clr} />
        <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkInConn} signalRef={clkInRef} label={words.clk} />
        <LabeledJack jackComponent={Jack} type="in" port="rst" moduleId={id} active={clkConn} signalRef={clkCvRef} label={words.rst} />
        <LabeledJack jackComponent={Jack} type="out" port="color" moduleId={id} signalRef={colorOutRef} label={words.col} />
        <LabeledJack jackComponent={Jack} type="out" port="dns" moduleId={id} signalRef={dnsRef} label={words.dns} />
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
