import { useState } from 'react'
import { Button, WindowExport } from '@kolkrabbi/kol-component'
import { engine } from '../../samples/export.js'

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Export</Button>
      {open && <WindowExport engine={engine} onClose={() => setOpen(false)} />}
    </>
  )
}
