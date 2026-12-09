import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE VCA MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/VCAModule.jsx` (`VCAPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleVCA — The body of the VCA module. Dual voltage-controlled amplifier 8HP 1U. Two independent VCAs.
 *
 * @param {string}   id
 * @param {boolean}  in1Conn
 * @param {object}   in1Ref
 * @param {boolean}  cv1Conn
 * @param {object}   cv1Ref
 * @param {object}   out1Ref
 * @param {boolean}  in2Conn
 * @param {object}   in2Ref
 * @param {boolean}  cv2Conn
 * @param {object}   cv2Ref
 * @param {object}   out2Ref
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleVCA({ id, in1Conn, in1Ref, cv1Conn, cv1Ref, out1Ref, in2Conn, in2Ref, cv2Conn, cv2Ref, out2Ref, jackComponent: Jack = JackSocket, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }
  const rowStyle = { display: 'flex', alignItems: 'stretch', gap: 8 }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={rowStyle}>
          <LabeledJack {...kit} type="in" port="in1" moduleId={id} active={in1Conn} signalRef={in1Ref} label="in" />
          <LabeledJack {...kit} type="in" port="cv1" moduleId={id} active={cv1Conn} signalRef={cv1Ref} label="cv" />
          <Divider variant="vertical" height="fill" className="py-1.5" />
          <LabeledJack {...kit} type="out" port="out1" moduleId={id} signalRef={out1Ref} label="out" />
        </div>
        <Divider />
        <div style={rowStyle}>
          <LabeledJack {...kit} type="in" port="in2" moduleId={id} active={in2Conn} signalRef={in2Ref} label="in" />
          <LabeledJack {...kit} type="in" port="cv2" moduleId={id} active={cv2Conn} signalRef={cv2Ref} label="cv" />
          <Divider variant="vertical" height="fill" className="py-1.5" />
          <LabeledJack {...kit} type="out" port="out2" moduleId={id} signalRef={out2Ref} label="out" />
        </div>
      </div>
    </div>
  )
}
