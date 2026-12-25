import { useState } from 'react'
import { LedKey, LedToggle } from '@kolkrabbi/kol-hardware'

export const title = 'Trigger keys'
export const text = 'LedToggle is a light you press, with a label. LedKey is a key that lights; with `momentary` it flashes once, for a trigger. A set of keys with one lit is a LedKey for each, `active` on the picked one.'

const WAVES = [{ value: 'sine', icon: 'wave-sin' }, { value: 'triangle', icon: 'wave-tri' }, { value: 'square', icon: 'wave-sqr' }]

export default function Example() {
  const [run, setRun] = useState(true)
  const [loop, setLoop] = useState(false)
  const [wave, setWave] = useState('sine')
  return (
    <div className="flex items-center gap-6 rounded-(--kol-radius-8) bg-ui-field px-8 py-6">
      <LedToggle label="Run" value={run} onChange={setRun} />
      <LedToggle label="Tap" momentary onChange={() => {}} />
      <LedKey icon="repeat" title="Loop" active={loop} onClick={() => setLoop(!loop)} iconSize={14} />
      <LedKey icon="play" title="Trigger" momentary onClick={() => {}} iconSize={14} />
      <div className="grid grid-cols-3 gap-1.5">
        {WAVES.map((w) => <LedKey key={w.value} icon={w.icon} title={w.value} active={wave === w.value} onClick={() => setWave(w.value)} />)}
      </div>
    </div>
  )
}
