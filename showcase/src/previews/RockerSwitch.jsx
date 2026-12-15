import { useState } from 'react'
import { RockerSwitch } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function RockerSwitchPreview() {
  const [on, setOn] = useState(true)
  return (
    <div style={ROW}>
      <RockerSwitch on={on} onToggle={() => setOn((o) => !o)} />
    </div>
  )
}

export function examples() {
  const [on, setOn] = useState(false)
  return (
    <div style={ROW}>
      <RockerSwitch on={on} onToggle={() => setOn((o) => !o)} />
    </div>
  )
}
