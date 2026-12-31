import { useState } from 'react'
import { Button, WindowNew } from '@kolkrabbi/kol-component'

const KINDS = [{ key: 'picture', label: 'Picture' }, { key: 'print', label: 'Print', transparent: false }]
const SIZES = {
  picture: [{ title: 'Square', presets: [{ id: 'post', name: 'Post', w: 1080, h: 1080 }] }, { title: 'Upright', presets: [{ id: 'story', name: 'Story', w: 1080, h: 1920 }, { id: 'poster', name: 'Poster', w: 1080, h: 1350 }] }],
  print: [{ title: 'Paper', presets: [{ id: 'a4', name: 'A4', w: 2480, h: 3508 }, { id: 'a5', name: 'A5', w: 1748, h: 2480 }] }],
}

export default function Example() {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('picture')
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>New file</Button>
      <WindowNew open={open} onClose={() => setOpen(false)} kinds={KINDS} kind={kind} onKind={setKind} groups={SIZES[kind]} onCreate={() => setOpen(false)} />
    </>
  )
}
