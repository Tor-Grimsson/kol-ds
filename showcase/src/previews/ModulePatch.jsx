import { useState } from 'react'
import { RackSlot, ModuleFrame, ModulePatch } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

const WORDS = { preset: 'Preset', file: 'File', load: 'Load', save: 'Save', clear: 'Clear', export: 'Export', import: 'Import' }
const OPTIONS = [{ value: 'init', label: 'init' }, { value: 'morph', label: 'morph' }]

/* The Patch module's body in its 6HP 1U frame; the tabs switch between the presets and the files. */
export default function ModulePatchPreview() {
  const [tab, setTab] = useState('preset')
  const [value, setValue] = useState('init')
  return (
    <RackSlot hp={6} u={1}>
      <ModuleFrame label="Patch" enabled u={1}>
        <ModulePatch tab={tab} onTabChange={setTab} value={value} options={OPTIONS} onValueChange={setValue} count="14 cables" words={WORDS} />
      </ModuleFrame>
    </RackSlot>
  )
}
