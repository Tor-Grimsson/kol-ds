import { useState } from 'react'
import { Dropdown, ToggleSwitch } from '@kolkrabbi/kol-component'
import { ScreenSettings } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

/* kol-fxr's Settings on a phone (plan-2026-12-08-ds-owns-the-ui 3.2): the account, then the app's sections */
export default function ScreenSettingsPreview() {
  const [snap, setSnap] = useState(true)
  const [mode, setMode] = useState('dark')
  const sections = [
    ['Display', [['Mode', <Dropdown key="m" options={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }, { value: 'system', label: 'System' }]} value={mode} onChange={setMode} ariaLabel="Mode" />]]],
    ['Canvas', [['Snap to grid', <ToggleSwitch key="s" size="touch" checked={snap} onChange={setSnap} aria-label="Snap to grid" />]]],
  ]
  return <Phone><ScreenSettings sections={sections} onClose={() => {}} /></Phone>
}
