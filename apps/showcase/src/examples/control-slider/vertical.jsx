import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Vertical'

export default function Example() {
  const [level, setLevel] = useState(40)
  const [levels, setLevels] = useState([25, 75])
  return (
    <div className="flex items-end gap-8">
      <ControlSlider direction="vertical" length={128} aria-label="Level" value={level} onChange={setLevel} />
      <ControlSlider direction="vertical" length={128} knobs={2} aria-label="Levels" value={levels} onChange={setLevels} />
    </div>
  )
}
