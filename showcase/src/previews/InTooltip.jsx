import { InTooltip, Button } from '@kolkrabbi/kol-component'

export default function InTooltipPreview() {
  return (
    <>
      <Button tone="ghost" iconOnly="settings-01" aria-label="Settings" />
      <InTooltip.Provider value>
        <Button tone="ghost" iconOnly="settings-01" aria-label="Settings" />
      </InTooltip.Provider>
    </>
  )
}
