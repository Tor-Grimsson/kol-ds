import { useState } from 'react'
import { Button, EmptyState, Item, LabeledControlSection, Output, WindowFrame } from '@kolkrabbi/kol-component'
import { Opens } from '../../samples/windows.jsx'

export const title = 'Library'
export const text = 'A search field and named groups in the list, and no column at the right.'

const STEPS = [
  { key: 'file', label: 'This file', icon: 'book-open' },
  { key: 'updates', label: 'Updates', icon: 'refresh' },
  { label: 'Library context', items: [{ key: 'guidelines', label: 'Guidelines', icon: 'file-text' }] },
  { label: 'Browse libraries', items: [
    { key: 'recommended', label: 'Recommended', icon: 'sparkles' },
    { key: 'teams', label: 'Teams', icon: 'users' },
    { key: 'kits', label: 'UI kits', icon: 'package-open' },
  ] },
]
const LIBRARIES = [
  { name: 'Harbour library', by: '1194 components', src: '/samples/photos/tt-01.jpg' },
  { name: 'Harbour util', by: '21 components', src: '/samples/photos/tt-02.jpg' },
  { name: 'Harbour brand', by: '80 components', src: '/samples/photos/tt-03.jpg' },
]
const KITS = ['Phone kit', 'Tablet kit', 'Desktop kit', 'Watch kit', 'Poster kit', 'Print kit'].map((name, i) => ({ name, src: `/samples/photos/tt-0${i + 1}.jpg` }))
const cover = (src) => <Output src={src} fit="cover" aspect="16 / 9" line className="w-25 shrink-0" />

function File() {
  return (
    <>
      <LabeledControlSection variant="window" label="Assets created in this file" className="border-b-0 pb-0">
        <Item className="px-0! py-0!" media={cover('/samples/photos/tt-05.jpg')} title="Untitled" description="Drafts" actions={<Button size="md" variant="outline" disabled>Publish</Button>} />
      </LabeledControlSection>
      <LabeledControlSection variant="window" label="Libraries added to this file">
        {LIBRARIES.map((l) => <Item key={l.name} className="px-0! py-0!" media={cover(l.src)} title={l.name} description={l.by} actions={<Button size="md" variant="outline">Remove</Button>} />)}
      </LabeledControlSection>
    </>
  )
}

function Kits() {
  const [picked, setPicked] = useState('Phone kit')
  return (
    <LabeledControlSection variant="window" label="UI kits" end="6 kits">
      <div className="grid grid-cols-3 gap-3">
        {KITS.map((k) => <Output key={k.name} src={k.src} fit="cover" aspect="16 / 9" caption={k.name} selected={picked === k.name} onClick={() => setPicked(k.name)} />)}
      </div>
    </LabeledControlSection>
  )
}

export default function Example() {
  const [step, setStep] = useState('file')
  return (
    <Opens label="Manage libraries">
      {(close) => (
        <WindowFrame movable="library" title="Manage libraries" dataWindow="library" search="Search all libraries" steps={STEPS} step={step} onStep={setStep} onClose={close}>
          {step === 'file' ? <File /> : step === 'kits' ? <Kits /> : <EmptyState icon="package-open" title="Nothing here yet" />}
        </WindowFrame>
      )}
    </Opens>
  )
}
