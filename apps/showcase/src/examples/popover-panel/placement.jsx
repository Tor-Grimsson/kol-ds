import { useState } from 'react'
import { Button, PopoverPanel, usePopover } from '@kolkrabbi/kol-component'

export const title = 'Placement'
export const text = '`placement` sets the side and the edge it keeps with its button. With no room, it turns to the other side.'

function Side({ placement }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement, offset: 8 })
  return (
    <>
      <span ref={popover.refs.setReference} className="inline-flex" {...popover.getReferenceProps()}>
        <Button size="md" variant="secondary">{placement}</Button>
      </span>
      <PopoverPanel popover={popover} className="kol-field-description w-48 p-3 text-(--kol-fg-body)">Opens at {placement}.</PopoverPanel>
    </>
  )
}

export default function PopoverPanelPlacement() {
  return <div className="flex gap-2">{['bottom-start', 'bottom-end', 'right'].map((p) => <Side key={p} placement={p} />)}</div>
}
