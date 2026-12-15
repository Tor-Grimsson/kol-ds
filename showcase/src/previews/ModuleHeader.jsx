import { useState } from 'react'
import { ModuleHeader } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function ModuleHeaderPreview() {
  const [on, setOn] = useState(true)
  const [byp, setByp] = useState(false)
  return (
    <div style={{ ...ROW, flexDirection: 'column', alignItems: 'stretch', width: 200, gap: 8 }}>
      <ModuleHeader label="Feedback" enabled={on} onToggle={() => setOn((o) => !o)} bypass={byp} onBypass={() => setByp((b) => !b)} />
    </div>
  )
}

export function examples() {
  const [on, setOn] = useState(true)
  return (
    <div style={{ ...ROW, flexDirection: 'column', alignItems: 'stretch', width: 200, gap: 8 }}>
      <ModuleHeader label="Keyer" enabled={on} onToggle={() => setOn((o) => !o)} editMode onRemove={() => {}} />
      <ModuleHeader label="Ramp" enabled powered={false} />
    </div>
  )
}
