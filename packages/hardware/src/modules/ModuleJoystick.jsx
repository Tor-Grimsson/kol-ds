import { useRef, useCallback } from 'react'
import Toggle from '../switches/Toggle.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE JOYSTICK MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/JoystickModule.jsx` (`JoystickPanel`;
 * kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only, with its pad and slider's pointer handling: the
 * consumer lays it in its `ModuleFrame` (1U) and turns the position into signals. */

/**
 * ModuleJoystick — The body of the Joystick module. Snap and the three outputs, the XY pad (shift locks to one axis)
 * and the Z slider. With snap on, letting go returns the stick to the centre.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   x, y, z   0 to 100
 * @param {boolean}  snap, {Function} onSnapChange
 * @param {Function} onMove     `(x, y)`
 * @param {Function} onZChange  `(z)`
 * @param {{current:*}} xOutRef, yOutRef, zOutRef   the outputs' signals
 */
export default function ModuleJoystick({ jack, id, x, y, z, snap, onMove, onZChange, onSnapChange, xOutRef, yOutRef, zOutRef }) {
  const sliderRef = useRef(null)
  const padRef = useRef(null)
  const shiftAxisRef = useRef(null)

  const handlePointer = useCallback((e) => {
    const pad = padRef.current
    if (!pad) return
    const rect = pad.getBoundingClientRect()
    let nx = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    let ny = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
    if (e.shiftKey) {
      if (shiftAxisRef.current == null) {
        shiftAxisRef.current = Math.abs(nx - 50) >= Math.abs(ny - 50) ? 'x' : 'y'
      }
      if (shiftAxisRef.current === 'x') ny = 50
      else nx = 50
    } else {
      shiftAxisRef.current = null
    }
    onMove(nx, ny)
  }, [onMove])

  const handleDown = useCallback((e) => {
    e.preventDefault()
    handlePointer(e)
    const onMoveEvt = (e) => handlePointer(e)
    const onUp = () => {
      if (snap) onMove(50, 50)
      window.removeEventListener('pointermove', onMoveEvt)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMoveEvt)
    window.addEventListener('pointerup', onUp)
  }, [handlePointer, snap, onMove])

  const handleSliderDown = useCallback((e) => {
    e.preventDefault()
    const el = sliderRef.current
    if (!el) return
    const update = (e) => {
      const rect = el.getBoundingClientRect()
      onZChange(Math.max(0, Math.min(100, (1 - (e.clientY - rect.top) / rect.height) * 100)))
    }
    update(e)
    const onUp = () => {
      if (snap) onZChange(50)
      window.removeEventListener('pointermove', update)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', update)
    window.addEventListener('pointerup', onUp)
  }, [onZChange, snap])

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 4px' }}>
      {/* XYZ outputs + snap */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <Toggle value={snap} onChange={onSnapChange} label="snap" size="sm" horizontal />
        <LabeledJack jackComponent={jack} type="out" port="y" moduleId={id} signalRef={yOutRef} label="a" labelPosition="right" />
        <LabeledJack jackComponent={jack} type="out" port="x" moduleId={id} signalRef={xOutRef} label="b" labelPosition="right" />
        <LabeledJack jackComponent={jack} type="out" port="z" moduleId={id} signalRef={zOutRef} label="c" labelPosition="right" />
      </div>
      {/* XY pad */}
      <div
        ref={padRef}
        onPointerDown={handleDown}
        className="bg-fg-02 border border-fg-08"
        style={{
          width: 96, height: 96, flexShrink: 0,
          borderRadius: 2,
          position: 'relative',
          cursor: 'crosshair',
          touchAction: 'none',
        }}
      >
        <div className="bg-fg-04" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 'var(--kol-hw-line)' }} />
        <div className="bg-fg-04" style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 'var(--kol-hw-line)' }} />
        <div className="bg-fg-72" style={{
          position: 'absolute',
          left: `${x}%`, top: `${y}%`,
          width: 8, height: 8, borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />
      </div>
      {/* Z slider */}
      <div
        ref={sliderRef}
        onPointerDown={handleSliderDown}
        style={{ width: 10, height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'ns-resize', touchAction: 'none' }}
      >
        <div className="bg-fg-16" style={{ width: 2, height: '100%', position: 'relative' }}>
          <div className="bg-fg-72" style={{
            position: 'absolute',
            bottom: `calc(${z}% - 4px)`, left: -3,
            width: 8, height: 8, borderRadius: '50%',
            pointerEvents: 'none',
          }} />
        </div>
      </div>
    </div>
  )
}
