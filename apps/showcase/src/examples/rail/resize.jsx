import { useState } from 'react'
import { Button, Rail, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'Resize'
export const text = '`resizable` puts a grip on the inner edge: drag it, or focus it and use the arrows (Shift for bigger steps); Enter closes the rail. `snapClose` closes it when you let go that far under `minSize`, and `storageKey` keeps the width in this browser.'

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex gap-2">
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Open</Button>
      <Rail side="right" open={open} onClose={() => setOpen(false)} width={360} resizable minSize={240} maxSize={640} snapClose={80} storageKey="kol-showcase-rail-w" header={<RailHeader title="Inspector" />}>
        <p className="kol-ui-body m-0 text-body">Drag the left edge. Let go well under 240 and it closes.</p>
      </Rail>
    </div>
  )
}
