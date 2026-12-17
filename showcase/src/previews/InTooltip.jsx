import { InTooltip, Button } from '@kolkrabbi/kol-component'

export default function InTooltipPreview() {
  return (
    <>
      <Button variant="ghost" iconOnly="settings-01" aria-label="Settings" />
      <InTooltip.Provider value>
        <Button variant="ghost" iconOnly="settings-01" aria-label="Settings" />
      </InTooltip.Provider>
    </>
  )
}
