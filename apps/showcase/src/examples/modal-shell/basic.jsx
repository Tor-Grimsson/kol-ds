import { useState } from 'react'
import { Button, Input, LabeledControl, ModalDialog } from '@kolkrabbi/kol-component'

export default function Example() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Poster, final')
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Rename file</Button>
      <ModalDialog open={open} onClose={close} title="Rename file" width={400}
        footer={<><Button variant="primary" size="xs" onClick={close}>Cancel</Button><Button variant="inverse" size="xs" onClick={close}>Save</Button></>}>
        <div className="px-4 pb-4">
          <LabeledControl size="md" label="Name" description="The name shows in the file list and in links.">
            <Input size="md" width="100%" value={name} onChange={(e) => setName(e.target.value)} />
          </LabeledControl>
        </div>
      </ModalDialog>
    </>
  )
}
