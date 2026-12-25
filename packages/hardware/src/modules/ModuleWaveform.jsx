import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleWaveform — The Waveform module's body. The body of the Waveform module: the shape keys, frequency, amplitude and speed knobs each with a
 * CV jack, the clock and out jacks. `ports` picks the knobs and the clock: `['freq', 'dens', 'spd']` is the LineGen module's body.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {object} words  { in, frq, amp, den, spd, clk, out }
 * @param {Array<{value:string, icon:string}>} shapes  the shape keys
 * @param {Array<'freq'|'amp'|'dens'|'spd'|'clk'>} ports  the inputs shown, in order; `clk` is the clock jack beside the out (default freq, amp, spd, clk)
 * @param {number} columns  the shape keys' columns (default 2)
 * @param {string} id  the module's id, for the jacks
 * Also: the knobs' values and handlers, the inputs' patched flags and every jack's signal ref, as named below
 */
export default function ModuleWaveform({ jack: Jack, words = {}, shapes, ports = ['freq', 'amp', 'spd', 'clk'], columns = 2, freq, amp, density, speed, shape, onFreqChange, onAmpChange, onDensityChange, onSpeedChange, onShapeChange, id, freqConn, freqInRef, ampConn, ampInRef, densConn, densInRef, spdConn, spdInRef, clkConn, clkInRef, outRef }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%', paddingInline: 2 }
  const knobs = {
    freq: { active: freqConn, signalRef: freqInRef, value: freq, onChange: onFreqChange, label: words.frq },
    amp: { active: ampConn, signalRef: ampInRef, value: amp, onChange: onAmpChange, label: words.amp },
    dens: { active: densConn, signalRef: densInRef, value: density, onChange: onDensityChange, label: words.den },
    spd: { active: spdConn, signalRef: spdInRef, value: speed, onChange: onSpeedChange, label: words.spd },
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4,
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={columns} items={shapes} />
      {ports.filter((port) => knobs[port]).map((port) => {
        const { active, signalRef, ...knob } = knobs[port]
        return (
          <div key={port} style={rowStyle}>
            <LabeledJack jackComponent={Jack} type="in" port={port} moduleId={id} active={active} signalRef={signalRef} label={words.in} size="sm" />
            <ModuleKnob {...knob} />
          </div>
        )
      })}
      <div style={{ display: 'flex', gap: 8 }}>
        {ports.includes('clk') && <LabeledJack jackComponent={Jack} type="in" port="clk" moduleId={id} active={clkConn} signalRef={clkInRef} label={words.clk} />}
        <LabeledJack jackComponent={Jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out} />
      </div>
    </div>
  )
}
