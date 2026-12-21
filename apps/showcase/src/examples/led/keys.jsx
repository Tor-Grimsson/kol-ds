import { useState } from 'react'
import { LedKey, LedKeyGrid, LedToggle } from '@kolkrabbi/kol-hardware'

export const title = 'Trigger keys'
export const text = 'LedToggle is a light you press, with a label. LedKey is a key that lights; with `momentary` it flashes once, for a trigger. LedKeyGrid is a set of keys with one lit.'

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
      <LedKeyGrid columns={3} value={wave} onChange={setWave} items={[{ value: 'sine', icon: 'wave-sin' }, { value: 'triangle', icon: 'wave-tri' }, { value: 'square', icon: 'wave-sqr' }]} />
    </div>
  )
}
