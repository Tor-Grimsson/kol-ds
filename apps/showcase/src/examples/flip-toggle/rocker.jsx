import { useState } from 'react'
import { RockerSwitch } from '@kolkrabbi/kol-hardware'

export const title = 'Rocker'
export const text = 'RockerSwitch is the power switch: the lit half of the paddle shows which way it is set.'

export default function FlipToggleRocker() {
  const [on, setOn] = useState(true)
  return (
    <div className="rounded-(--kol-radius-8) bg-ui-field px-8 py-6">
      <RockerSwitch on={on} onToggle={() => setOn(!on)} />
    </div>
  )
}
