import { useState } from 'react'
import { Button, RailFile } from '@kolkrabbi/kol-component'

/* A file's FILE rail (kol-fxr's Home and Library, plan-2026-12-09-fxr-forks-home 3.17): the file and its verbs are the
   host's; the pencil in the foot opens edit mode */
export const stage = 'md'
const FILE = { id: 'poster', name: 'Poster draft', tags: ['print'], details: [{ label: 'Date', value: '2026-12-09' }, { label: 'Size', value: '14.8 KB' }, { label: 'Layers', value: '3' }] }

export default function RailFilePreview() {
  const [open, setOpen] = useState(false)
  const [file, setFile] = useState(FILE)
  return (
    <>
      <Button size="sm" pressed={open} onClick={() => setOpen(!open)}>File</Button>
      {open && (
        <RailFile file={file} onClose={() => setOpen(false)} onRename={(name) => setFile({ ...file, name })}
          onTags={(tags) => setFile({ ...file, tags })} onNote={(note) => setFile({ ...file, note })}
          onRemove={() => true} />
      )}
    </>
  )
}
