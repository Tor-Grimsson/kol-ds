import { Tooltip, Button } from '@kolkrabbi/kol-component'

export default function TooltipPreview() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Tooltip label="Add item" shortcut="N" placement="bottom">
        <Button variant="outline" iconOnly="plus" />
      </Tooltip>
      <span className="kol-tooltip relative" data-side="bottom" aria-hidden="true">Add item<span className="kol-tooltip-key">N</span></span>
    </div>
  )
}

export function examples() {
  return (
    <Tooltip label="Settings" placement="top">
      <Button variant="ghost" iconOnly="settings-01" />
    </Tooltip>
  )
}
