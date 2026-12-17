import { useState } from 'react'
import { Button, CopyButton, Field, FieldDescription, FieldLabel, Input, ModalDialog } from '@kolkrabbi/kol-component'

export const title = 'Share a link'
export const text = 'A link to copy in a field as wide as the window.'

const LINK = 'kolkrabbi.io/share/a81f-poster-final'

export default function ModalShellShare() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="secondary" iconLeft="share" onClick={() => setOpen(true)}>Share</Button>
      <ModalDialog open={open} onClose={close} title="Share the file" width={440}
        footer={<Button variant="secondary" size="xs" onClick={close}>Close</Button>}>
        <div className="px-4 pb-4">
          <Field>
            <FieldLabel>Link</FieldLabel>
            <Input size="md" width="100%" value={LINK} readOnly slotRight={<CopyButton text={LINK} />} />
            <FieldDescription>Anyone with the link can look, not change.</FieldDescription>
          </Field>
        </div>
      </ModalDialog>
    </>
  )
}
