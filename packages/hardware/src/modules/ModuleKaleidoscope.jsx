import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/KnobPanel.jsx'
import LedToggle from '../switches/LedToggle.jsx'

function CvKnob({ port, moduleId, active, signalRef, value, onChange, label, min, max, bipolar, variant, labelMinWidth, jackSize = 'sm', direction = 'horizontal', defaultValue, jackComponent, iconComponent, knobComponent: Knob }) {
  const vertical = direction === 'vertical'
  return (
    <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: 4 }}>
      <LabeledJack jackComponent={jackComponent} iconComponent={iconComponent} type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} />
      <Knob value={value} onChange={onChange} label={label} min={min} max={max} bipolar={bipolar} variant={variant} labelMinWidth={labelMinWidth} defaultValue={defaultValue} />
    </div>
  )
}

/**
 * ModuleKaleidoscope — The body of the Kaleidoscope module. Radial mirror for points geometry 12HP 3U. Replicates input shapes N times around center with alternating reflections.
 *
 * @param {*}        seg
 * @param {*}        rot
 * @param {*}        zm
 * @param {*}        ofs
 * @param {*}        spd
 * @param {*}        fold
 * @param {*}        opa
 * @param {*}        mir
 * @param {*}        ani
 * @param {*}        cut
 * @param {*}        fil
 * @param {string}   id
 * @param {Function} onSegChange
 * @param {Function} onRotChange
 * @param {Function} onZmChange
 * @param {Function} onOfsChange
 * @param {Function} onSpdChange
 * @param {Function} onFoldChange
 * @param {Function} onOpaChange
 * @param {Function} onMirChange
 * @param {Function} onAniChange
 * @param {Function} onCutChange
 * @param {Function} onFilChange
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {boolean}  penConn
 * @param {object}   penInRef
 * @param {boolean}  clrConn
 * @param {object}   clrInRef
 * @param {boolean}  clkConn
 * @param {object}   clkInRef
 * @param {boolean}  segCvConn
 * @param {object}   segCvRef
 * @param {boolean}  rotCvConn
 * @param {object}   rotCvRef
 * @param {boolean}  zmCvConn
 * @param {object}   zmCvRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleKaleidoscope({ seg, rot, zm, ofs, spd, fold, opa, mir, ani, cut, fil, id, onSegChange, onRotChange, onZmChange, onOfsChange, onSpdChange, onFoldChange, onOpaChange, onMirChange, onAniChange, onCutChange, onFilChange, inConn, inRef, penConn, penInRef, clrConn, clrInRef, clkConn, clkInRef, segCvConn, segCvRef, rotCvConn, rotCvRef, zmCvConn, zmCvRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%' }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0, gap: 2,
    }}>
      <div style={rowStyle}>
        <CvKnob {...kit} knobComponent={Knob} port="segCV" moduleId={id} active={segCvConn} signalRef={segCvRef} value={seg} onChange={onSegChange} label="seg" />
        <CvKnob {...kit} knobComponent={Knob} port="rotCV" moduleId={id} active={rotCvConn} signalRef={rotCvRef} value={rot} onChange={onRotChange} label="rot" />
      </div>

      <div style={rowStyle}>
        <CvKnob {...kit} knobComponent={Knob} port="zmCV" moduleId={id} active={zmCvConn} signalRef={zmCvRef} value={zm} onChange={onZmChange} label="zm" />
        <Knob value={ofs} onChange={onOfsChange} label="ofs" bipolar />
      </div>

      <div style={rowStyle}>
        <Knob value={spd} onChange={onSpdChange} label="spd" />
        <Knob value={fold} onChange={onFoldChange} label="fold" />
        <Knob value={opa} onChange={onOpaChange} label="opa" />
      </div>

      <Divider className="px-3" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 4, columnGap: 12, justifyItems: 'center' }}>
        <LedToggle value={mir} onChange={onMirChange} label="mir" size="sm" horizontal />
        <LedToggle value={cut} onChange={onCutChange} label="cut" size="sm" horizontal />
        <LedToggle value={fil} onChange={onFilChange} label="fil" size="sm" horizontal />
        <LedToggle value={ani} onChange={onAniChange} label="ani" size="sm" horizontal />
      </div>

      <Divider className="px-3" />

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="in" port="pen" moduleId={id} active={penConn} signalRef={penInRef} label="pen" />
        <LabeledJack {...kit} type="in" port="clr" moduleId={id} active={clrConn} signalRef={clrInRef} label="clr" />
        <LabeledJack {...kit} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkInRef} label="clk" />
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
