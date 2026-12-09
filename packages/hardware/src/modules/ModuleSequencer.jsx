import { Divider } from '@kolkrabbi/kol-component'
import FlipToggle from '../switches/FlipToggle.jsx'
import LED from '../indicators/LED.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleCvKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/* THE SEQUENCER MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/SequencerModule.jsx` (`SequencerPanel` and
 * `StepGrid`; kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only, with the step faders' drag: the consumer
 * lays it in its `ModuleFrame`, keeps the 32 steps and gates and steps through them. */

const STEPS_PER_PAGE = 8
const NUM_STOPS = 10

function ledColor(gateVal, isActive) {
  if (isActive) return 'red'
  if (gateVal === 0) return 'green'
  if (gateVal === 1) return 'yellow'
  return 'red'
}

function StepGrid({ steps, gates, page, currentStep, onChange, onGateChange }) {
  const offset = page * STEPS_PER_PAGE
  const pageSteps = steps.slice(offset, offset + STEPS_PER_PAGE)

  const handleDrag = (idx, e) => {
    e.preventDefault()
    const globalIdx = offset + idx
    const startY = e.clientY
    const startVal = steps[globalIdx]

    const handleMove = (e) => {
      const delta = (startY - e.clientY) * 0.8
      const next = Math.round(Math.max(0, Math.min(NUM_STOPS - 1, startVal + delta / 10)))
      const newSteps = [...steps]
      newSteps[globalIdx] = next
      onChange(newSteps)
    }
    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
    }
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 4 }}>
      <div style={{ flex: 1, padding: '8px 0' }}>
        <div style={{ height: '100%', position: 'relative', padding: '0 4px' }}>
          {Array.from({ length: NUM_STOPS }).map((_, t) => (
            <div key={t} className="bg-fg-08" style={{
              position: 'absolute',
              bottom: `${((t + 1) / (NUM_STOPS + 1)) * 100}%`,
              left: 4, right: 4, height: 'var(--kol-hw-line)',
            }} />
          ))}
          <div style={{ position: 'relative', display: 'flex', height: '100%', justifyContent: 'space-evenly', zIndex: 1 }}>
            {pageSteps.map((val, i) => {
              const globalIdx = offset + i
              const norm = (val + 1) / (NUM_STOPS + 1)
              const isActive = globalIdx === currentStep
              return (
                <div key={i}
                  onPointerDown={(e) => handleDrag(i, e)}
                  style={{ width: 8, height: '100%', position: 'relative', cursor: 'ns-resize', touchAction: 'none' }}
                >
                  <div style={{
                    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0,
                    backgroundColor: 'var(--kol-ctl-hw-well)', borderRadius: 4,
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)', zIndex: 1,
                  }} />
                  <div style={{
                    position: 'absolute',
                    bottom: `calc(${norm * 100}% - 8px)`,
                    left: -1, right: -1,
                    height: 16, borderRadius: 1,
                    backgroundColor: isActive ? 'var(--kol-ctl-led-red)' : 'var(--kol-ctl-hw-on-cap)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.3)', zIndex: 2,
                  }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-evenly', padding: '0 4px' }}>
        {pageSteps.map((_, i) => {
          const globalIdx = offset + i
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <FlipToggle value={gates[globalIdx]} onChange={(v) => onGateChange(globalIdx, v)} positions={3} />
              <LED active={true} size="sm" color={ledColor(gates[globalIdx], globalIdx === currentStep)} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/**
 * ModuleSequencer — The body of the Sequencer module. The four pages (A to D) and the length knob with its CV jack,
 * eight step faders a page (ten stops, dragged), each with its three-way gate and LED, then the clock and reset inputs
 * and the gate and value outputs.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number[]} steps   every step's stop, 0 to 9; `onStepsChange(steps)`
 * @param {number[]} gates   every step's gate, 0 on, 1 skip, 2 off; `onGateChange(index, gate)`
 * @param {number}   page, {Function} onPageChange   0 to 3
 * @param {number}   currentStep   the playing step, lit red
 * @param {number}   length, {Function} onLengthChange
 * @param {boolean}  clockConnected, resetConnected, lenCvConnected   which inputs are patched
 * @param {{current:*}} clockInRef, resetInRef, lenCvRef, gateOutRef, outRef   the jacks' signals
 */
export default function ModuleSequencer({ jack, id, steps, gates, page, currentStep, length, onStepsChange, onGateChange, onPageChange, onLengthChange, clockConnected, clockInRef, resetConnected, resetInRef, lenCvConnected, lenCvRef, gateOutRef, outRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '4px 2px', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
        <ModuleIconSelect value={page} onChange={onPageChange} columns={4} items={[
          { value: 0, icon: 'seq-a' },
          { value: 1, icon: 'seq-b' },
          { value: 2, icon: 'seq-c' },
          { value: 3, icon: 'seq-d' },
        ]} />
        <ModuleCvKnob jack={jack} port="lenCV" moduleId={id} active={lenCvConnected} signalRef={lenCvRef} value={length} onChange={onLengthChange} label={String(length)} variant="row-right" labelMinWidth={16} />
      </div>

      <Divider className="px-1 pt-2" />

      <StepGrid steps={steps} gates={gates} page={page} currentStep={currentStep} onChange={onStepsChange} onGateChange={onGateChange} />

      <Divider className="px-1 py-2" />

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
        <LabeledJack jackComponent={jack} type="in" port="clock" moduleId={id} active={clockConnected} signalRef={clockInRef} label="clk" />
        <LabeledJack jackComponent={jack} type="in" port="reset" moduleId={id} active={resetConnected} signalRef={resetInRef} label="rst" />
        <LabeledJack jackComponent={jack} type="out" port="gate" moduleId={id} signalRef={gateOutRef} label="gte" />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}
