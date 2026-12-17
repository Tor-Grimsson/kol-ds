import { useState } from 'react'
import { Button, ModalProvider, useModal } from '@kolkrabbi/kol-component'

export const title = 'Modal'
export const text = 'For a quick question, `useModal()` gives `prompt`, `confirm` and `alert`, each a promise of the answer. Mount one ModalProvider at the root.'

function Ask() {
  const { prompt } = useModal()
  const [name, setName] = useState('')
  return (
    <div className="flex items-center gap-3">
      <Button size="md" variant="secondary" onClick={async () => setName((await prompt('Name this frame', 'Frame 1')) ?? '')}>Name a frame</Button>
      {name && <span className="text-meta">{name}</span>}
    </div>
  )
}

export default function ModalShellModal() {
  return <ModalProvider><Ask /></ModalProvider>
}
