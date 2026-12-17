import { useState } from 'react'
import { FlipToggle } from '@kolkrabbi/kol-hardware'

export default function FlipToggleBasic() {
  const [sync, setSync] = useState(true)
  const [range, setRange] = useState(1)
  const [mode, setMode] = useState(false)
  return (
    <div className="flex items-center gap-10 rounded-(--kol-radius-8) bg-ui-field px-8 py-6">
      <FlipToggle value={sync} onChange={setSync} labelA="On" labelB="Off" />
      <FlipToggle positions={3} value={range} onChange={setRange} labelA="Hi" labelB="Mid" labelC="Lo" />
      <FlipToggle variant="horizontal" value={mode} onChange={setMode} labelA="A" labelB="B" />
    </div>
  )
}
