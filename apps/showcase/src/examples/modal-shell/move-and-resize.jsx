import { useState } from 'react'
import { Button, ModalDialog } from '@kolkrabbi/kol-component'

export const title = 'Move and resize'
export const text = 'Pass `movable` with a name to drag it by its title, and `resizable` to drag its edges. It opens where you left it.'

export default function ModalShellMove() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="secondary" onClick={() => setOpen(true)}>Open the inspector</Button>
      <ModalDialog open={open} onClose={() => setOpen(false)} title="Inspector" width={480} movable="showcase-inspector" resizable blocking={false}>
        <p className="kol-panel-shell-body m-0 px-4 pb-4">Drag the title to move it. Drag an edge or a corner to resize it.</p>
      </ModalDialog>
    </>
  )
}
