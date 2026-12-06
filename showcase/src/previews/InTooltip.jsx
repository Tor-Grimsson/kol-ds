import { InTooltip, Button } from '@kolkrabbi/kol-component'

/* an icon-only Button names itself in a tip; inside a tooltip's trigger (InTooltip true) it leaves the tip to that one */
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
