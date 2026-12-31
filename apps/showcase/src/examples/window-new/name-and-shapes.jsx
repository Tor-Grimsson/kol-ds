import { useState } from 'react'
import { Button, WindowNew } from '@kolkrabbi/kol-component'

export const title = 'Name and shapes'
export const text = 'With a name and `multiple`: a title to type, and several shapes picked at once.'

const KINDS = [{ key: 'figure', label: 'Figure' }, { key: 'photo', label: 'Photo', transparent: false }]
const SHAPES = [{ id: 'portrait', name: 'Portrait', w: 1080, h: 1350 }, { id: 'square', name: 'Square', w: 1080, h: 1080 }, { id: 'tall', name: 'Tall', w: 1080, h: 1920 }, { id: 'wide', name: 'Wide', w: 1920, h: 1080 }, { id: 'pin', name: 'Pin', w: 1000, h: 1500 }]
const TAKEN = ['Harbour']

export default function Example() {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('figure')
  const [name, setName] = useState('')
  const [made, setMade] = useState(null)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>New post</Button>
      {made && <p className="kol-ui-help text-oq-64" data-made={JSON.stringify(made)}>{made.name}: {made.sizes.map((s) => s.name).join(', ')}</p>}
      <WindowNew open={open} onClose={() => setOpen(false)} kinds={KINDS} kind={kind} onKind={setKind} groups={[{ title: 'Shapes', presets: SHAPES }]}
        name={name} onName={setName} nameLabel="Title" nameError={TAKEN.includes(name.trim()) ? 'A post has that name' : undefined} multiple
        onCreate={(post) => { setMade(post); setOpen(false) }} />
    </>
  )
}
