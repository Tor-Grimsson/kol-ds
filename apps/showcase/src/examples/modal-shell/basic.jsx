import { useState } from 'react'
import { Button, Field, FieldDescription, FieldLabel, Input, ModalDialog } from '@kolkrabbi/kol-component'

export default function ModalShellBasic() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Poster, final')
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="secondary" onClick={() => setOpen(true)}>Rename file</Button>
      <ModalDialog open={open} onClose={close} title="Rename file" width={400}
        footer={<><Button variant="secondary" size="xs" onClick={close}>Cancel</Button><Button variant="primary" size="xs" onClick={close}>Save</Button></>}>
        <div className="px-4 pb-4">
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input size="md" width="100%" value={name} onChange={(e) => setName(e.target.value)} />
            <FieldDescription>The name shows in the file list and in links.</FieldDescription>
          </Field>
        </div>
      </ModalDialog>
    </>
  )
}
