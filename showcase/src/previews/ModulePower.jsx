import { useState } from 'react'
import { RackSlot, ModuleFrame, ModulePower } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

export default function ModulePowerPreview() {
  const [on, setOn] = useState(true)
  const [all, setAll] = useState(true)
  return (
    <RackSlot hp={6} u={1}>
      <ModuleFrame label="Power" enabled={on} onToggle={() => setOn((o) => !o)} u={1}>
        <ModulePower on={on} onToggle={() => setOn((o) => !o)} allEnabled={all} onToggleAll={() => setAll((a) => !a)} muteLabel="MUTE" />
      </ModuleFrame>
    </RackSlot>
  )
}
