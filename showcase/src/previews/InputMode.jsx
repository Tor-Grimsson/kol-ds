import { useState } from 'react'
import { InputMode, FieldPair } from '@kolkrabbi/kol-component'

export const stage = 'md'

const SIZING = ['Fixed', 'Hug', 'Fill']

/* Figma's auto layout fields (picture 15): W with its ⌄, H at Hug showing the mode as a tag, the gap with its ⌄. A number
 * typed into H turns it back to Fixed, as Figma does. */
export default function InputModePreview() {
  const [w, setW] = useState('400')
  const [wMode, setWMode] = useState('Fixed')
  const [h, setH] = useState('442')
  const [hMode, setHMode] = useState('Hug')
  const [gap, setGap] = useState('10')
  const [gapMode, setGapMode] = useState('Fixed')
  return (
    <div className="flex w-46 flex-col gap-2">
      <FieldPair
        first={<InputMode size="sm" width="100%" prefix="W" value={w} onCommit={setW} modes={SIZING} mode={wMode} modeTag={wMode !== 'Fixed'} onModeChange={setWMode} data-mode-w />}
        second={<InputMode size="sm" width="100%" prefix="H" value={h} onCommit={(v) => { setH(v); setHMode('Fixed') }} modes={SIZING} mode={hMode} modeTag={hMode !== 'Fixed'} onModeChange={setHMode} data-mode-h />}
      />
      <FieldPair
        first={<span />}
        second={<InputMode size="sm" width="100%" value={gap} onCommit={setGap} modes={['Fixed', 'Auto']} mode={gapMode} modeTag={gapMode !== 'Fixed'} onModeChange={setGapMode} data-mode-gap />}
      />
    </div>
  )
}
