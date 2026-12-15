import { useState } from 'react'
import { ToggleSwitch } from '@kolkrabbi/kol-component'
import { MobileSettingsRow } from '@kolkrabbi/kol-shell'

export default function MobileSettingsRowPreview() {
  const [on, setOn] = useState(true)
  return (
    <div className="flex w-[378px] flex-col gap-4">
      <MobileSettingsRow label="Notifications"><ToggleSwitch size="touch" checked={on} onChange={setOn} aria-label="Notifications" /></MobileSettingsRow>
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-[378px] flex-col gap-4">
      <MobileSettingsRow label="Clear cache" tone="muted" />
      <MobileSettingsRow label="Delete account" tone="error" />
    </div>
  )
}
