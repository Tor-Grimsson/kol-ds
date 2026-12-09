import { useState } from 'react'
import { ToggleSwitch } from '@kolkrabbi/kol-component'
import { MobileSettingsRow } from '@kolkrabbi/kol-shell'

/* kol-fxr's settings rows (plan-2026-12-08-ds-owns-the-ui 3.2): words at the left, the control at the right, 44 at least;
   the muted and error words */
export default function MobileSettingsRowPreview() {
  const [on, setOn] = useState(true)
  return (
    <div className="flex w-[378px] flex-col gap-4">
      <MobileSettingsRow label="Notifications"><ToggleSwitch size="touch" checked={on} onChange={setOn} aria-label="Notifications" /></MobileSettingsRow>
      <MobileSettingsRow label="Clear cache" tone="muted" />
      <MobileSettingsRow label="Delete account" tone="error" />
    </div>
  )
}
