import { useState } from 'react'
import { AlertDialog, Button } from '@kolkrabbi/kol-component'

export default function Example() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Close the file</Button>
      <AlertDialog open={open} title="Leave without saving?" description="Your changes since 14:02 are not saved." action="Leave" onCancel={close} onAction={close} />
    </>
  )
}
