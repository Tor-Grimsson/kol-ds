import { Button, Tooltip } from '@kolkrabbi/kol-component'

export const title = 'Placement'
export const text = 'Unset, it sits under its trigger. With no room on a side, it turns to the other.'

export default function TooltipPlacement() {
  return (
    <div className="flex gap-2">
      {['top', 'right', 'bottom', 'left'].map((side) => (
        <Tooltip key={side} label={`On the ${side}`} placement={side}>
          <Button size="md" variant="secondary">{side}</Button>
        </Tooltip>
      ))}
    </div>
  )
}
