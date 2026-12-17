import { useState } from 'react'
import { IconButton, Toggle } from '@kolkrabbi/kol-hardware'

export const title = 'Trigger keys'
export const text = 'Toggle is a light you press, with a label. IconButton is a key that lights; with `momentary` it flashes once, for a trigger.'

export default function LedKeys() {
  const [run, setRun] = useState(true)
  const [loop, setLoop] = useState(false)
  return (
    <div className="flex items-center gap-6 rounded-(--kol-radius-8) bg-ui-field px-8 py-6">
      <Toggle label="Run" value={run} onChange={setRun} />
      <Toggle label="Tap" momentary onChange={() => {}} />
      <IconButton icon="repeat" title="Loop" active={loop} onClick={() => setLoop(!loop)} iconSize={14} />
      <IconButton icon="play" title="Trigger" momentary onClick={() => {}} iconSize={14} />
    </div>
  )
}
