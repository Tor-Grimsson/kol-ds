import { useState } from 'react'
import { Dropdown, SettingsSections, Switch } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function SettingsSectionsPreview() {
  const [s, setS] = useState({ aspect: '4:5', autoplay: false, clip: true })

  const sections = [
    {
      label: 'Canvas',
      rows: [
        { label: 'Default aspect', render: () => <Dropdown options={['1:1', '4:5', '16:9']} value={s.aspect} onChange={(v) => setS({ ...s, aspect: v })} className="w-full" /> },
        { label: 'Clip to frame', render: () => <Switch size="sm" aria-label="Clip to frame" checked={s.clip} onChange={(v) => setS({ ...s, clip: v })} /> },
      ],
    },
    {
      label: 'Playback',
      rows: [
        { label: 'Autoplay', render: () => <Switch size="sm" aria-label="Autoplay" checked={s.autoplay} onChange={(v) => setS({ ...s, autoplay: v })} /> },
      ],
    },
    {
      label: 'Shortcuts',
      rowGap: 1,
      rows: [
        { label: 'Undo', align: 'fill', labelWidth: 'auto', value: <span className="text-fg-32 kol-helper-12 whitespace-nowrap">⌘Z</span> },
        { label: 'Show / hide shortcuts', align: 'fill', labelWidth: 'auto', value: <span className="text-fg-32 kol-helper-12 whitespace-nowrap">S</span> },
      ],
    },
  ]

  return (
    <div className="w-80 rounded border border-fg-08 bg-surface-secondary p-4">
      <SettingsSections sections={sections} divided />
    </div>
  )
}
