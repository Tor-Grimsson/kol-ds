import { useState } from 'react'
import { AlertDialog, Button } from '@kolkrabbi/kol-component'

export const title = 'Danger'
export const text = 'Pass `danger` when the action cannot be undone.'

export default function AlertDialogDanger() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="destructive" onClick={() => setOpen(true)}>Delete project</Button>
      <AlertDialog danger open={open} title="Delete this project?" description="The project and its 24 files are gone for good." action="Delete" onCancel={close} onAction={close} />
    </>
  )
}
