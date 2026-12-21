import { useState } from 'react'
import { Button, Input, LabeledControl, PopoverPanel, usePopover } from '@kolkrabbi/kol-component'

export default function Example() {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom', offset: 8 })
  const [size, setSize] = useState({ width: '1080', height: '1350' })
  return (
    <>
      <span ref={popover.refs.setReference} className="inline-flex" {...popover.getReferenceProps()}>
        <Button size="md" variant="primary">Canvas size</Button>
      </span>
      <PopoverPanel popover={popover} className="flex w-64 flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <span className="kol-field-label text-(--kol-fg-emphasis)">Canvas size</span>
          <span className="kol-field-description text-(--kol-fg-meta)">In pixels, before it is exported.</span>
        </div>
        {['width', 'height'].map((k) => (
          <LabeledControl key={k} size="md" horizontal labelWidth={56} label={k === 'width' ? 'Width' : 'Height'}>
            <Input size="md" width="100%" value={size[k]} onChange={(e) => setSize({ ...size, [k]: e.target.value })} />
          </LabeledControl>
        ))}
      </PopoverPanel>
    </>
  )
}
