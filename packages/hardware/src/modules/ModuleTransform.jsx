import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE TRANSFORM MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/TransformModule.jsx` (`TransformPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleTransform — The body of the Transform module. 2D/3D transform on points signals 8HP — translate, scale, rotate XYZ with CV inputs X/Y rotation simulates 3D via projection
 *
 * @param {*}        posX
 * @param {*}        posY
 * @param {*}        scale
 * @param {*}        rotX
 * @param {*}        rotY
 * @param {*}        rotZ
 * @param {Function} onPosXChange
 * @param {Function} onPosYChange
 * @param {Function} onScaleChange
 * @param {Function} onRotXChange
 * @param {Function} onRotYChange
 * @param {Function} onRotZChange
 * @param {string}   id
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {boolean}  xConn
 * @param {object}   xInRef
 * @param {boolean}  yConn
 * @param {object}   yInRef
 * @param {boolean}  sConn
 * @param {object}   sInRef
 * @param {boolean}  rxConn
 * @param {object}   rxInRef
 * @param {boolean}  ryConn
 * @param {object}   ryInRef
 * @param {boolean}  rzConn
 * @param {object}   rzInRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleTransform({ posX, posY, scale, rotX, rotY, rotZ, onPosXChange, onPosYChange, onScaleChange, onRotXChange, onRotYChange, onRotZChange, id, inConn, inRef, xConn, xInRef, yConn, yInRef, sConn, sInRef, rxConn, rxInRef, ryConn, ryInRef, rzConn, rzInRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingBlock: 0, paddingInline: 2 }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0,
    }}>
      <div style={rowStyle}>
        <Jack type="in" port="x" moduleId={id} active={xConn} signalRef={xInRef} size="sm" />
        <Knob value={posX} onChange={onPosXChange} label="x" />
      </div>
      <div style={rowStyle}>
        <Jack type="in" port="y" moduleId={id} active={yConn} signalRef={yInRef} size="sm" />
        <Knob value={posY} onChange={onPosYChange} label="y" />
      </div>
      <div style={rowStyle}>
        <Jack type="in" port="s" moduleId={id} active={sConn} signalRef={sInRef} size="sm" />
        <Knob value={scale} onChange={onScaleChange} label="scl" />
      </div>
      <div style={rowStyle}>
        <Jack type="in" port="rx" moduleId={id} active={rxConn} signalRef={rxInRef} size="sm" />
        <Knob value={rotX} onChange={onRotXChange} label="rX" />
      </div>
      <div style={rowStyle}>
        <Jack type="in" port="ry" moduleId={id} active={ryConn} signalRef={ryInRef} size="sm" />
        <Knob value={rotY} onChange={onRotYChange} label="rY" />
      </div>
      <div style={rowStyle}>
        <Jack type="in" port="rz" moduleId={id} active={rzConn} signalRef={rzInRef} size="sm" />
        <Knob value={rotZ} onChange={onRotZChange} label="rZ" />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
