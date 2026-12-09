import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE SWITCH MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/SwitchModule.jsx` (`SwitchPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleSwitch — The body of the Switch module. Dual CV-controlled A/B signal switch 8HP 1U. Two independent switches.
 *
 * @param {string}   id
 * @param {boolean}  a1Conn
 * @param {object}   a1Ref
 * @param {boolean}  b1Conn
 * @param {object}   b1Ref
 * @param {boolean}  cv1Conn
 * @param {object}   cv1Ref
 * @param {object}   out1Ref
 * @param {boolean}  a2Conn
 * @param {object}   a2Ref
 * @param {boolean}  b2Conn
 * @param {object}   b2Ref
 * @param {boolean}  cv2Conn
 * @param {object}   cv2Ref
 * @param {object}   out2Ref
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleSwitch({ id, a1Conn, a1Ref, b1Conn, b1Ref, cv1Conn, cv1Ref, out1Ref, a2Conn, a2Ref, b2Conn, b2Ref, cv2Conn, cv2Ref, out2Ref, jackComponent: Jack = JackSocket, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }
  const rowStyle = { display: 'flex', alignItems: 'stretch', gap: 8 }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={rowStyle}>
          <LabeledJack {...kit} type="in" port="a1" moduleId={id} active={a1Conn} signalRef={a1Ref} label="a" />
          <LabeledJack {...kit} type="in" port="b1" moduleId={id} active={b1Conn} signalRef={b1Ref} label="b" />
          <LabeledJack {...kit} type="in" port="cv1" moduleId={id} active={cv1Conn} signalRef={cv1Ref} label="cv" />
          <Divider variant="vertical" height="fill" className="py-1.5" />
          <LabeledJack {...kit} type="out" port="out1" moduleId={id} signalRef={out1Ref} label="out" />
        </div>
        <Divider />
        <div style={rowStyle}>
          <LabeledJack {...kit} type="in" port="a2" moduleId={id} active={a2Conn} signalRef={a2Ref} label="a" />
          <LabeledJack {...kit} type="in" port="b2" moduleId={id} active={b2Conn} signalRef={b2Ref} label="b" />
          <LabeledJack {...kit} type="in" port="cv2" moduleId={id} active={cv2Conn} signalRef={cv2Ref} label="cv" />
          <Divider variant="vertical" height="fill" className="py-1.5" />
          <LabeledJack {...kit} type="out" port="out2" moduleId={id} signalRef={out2Ref} label="out" />
        </div>
      </div>
    </div>
  )
}
