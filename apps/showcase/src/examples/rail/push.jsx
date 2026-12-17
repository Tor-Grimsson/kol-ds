import { useState } from 'react'
import { Button, Rail, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'Push'
export const text = 'With `mode="push"` it sits in the layout and moves the page aside.'
export const height = 384

export default function RailPush() {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex h-64 w-full overflow-hidden rounded-[var(--kol-radius-12)] bg-ui-field">
      <Rail mode="push" side="left" width={200} open={open} header={<RailHeader title="Pages" />}>
        <p className="kol-ui-body m-0 text-body">Home, About, Work</p>
      </Rail>
      <div className="flex flex-1 items-start p-4"><Button size="md" variant="secondary" onClick={() => setOpen(!open)}>{open ? 'Collapse' : 'Expand'}</Button></div>
    </div>
  )
}
