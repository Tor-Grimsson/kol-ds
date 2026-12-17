import { useRef, useState } from 'react'
import { Button, PopoverPanel } from '@kolkrabbi/kol-component'

export const title = 'Window'
export const text = 'Without `popover` it is a small window with a title and a close button, beside `anchor`.'

export default function PopoverPanelWindow() {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <span ref={anchor} className="inline-flex"><Button size="md" variant="secondary" onClick={() => setOpen(!open)}>Details</Button></span>
      <PopoverPanel anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start" title="Details" width="16rem">
        <p className="kol-field-description px-4 pb-4 text-(--kol-fg-body)">Made on 3 March, changed yesterday. 2.4 MB.</p>
      </PopoverPanel>
    </>
  )
}
