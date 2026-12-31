import { useState } from 'react'
import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Preferences'
export const text = 'Settings as a menu: `tickVariant="start"` puts the ticks before the names, and lines part the groups.'

export default function Example() {
  const [on, setOn] = useState({ geometry: true, objects: true, grid: true, hover: true, rename: true, dimensions: true, quotes: true })
  const tick = (key) => ({ type: 'checkbox', checked: on[key] ?? false, onClick: () => setOn((o) => ({ ...o, [key]: !o[key] })) })
  const [theme, setTheme] = useState('dark')
  const items = [
    { label: 'Snap to geometry', ...tick('geometry') },
    { label: 'Snap to objects', ...tick('objects') },
    { label: 'Snap to pixel grid', kbd: '⇧⌘’', ...tick('grid') },
    { divider: true },
    { label: 'Keep tool selected after use', ...tick('tool') },
    { label: 'Highlight layers on hover', ...tick('hover') },
    { label: 'Rename duplicated layers', ...tick('rename') },
    { label: 'Show dimensions on objects', ...tick('dimensions') },
    { label: 'Use smart quotes', ...tick('quotes') },
    { label: 'Invert zoom direction', ...tick('invert') },
    { divider: true },
    { label: 'Use scroll wheel zoom', ...tick('wheel') },
    { label: 'Right-click and drag to pan', ...tick('pan') },
    { divider: true },
    { label: 'Theme', items: [{ group: 'Theme', value: theme, onChange: setTheme, rows: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] }] },
    { label: 'Keyboard layout...' },
    { label: 'Nudge amount...' },
  ]
  return <MenuSelect size="xs" label="Preferences" items={items} tickVariant="start" />
}
