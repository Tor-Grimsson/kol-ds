import { useState } from 'react'
import { Button, Input, LabeledControl, ModalDialog, copyText } from '@kolkrabbi/kol-component'

export const title = 'Share a link'
export const text = 'A link to copy in a field as wide as the window.'

const LINK = 'kolkrabbi.io/share/a81f-poster-final'

export default function Example() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="primary" iconLeft="share" onClick={() => setOpen(true)}>Share</Button>
      <ModalDialog open={open} onClose={close} title="Share the file" width={440}
        footer={<Button variant="primary" size="xs" onClick={close}>Close</Button>}>
        <div className="px-4 pb-4">
          <LabeledControl size="md" label="Link" description="Anyone with the link can look, not change.">
            <Input size="md" width="100%" value={LINK} readOnly slotRight={<Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy to clipboard" onClick={() => copyText(LINK)} />} />
          </LabeledControl>
        </div>
      </ModalDialog>
    </>
  )
}
