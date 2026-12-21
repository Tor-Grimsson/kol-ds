import { useState } from 'react'
import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Complex'

export default function Example() {
  const [on, setOn] = useState({ sidebar: true, status: false })
  const tick = (key) => ({ type: 'checkbox', checked: on[key] ?? false, onClick: () => setOn((o) => ({ ...o, [key]: !o[key] })) })
  const [theme, setTheme] = useState('system')
  const items = [
    { heading: 'File' },
    { label: 'New file', icon: 'file', kbd: '⌘N' },
    { label: 'New folder', icon: 'folder', kbd: '⇧⌘N' },
    { label: 'Open recent', icon: 'folder-open', items: [{ label: 'Plan.md' }, { label: 'Notes.md' }] },
    { divider: true },
    { label: 'Save', icon: 'save', kbd: '⌘S' },
    { label: 'Export', icon: 'export', kbd: '⇧⌘E' },
    { divider: true },
    { heading: 'View' },
    { label: 'Show sidebar', icon: 'eye-on', ...tick('sidebar') },
    { label: 'Show status bar', icon: 'layout', ...tick('status') },
    { label: 'Theme', icon: 'palette', items: [{ group: 'Theme', value: theme, onChange: setTheme, rows: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' }] }] },
    { divider: true },
    { heading: 'Account' },
    { label: 'Profile', icon: 'user', kbd: '⇧⌘P' },
    { label: 'Billing', icon: 'credit-card' },
    { label: 'Settings', icon: 'gear', items: [{ label: 'Keys' }, { label: 'Team' }] },
    { divider: true },
    { label: 'Help', icon: 'help-circle' },
    { label: 'Sign out', icon: 'log-out', tone: 'danger', kbd: '⇧⌘Q' },
  ]
  return <MenuSelect label="Complex" items={items} minWidth={240} />
}
