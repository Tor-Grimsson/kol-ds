import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { DatabaseHelp } from '@kolkrabbi/kol-database'

export const title = 'Help'
export const text = 'DatabaseHelp is a window with every key. F1 opens it in the viewer.'

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Help</Button>
      <DatabaseHelp open={open} onClose={() => setOpen(false)} />
    </>
  )
}
