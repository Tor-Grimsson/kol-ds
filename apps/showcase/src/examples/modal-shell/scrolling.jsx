import { useState } from 'react'
import { Button, ModalDialog } from '@kolkrabbi/kol-component'

export const title = 'Scrolling'
export const text = 'Long content scrolls. The title and the buttons stay where they are.'

export default function ModalShellScrolling() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="secondary" onClick={() => setOpen(true)}>Read the terms</Button>
      <ModalDialog open={open} onClose={close} title="Terms of use" width={400}
        footer={<Button variant="primary" size="xs" onClick={close}>I agree</Button>}>
        <div className="flex max-h-72 flex-col gap-3 px-4 pb-4 kol-panel-shell-body">
          {Array.from({ length: 12 }, (_, i) => (
            <p key={i} className="m-0">Section {i + 1}. You keep the rights to what you upload. We keep a copy only as long as you need it here.</p>
          ))}
        </div>
      </ModalDialog>
    </>
  )
}
